"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EASE_OUT } from "@/lib/motion";
import { Heart } from "./icons";
import { useApp } from "./providers/AppProvider";
import { useCatalog } from "./providers/CatalogProvider";
import { RecipeThumb } from "./RecipeScene";

type Tab = "saved" | "made";

export function SavedRecipes({ onOpen }: { onOpen: (id: string) => void }) {
  const { data, toggleSaved, isSaved } = useApp();
  const { byId } = useCatalog();
  const [tab, setTab] = useState<Tab>("saved");

  // Salvas cuja receita saiu do catálogo (despublicada) continuam visíveis como "indisponível": nada some em silêncio.
  const saved = [...data.saved]
    .sort((a, b) => b.savedAt.localeCompare(a.savedAt))
    .map((s) => ({ id: s.recipeId, recipe: byId.get(s.recipeId) ?? null }));
  // "Já preparadas": receitas em que a pessoa marcou "Gostei" (mais recente primeiro, sem repetir).
  const made = [
    ...new Set(
      [...data.feedback]
        .reverse()
        .filter((f) => f.type === "liked")
        .map((f) => f.recipeId),
    ),
  ].map((id) => ({
    id,
    recipe: byId.get(id) ?? null,
  }));
  const items = tab === "saved" ? saved : made;

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "saved", label: "Receitas salvas", count: saved.length },
    { id: "made", label: "Já preparadas", count: made.length },
  ];

  return (
    <section aria-label="Suas receitas">
      <div role="tablist" aria-label="Suas receitas" className="mb-4 flex border-b border-fg/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="lib-panel"
            onClick={() => setTab(t.id)}
            className={`press relative mr-6 min-h-12 text-[17px] font-medium ${tab === t.id ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            {t.label}
            <span className="sr-only">, {t.count}</span>
            {tab === t.id && (
              <motion.span layoutId="lib-tab" aria-hidden transition={{ duration: 0.25, ease: EASE_OUT }} className="absolute inset-x-0 -bottom-px h-0.5 bg-strong" />
            )}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="lib-panel" aria-labelledby={`tab-${tab}`}>
        {items.length === 0 ? (
          <p className="max-w-xs py-4 text-muted">
            {tab === "saved"
              ? "Nada salvo ainda. Quando salvar uma receita, ela aparece aqui."
              : "Quando marcar “Gostei” numa receita que preparou, ela aparece aqui."}
          </p>
        ) : (
          <ul>
            <AnimatePresence mode="popLayout" initial={false}>
            {items.map(({ id, recipe: r }) =>
              r ? (
                <motion.li key={id} layout="position" exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="flex items-center gap-2 border-b border-fg/10 py-3">
                  <button
                    type="button"
                    onClick={() => onOpen(r.id)}
                    className="press flex min-h-[88px] flex-1 items-center gap-5 text-left"
                  >
                    <RecipeThumb recipe={r} className="h-[88px] w-[88px]" />
                    <span className="flex flex-col">
                      <span className="display text-[24px] leading-tight">{r.title}</span>
                      <span className="mt-0.5 text-[15px] text-muted">{r.prepTimeMinutes} min</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSaved(r.id)}
                    aria-pressed={isSaved(r.id)}
                    aria-label={isSaved(r.id) ? `Remover ${r.title} das salvas` : `Salvar ${r.title}`}
                    className="press flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-strong hover:bg-strong/10"
                  >
                    <Heart size={26} filled={isSaved(r.id)} />
                  </button>
                </motion.li>
              ) : (
                <motion.li key={id} layout="position" exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="flex items-center gap-2 border-b border-fg/10 py-3">
                  <span className="flex min-h-[72px] flex-1 flex-col justify-center pl-2">
                    <span className="display text-[19px] leading-tight text-muted">Receita indisponível</span>
                    <span className="mt-0.5 text-[15px] text-muted">Saiu do catálogo por enquanto. Seu registro está guardado.</span>
                  </span>
                  {tab === "saved" && (
                    <button
                      type="button"
                      onClick={() => toggleSaved(id)}
                      aria-label="Remover receita indisponível das salvas"
                      className="press flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-strong hover:bg-strong/10"
                    >
                      <Heart size={26} filled />
                    </button>
                  )}
                </motion.li>
              ),
            )}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </section>
  );
}
