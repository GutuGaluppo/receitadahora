"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PALETTES } from "@/data/palettes";
import { DIET_OPTIONS, GOAL_OPTIONS, MAX_GOALS, TIME_OPTIONS } from "@/lib/options";
import { cutoutSrc } from "@/lib/ingredient-images";
import { EASE_OUT } from "@/lib/motion";
import { splitTerms } from "@/lib/text";
import { useCombobox } from "@/lib/useCombobox";
import { paletteVars } from "@/lib/theme";
import { defaultProfile } from "@/services/storage";
import { searchCities, type CityResult } from "@/services/weather";
import type { DietaryPreference, Goal } from "@/types";
import { AtmosphereBackground } from "./AtmosphereBackground";
import { Headline } from "./Headline";
import { ArrowRight, Check, Pin, Plus } from "./icons";
import { useApp } from "./providers/AppProvider";
import { useCatalog } from "./providers/CatalogProvider";
import { RecipeScene } from "./RecipeScene";

const QUESTIONS = 4;

/** Cada pergunta tem a sua cor: antecipa o que o app faz a cada receita. */
const STEP_PALETTE = [null, PALETTES.fresh, PALETTES.saffron, PALETTES.cozy, PALETTES.sea];

const DIET_CUTOUT: Record<DietaryPreference, string> = {
  vegetarian: "ovos",
  vegan: "brocolis",
  "lactose-free": "leite-coco",
  "gluten-free": "quinoa",
};
const GOAL_CUTOUT: Record<Goal, string> = {
  "eat-better": "espinafre",
  protein: "salmao",
  save: "feijao-preto",
  quick: "espaguete",
  explore: "repolho-roxo",
};

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function OptionRow({
  cutout,
  label,
  selected,
  onClick,
  disabled,
  role = "checkbox",
}: {
  cutout?: string;
  label: string;
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
  role?: "checkbox" | "radio";
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      disabled={disabled}
      onClick={onClick}
      className="press flex min-h-[76px] w-full items-center gap-5 border-b border-fg/12 text-left disabled:cursor-not-allowed disabled:opacity-35 lg:min-h-[88px]"
    >
      <span
        aria-hidden
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors duration-150 ${
          selected ? "border-strong bg-strong text-white" : "border-fg/30"
        }`}
      >
        <Check size={17} className={`transition-[opacity,scale] duration-150 ease-[var(--ease-out)] ${selected ? "" : "scale-75 opacity-0"}`} />
      </span>
      <span className={`display flex-1 text-[25px] transition-colors duration-150 lg:text-[31px] ${selected ? "text-strong" : ""}`}>{label}</span>
      {cutout && (
        // eslint-disable-next-line @next/next/no-img-element -- recorte local já otimizado
        <img
          src={cutoutSrc(cutout)}
          alt=""
          decoding="async"
          draggable={false}
          className={`cutout h-14 w-14 shrink-0 transition-transform duration-200 ease-[var(--ease-out)] lg:h-[68px] lg:w-[68px] ${selected ? "" : "scale-[0.82]"}`}
        />
      )}
    </button>
  );
}

export function Onboarding() {
  // O Gate só renderiza o onboarding com catálogo não vazio; o herói vem do Studio (featured ou a 1ª receita).
  const HERO = useCatalog().hero!;
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(0); // 0 = boas-vindas; 1..4 = perguntas
  const [dir, setDir] = useState(1); // avançar entra pela direita; voltar, pela esquerda
  const [diet, setDiet] = useState<DietaryPreference[]>([]);
  const [allergyText, setAllergyText] = useState("");
  const [showAllergy, setShowAllergy] = useState(false);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [time, setTime] = useState<number | null>(null);
  const [cityText, setCityText] = useState("");
  const [picked, setPicked] = useState<CityResult | null>(null);
  const [suggestions, setSuggestions] = useState<CityResult[]>([]);

  useEffect(() => {
    if (picked && picked.city === cityText) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      searchCities(cityText, ctrl.signal).then(setSuggestions).catch(() => setSuggestions([]));
    }, 300);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [cityText, picked]);

  const pickCity = (c: CityResult) => {
    setPicked(c);
    setCityText(c.city);
    setSuggestions([]);
  };
  const cityBox = useCombobox({ id: "ob-city", items: suggestions, onPick: pickCity, onClose: () => setSuggestions([]) });

  const finish = (useWeather: boolean) => {
    const base = defaultProfile();
    const manualCity = cityText.trim();
    completeOnboarding({
      ...base,
      dietaryPreferences: diet,
      allergies: splitTerms(allergyText),
      goals,
      usualPrepTime: time,
      city: picked?.city ?? (manualCity || undefined),
      country: picked?.country,
      timezone: picked?.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
      weatherEnabled: useWeather && !!(picked?.city ?? manualCity),
    });
  };

  const go = (delta: 1 | -1) => {
    setDir(delta);
    setStep((s) => s + delta);
    window.scrollTo({ top: 0 });
  };
  const canNext = step !== 3 || time !== null;
  const palette = STEP_PALETTE[step] ?? HERO.palette;

  const QUESTION: Record<number, { title: string; help: React.ReactNode; body: React.ReactNode }> = {
    1: {
      title: "Como você costuma comer?",
      help: "Pode escolher mais de uma opção.",
      body: (
        <div role="group" aria-label="Alimentação">
          <OptionRow cutout="tomate" label="Sem restrições" selected={diet.length === 0} onClick={() => setDiet([])} />
          {DIET_OPTIONS.map((d) => (
            <OptionRow key={d.id} cutout={DIET_CUTOUT[d.id]} label={d.label} selected={diet.includes(d.id)} onClick={() => setDiet(toggle(diet, d.id))} />
          ))}
          {showAllergy ? (
            <div className="arrive border-b border-fg/12 py-4">
              <label htmlFor="ob-allergies" className="block text-[16px] text-muted">
                Alergias ou ingredientes a evitar (separe por vírgula)
              </label>
              <input
                id="ob-allergies"
                autoFocus
                value={allergyText}
                onChange={(e) => setAllergyText(e.target.value)}
                placeholder="amendoim, camarão…"
                className="mt-1 min-h-11 w-full bg-transparent text-[20px] placeholder:text-muted/70 focus:outline-none"
              />
            </div>
          ) : (
            <button type="button" onClick={() => setShowAllergy(true)} className="press flex min-h-[76px] w-full items-center gap-5 text-left text-[18px]">
              <span className="flex h-8 w-8 items-center justify-center">
                <Plus size={22} />
              </span>
              Adicionar alergia ou restrição
            </button>
          )}
        </div>
      ),
    },
    2: {
      title: "O que importa mais para você?",
      help: (
        <span aria-live="polite">
          Escolha até {MAX_GOALS} prioridades.
          {goals.length > 0 && ` ${goals.length} de ${MAX_GOALS} escolhidas.`}
        </span>
      ),
      body: (
        <div role="group" aria-label="Objetivos">
          {GOAL_OPTIONS.map((g) => {
            const selected = goals.includes(g.id);
            return (
              <OptionRow
                key={g.id}
                cutout={GOAL_CUTOUT[g.id]}
                label={g.label}
                selected={selected}
                disabled={!selected && goals.length >= MAX_GOALS}
                onClick={() => setGoals(toggle(goals, g.id))}
              />
            );
          })}
        </div>
      ),
    },
    3: {
      title: "Quanto tempo você costuma ter?",
      help: "O que melhor representa a sua rotina.",
      body: (
        <div role="radiogroup" aria-label="Tempo de preparo">
          {TIME_OPTIONS.map((t) => (
            <OptionRow key={t.value} role="radio" label={t.label} selected={time === t.value} onClick={() => setTime(t.value)} />
          ))}
        </div>
      ),
    },
    4: {
      title: "Posso considerar o clima da sua cidade?",
      help: "Usamos apenas a cidade, para sugerir receitas que combinam com o tempo aí.",
      body: (
        <div className="relative">
          <div className="flex min-h-[76px] items-center gap-4 border-b-2 border-fg/25 focus-within:border-strong">
            <Pin size={28} className="shrink-0 text-strong" />
            <label htmlFor="ob-city" className="sr-only">
              Sua cidade
            </label>
            <input
              id="ob-city"
              {...cityBox.inputProps}
              value={cityText}
              autoComplete="off"
              onChange={(e) => {
                setCityText(e.target.value);
                setPicked(null);
              }}
              placeholder="Sua cidade"
              className="display min-w-0 flex-1 bg-transparent text-[30px] placeholder:text-muted/70 focus-visible:outline-none lg:text-[38px]"
            />
          </div>
          {suggestions.length > 0 && !picked && (
            <ul {...cityBox.listProps} aria-label="Cidades sugeridas" className="arrive divide-y divide-fg/10">
              {suggestions.map((c, i) => (
                <li
                  key={`${c.city}-${c.admin}-${c.country}`}
                  {...cityBox.optionProps(i)}
                  className={`flex min-h-14 cursor-pointer items-center px-3 text-[18px] hover:bg-strong/8 ${cityBox.active === i ? "bg-strong/10" : ""}`}
                >
                  <span>
                    {c.city}
                    <span className="text-muted">
                      {c.admin ? `, ${c.admin}` : ""} · {c.country}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  };

  const q = QUESTION[step];
  const backButton = (
    <button type="button" onClick={() => go(-1)} className="btn btn-quiet press">
      Voltar
    </button>
  );

  return (
    <div className="palette themed relative isolate min-h-dvh overflow-x-clip text-fg" style={paletteVars(palette)}>
      <AtmosphereBackground palette={palette} />
      <div aria-hidden data-open={step > 0} className="sheet-panel themed pointer-events-none fixed inset-y-0 right-0 hidden w-[52%] bg-sheet lg:block" />

      <main className="relative">
        <AnimatePresence mode="wait" custom={dir}>
          {!q ? (
            /* Boas-vindas: a mesma capa da Home. */
            <motion.div key="welcome" className="relative overflow-clip" exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              <RecipeScene recipe={HERO} entering className="absolute inset-x-0 top-[6dvh] h-[50dvh] lg:left-[39%] lg:top-0 lg:h-dvh" />
              <div className="relative z-10 flex min-h-dvh flex-col justify-end px-[var(--gutter)] pb-[max(22px,env(safe-area-inset-bottom))] pt-[48dvh] lg:max-w-[52%] lg:pb-[8dvh] lg:pr-0 lg:pt-0">
                <Headline text="Vamos nos conhecer" entering />
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
                >
                  <p className="mt-4 max-w-[32ch] text-[18px] leading-snug text-balance lg:mt-7 lg:text-[21px]">
                    Quatro perguntas rápidas e já sugerimos algo que combina com o seu dia.
                  </p>
                  <button type="button" onClick={() => go(1)} className="btn btn-primary press mt-6 w-full sm:w-auto lg:mt-8">
                    Começar <ArrowRight size={20} className="nudge" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            /* Perguntas: a mesma divisão da receita aberta — quem fala à esquerda, o que se escolhe à direita. */
            <motion.div
              key={step}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 28 }),
                here: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE_OUT } },
                leave: (d: number) => ({ opacity: 0, x: d * -16, transition: { duration: 0.14 } }),
              }}
              initial="enter"
              animate="here"
              exit="leave"
              className="flex min-h-dvh flex-col lg:grid lg:grid-cols-[48%_52%]"
            >
              <div className="flex flex-col px-[var(--gutter)] pb-8 pt-[88px] lg:sticky lg:top-0 lg:h-dvh lg:justify-end lg:pb-[8dvh] lg:pr-[2vw]">
                <h1 className="headline">{q.title}</h1>
                <p className="mt-4 max-w-[32ch] text-[18px] leading-snug text-balance lg:mt-7 lg:text-[21px]">{q.help}</p>
              </div>
              <div className={`themed flex flex-1 flex-col justify-between bg-sheet ${step === QUESTIONS ? "lg:justify-start" : ""} px-[var(--gutter)] pb-[max(18px,env(safe-area-inset-bottom))] pt-3 lg:min-h-dvh lg:bg-transparent lg:pb-[8dvh] lg:pl-[5vw] lg:pt-[15dvh]`}>
                {q.body}
                <div className="sticky bottom-0 -mx-[var(--gutter)] mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 bg-gradient-to-t from-sheet via-sheet/90 to-transparent px-[var(--gutter)] pb-2 pt-6 lg:mx-0 lg:bg-none lg:px-0 lg:pb-0">
                  {step < QUESTIONS ? (
                    <>
                      <button type="button" onClick={() => go(1)} disabled={!canNext} className="btn btn-primary press grow sm:grow-0">
                        {step === 2 && goals.length === 0 ? "Pular por agora" : "Continuar"} <ArrowRight size={20} className="nudge" />
                      </button>
                      {backButton}
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={() => finish(true)} disabled={!cityText.trim()} className="btn btn-primary press w-full sm:w-auto">
                        Sim, usar minha cidade
                      </button>
                      <button type="button" onClick={() => finish(false)} className="btn btn-quiet press">
                        Agora não
                      </button>
                      {backButton}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {step > 0 && (
        <div
          role="progressbar"
          aria-label="Progresso das perguntas"
          aria-valuemin={1}
          aria-valuemax={QUESTIONS}
          aria-valuenow={step}
          className="absolute left-[var(--gutter)] top-[max(28px,env(safe-area-inset-top))] flex gap-1.5 lg:fixed lg:top-9"
        >
          {Array.from({ length: QUESTIONS }, (_, i) => (
            <span key={i} className="block h-1 w-12 overflow-hidden rounded-full bg-fg/18">
              <span className={`block h-full origin-left rounded-full bg-fg transition-transform duration-300 ease-[var(--ease-out)] ${i < step ? "" : "scale-x-0"}`} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
