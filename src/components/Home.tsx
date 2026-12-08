"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { INTENT_WEIGHTS } from "@/config/recommendation-weights";
import { contextLine } from "@/lib/context";
import { EASE_OUT, TRAVEL } from "@/lib/motion";
import { paletteVars } from "@/lib/theme";
import { recommend } from "@/services/recommendation";
import type { FeedbackReason, HomeState, Intent, IntentState, Recipe } from "@/types";
import { AlternativePrompt } from "./AlternativePrompt";
import { AtmosphereBackground } from "./AtmosphereBackground";
import { FeedbackButtons } from "./FeedbackButtons";
import { Headline } from "./Headline";
import { ArrowRight, ChevronLeft, Heart } from "./icons";
import { LibraryButton } from "./LibraryButton";
import { LibraryDrawer } from "./LibraryDrawer";
import { useApp } from "./providers/AppProvider";
import { useCatalog } from "./providers/CatalogProvider";
import { useWeather } from "./providers/WeatherProvider";
import { Ingredients, RecipeMeta, Steps } from "./RecipeDetails";
import { RecipeHeroObject, RecipeScene } from "./RecipeScene";
import { Splash } from "./Splash";

/** Janela em que a receita nova ainda está "chegando": só nela a cena faz a entrada completa. */
const SWITCH_MS = 650;

export function Home() {
  const { data, getData, profile, logEvent, giveFeedback, isSaved, toggleSaved } = useApp();
  const { recipes: catalog, byId } = useCatalog();
  const { status, weather } = useWeather();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [homeState, setHomeState] = useState<HomeState>("suggestion");
  const [libraryOpen, setLibraryOpen] = useState(false);
  // A pergunta "Outra sugestão" abre por cima do estado atual (sugestão ou receita aberta), sem trocar a tela de trás.
  const [asking, setAsking] = useState(false);
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [waited, setWaited] = useState(false);
  const [noMatch, setNoMatch] = useState(false);

  const intentRef = useRef<IntentState>({ preference: null, sessionStart: 0, expires: 0 });
  const seenRef = useRef<string[]>([]);
  const startedRef = useRef(false);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Não esperamos o clima para sempre: 1,5 s e seguimos sem ele.
  useEffect(() => {
    const t = setTimeout(() => setWaited(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const pick = useCallback(
    (current: Recipe | null): Recipe | null => {
      const { preference, expires } = intentRef.current;
      const intent: Intent | null = preference && Date.now() < expires ? preference : null;
      const history = getData();
      const base = {
        recipes: catalog as Recipe[],
        profile,
        context: { now: new Date(), weather },
        intent,
        history: { feedback: history.feedback, events: history.events },
      };
      const avoid = [...seenRef.current.slice(-8), ...(current ? [current.id] : [])];
      return (
        recommend({ ...base, excludeIds: avoid }) ??
        recommend({ ...base, excludeIds: current ? [current.id] : [] })
      );
    },
    [getData, profile, weather, catalog],
  );

  const show = useCallback(
    (next: Recipe, state: HomeState = "suggestion") => {
      seenRef.current.push(next.id);
      logEvent(next.id, "recipe_shown");
      setRecipe(next);
      window.scrollTo({ top: 0 });
      if (switchTimer.current) clearTimeout(switchTimer.current);
      if (state === "suggestion") {
        setHomeState("switchingRecipe");
        switchTimer.current = setTimeout(
          () => setHomeState((cur) => (cur === "switchingRecipe" ? "suggestion" : cur)),
          SWITCH_MS,
        );
      } else setHomeState(state);
    },
    [logEvent],
  );

  // Primeira sugestão (depois do onboarding vai direto pra cá, sem tela intermediária).
  useEffect(() => {
    if (startedRef.current) return;
    if (status === "loading" && !waited) return;
    startedRef.current = true;
    const first = pick(null);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sugestão inicial depende do clima (assíncrono)
    if (first) show(first);
    else setNoMatch(true);
  }, [status, waited, pick, show]);

  useEffect(() => () => {
    if (switchTimer.current) clearTimeout(switchTimer.current);
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  /* ───── ações ───── */

  const openRecipe = () => {
    if (!recipe) return;
    logEvent(recipe.id, "recipe_opened");
    setHomeState("recipeOpen");
    window.scrollTo({ top: 0 });
  };

  const closeRecipe = () => {
    setHomeState("suggestion");
    window.scrollTo({ top: 0 });
  };

  const chooseIntent = (preference: Intent) => {
    if (!recipe) return;
    const now = Date.now();
    const minutes = INTENT_WEIGHTS.expiresMinutes;
    intentRef.current = { preference, sessionStart: now, expires: now + minutes * 60_000 };
    logEvent(recipe.id, "recipe_skipped");
    setAsking(false);
    const next = pick(recipe);
    if (next) show(next);
    else setHomeState("suggestion");
  };

  const dislike = (reason?: FeedbackReason) => {
    if (!recipe) return;
    giveFeedback(recipe.id, "disliked", { reason, weather: weather?.condition });
    const next = pick(recipe);
    if (next) show(next);
  };

  const like = () => {
    if (recipe) giveFeedback(recipe.id, "liked", { weather: weather?.condition });
  };

  const openSaved = (id: string) => {
    const r = byId.get(id);
    if (!r) return;
    setLibraryOpen(false);
    show(r, "recipeOpen");
    logEvent(r.id, "recipe_opened");
  };

  // Escape: fecha a biblioteca; senão recolhe a receita aberta. Listener estável + refs
  // (re-registrar a cada estado fazia o mesmo Escape fechar biblioteca *e* receita).
  const uiRef = useRef({ libraryOpen, homeState, asking });
  useEffect(() => {
    uiRef.current = { libraryOpen, homeState, asking };
  }, [libraryOpen, homeState, asking]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const { libraryOpen: lib, homeState: state, asking: ask } = uiRef.current;
      if (lib) {
        e.preventDefault();
        setLibraryOpen(false);
      } else if (ask) {
        setAsking(false);
      } else if (state === "recipeOpen" || state === "alternativePrompt") {
        setHomeState("suggestion");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!recipe && noMatch) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-3 px-8 text-center">
        <h1 className="display text-[26px]">Nenhuma receita combina com seu perfil agora</h1>
        <p className="max-w-sm text-muted">
          Suas restrições e alergias são sempre respeitadas. Novas receitas chegam em breve; você também pode revisar seu perfil.
        </p>
      </main>
    );
  }

  if (!recipe) return <Splash label="Escolhendo sua sugestão" />;

  const open = homeState === "recipeOpen";
  const entering = homeState === "switchingRecipe";
  const hour = new Date().getHours();
  const mood =
    weather && (weather.condition === "rain" || weather.condition === "storm")
      ? "rain"
      : hour >= 19 || hour < 5
        ? "night"
        : null;
  const saved = isSaved(recipe.id);
  const why = contextLine(hour, weather, profile.weatherEnabled ? profile.city : undefined);
  const openAsk = () => setAsking(true);
  const openLibrary = () => {
    setToast(false);
    setLibraryOpen(true);
  };
  const likedBefore = data.feedback.filter((f) => f.recipeId === recipe.id).at(-1)?.type === "liked";

  const onSave = () => {
    const nowSaved = toggleSaved(recipe.id);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(nowSaved);
    if (nowSaved) toastTimer.current = setTimeout(() => setToast(false), 3500);
  };

  const saveButton = (cls: string) => (
    <button
      type="button"
      aria-pressed={saved}
      onClick={onSave}
      className={`btn press ${saved ? "btn-saved" : "btn-primary"} ${cls}`}
    >
      <Heart size={20} filled={saved} />
      {saved ? "Salva" : "Salvar receita"}
    </button>
  );

  const feedback = (align: "center" | "start") => (
    <FeedbackButtons key={recipe.id} initialLiked={likedBefore} align={align} onLike={like} onDislike={dislike} onOther={openAsk} />
  );

  // O texto de apoio segue o título; ao só abrir/fechar a receita, apenas aparece.
  const support = (delay: number) => ({
    initial: entering ? { opacity: 0, y: 12 } : { opacity: 0 },
    animate: { opacity: 1, y: 0 },
    transition: entering ? { duration: 0.6, ease: EASE_OUT, delay } : { duration: 0.25 },
  });

  return (
    <div className="palette themed relative isolate min-h-dvh overflow-x-clip text-fg" style={paletteVars(recipe.palette)}>
      <AtmosphereBackground palette={recipe.palette} mood={mood} />
      {/* Folha (desktop): fica montada para abrir e fechar no meio do caminho. */}
      <div aria-hidden data-open={open} className="sheet-panel themed pointer-events-none fixed inset-y-0 right-0 hidden w-[52%] bg-sheet lg:block" />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-[var(--gutter)] pt-[max(14px,env(safe-area-inset-top))] lg:pt-7 [&>*]:pointer-events-auto">
        {open ? (
          <button
            key="back"
            type="button"
            onClick={closeRecipe}
            aria-label="Voltar para a sugestão"
            className="press arrive -ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-sheet text-strong lg:w-auto lg:gap-1.5 lg:pl-3 lg:pr-5 lg:text-[16px] lg:font-semibold"
          >
            <ChevronLeft size={22} />
            <span className="hidden lg:inline" aria-hidden>
              Voltar
            </span>
          </button>
        ) : (
          <p key="why" className="arrive text-[15px] font-medium lg:text-[16px]">
            {why}
          </p>
        )}
        <LibraryButton onClick={openLibrary} />
      </div>

      <main className="relative" aria-live="polite">
        <AnimatePresence mode="wait">
          {/* Duas cenas ricas não se cruzam bem: a antiga sai rápido e a nova entra, enquanto a cor já abriu por trás. */}
          <motion.div key={recipe.id} exit={{ opacity: 0 }} transition={{ duration: 0.24, ease: EASE_OUT }}>
            <LayoutGroup id={recipe.id}>
              {/* A cena sangra para fora da tela; sem o corte, criaria rolagem. Aberta, o corte sai (quebraria o sticky). */}
              <article className={`relative lg:grid lg:grid-cols-[48%_52%] ${open ? "" : "overflow-clip"}`}>
                {!open && (
                  <RecipeScene
                    recipe={recipe}
                    entering={entering}
                    className="absolute inset-x-0 top-[6dvh] h-[50dvh] lg:left-[39%] lg:top-0 lg:h-dvh"
                  />
                )}

                {/* A capa: mesma coluna e mesmo título nos dois estados. O que muda é o que está ao lado. */}
                <div
                  className={`relative z-10 flex flex-col px-[var(--gutter)] lg:sticky lg:top-0 lg:h-dvh lg:justify-end lg:pb-[8dvh] lg:pr-[1.4vw] lg:pt-0 ${
                    open ? "pb-9 pt-14" : "min-h-dvh justify-end pb-[max(22px,env(safe-area-inset-bottom))] pt-[48dvh] [@media(max-height:700px)]:pt-[40dvh]"
                  }`}
                >
                  {open && (
                    <RecipeHeroObject
                      recipe={recipe}
                      className="mx-auto mb-2 h-[30dvh] w-[30dvh] lg:absolute lg:right-[4%] lg:top-[7dvh] lg:-z-10 lg:mb-0 lg:h-[min(40dvh,30vw)] lg:w-[min(40dvh,30vw)]"
                    />
                  )}
                  <motion.div layout="position" layoutDependency={open} transition={TRAVEL}>
                    <Headline text={recipe.title} entering={entering} />
                  </motion.div>

                  {open ? (
                    <motion.div key="open" {...support(0)} className="mt-4 lg:mt-6">
                      <RecipeMeta recipe={recipe} />
                      <div className="mt-6 hidden flex-col items-start gap-3 lg:flex">
                        {saveButton("")}
                        <div className="-ml-3">{feedback("start")}</div>
                      </div>
                    </motion.div>
                  ) : (
                    <>
                      <motion.p key="why" {...support(0.28)} className="mt-4 max-w-[30ch] text-[18px] leading-snug text-balance lg:mt-7 lg:text-[21px]">
                        {recipe.description}
                      </motion.p>
                      <motion.div key="actions" {...support(0.34)} className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 lg:mt-8">
                        <button type="button" onClick={openRecipe} className="btn btn-primary press grow sm:grow-0">
                          Ver receita <ArrowRight size={20} className="nudge" />
                        </button>
                        <button type="button" onClick={openAsk} className="btn btn-quiet press grow sm:grow-0">
                          Outra sugestão
                        </button>
                      </motion.div>
                    </>
                  )}
                </div>

                {open && (
                  <div className="themed relative bg-sheet lg:min-h-dvh lg:bg-transparent">
                    <div className="flex flex-col gap-12 px-[var(--gutter)] pb-10 pt-10 lg:gap-[9dvh] lg:pb-[12dvh] lg:pl-[5vw] lg:pt-[13dvh]">
                      <Ingredients recipe={recipe} />
                      <Steps recipe={recipe} />
                      <div className="lg:hidden">{feedback("center")}</div>
                    </div>
                    <div className="sticky bottom-0 z-20 bg-gradient-to-t from-sheet via-sheet/90 to-transparent px-[var(--gutter)] pb-[max(20px,env(safe-area-inset-bottom))] pt-6 lg:hidden">
                      {saveButton("w-full")}
                    </div>
                  </div>
                )}
              </article>
            </LayoutGroup>
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {asking && <AlternativePrompt key="ask" onChoose={chooseIntent} onCancel={() => setAsking(false)} />}
      </AnimatePresence>

      {/* Retorno ao salvar: diz onde a receita foi parar e leva até lá. */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            role="status"
            className="themed fixed inset-x-4 bottom-24 z-40 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-full bg-fg py-1.5 pl-6 pr-2 text-[16px] text-paper lg:bottom-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } }}
            exit={{ opacity: 0, y: 16, transition: { duration: 0.2, ease: EASE_OUT } }}
          >
            Salva na sua Biblioteca
            <button type="button" onClick={openLibrary} className="press min-h-11 rounded-full px-4 font-semibold underline-offset-4 hover:underline">
              Ver
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <LibraryDrawer open={libraryOpen} onClose={() => setLibraryOpen(false)} onOpenRecipe={openSaved} />
    </div>
  );
}
