"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT, SHEET_IN, SHEET_OUT } from "@/lib/motion";
import { AccountPanel } from "./AccountPanel";
import { ChevronLeft, Close, Sliders } from "./icons";
import { SavedRecipes } from "./SavedRecipes";
import { TasteProfile } from "./TasteProfile";

/**
 * Desktop: folha de altura cheia à direita, a Home continua visível atrás.
 * Mobile: tela cheia. A Home nunca desmonta, então scroll e estado dela são preservados.
 */
export function LibraryDrawer({
  open,
  onClose,
  onOpenRecipe,
}: {
  open: boolean;
  onClose: () => void;
  onOpenRecipe: (id: string) => void;
}) {
  const [view, setView] = useState<"library" | "taste">("library");
  const [returning, setReturning] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    if (window.matchMedia("(max-width: 1023px)").matches) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      (openerRef.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  const close = (
    <button
      ref={closeRef}
      type="button"
      onClick={onClose}
      aria-label="Fechar biblioteca"
      className="press flex h-11 w-11 items-center justify-center rounded-full text-strong hover:bg-strong/10"
    >
      <Close size={24} />
    </button>
  );

  return (
    <AnimatePresence onExitComplete={() => {
        setView("library");
        setReturning(false);
      }}>
      {open && (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-40 bg-black/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SHEET_IN }}
            exit={{ opacity: 0, transition: SHEET_OUT }}
            onClick={onClose}
            aria-hidden
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={view === "taste" ? "Meu gosto" : "Biblioteca"}
            className="themed fixed inset-0 z-50 flex flex-col bg-sheet lg:left-auto lg:w-[min(46vw,660px)]"
            initial={{ x: "100%" }}
            animate={{ x: 0, transition: SHEET_IN }}
            exit={{ x: "100%", transition: SHEET_OUT }}
          >
            <div className="flex-1 overflow-y-auto overscroll-contain px-[var(--gutter)] pb-12 pt-5 lg:px-12 lg:pt-10">
              {/* Entrar em "Meu gosto" avança (direita); voltar, recua. */}
              {view === "library" ? (
                <motion.div key="library" initial={returning ? { opacity: 0, x: -20 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}>
                  <header className="mb-6 flex items-center justify-between gap-3">
                    <h2 className="display text-[clamp(34px,4vw,56px)]">Biblioteca</h2>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setView("taste")}
                        className="press flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-3 text-[16px] font-medium text-strong hover:bg-strong/10"
                      >
                        <Sliders size={20} />
                        Meu gosto
                      </button>
                      {close}
                    </div>
                  </header>
                  <SavedRecipes onOpen={onOpenRecipe} />
                  <AccountPanel />
                </motion.div>
              ) : (
                <motion.div key="taste" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, ease: EASE_OUT }}>
                  <header className="mb-2 flex items-start justify-between gap-3">
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setReturning(true);
                          setView("library");
                        }}
                        className="press -ml-2 mb-2 flex min-h-11 items-center gap-1 px-2 text-[15px] text-muted hover:text-fg"
                      >
                        <ChevronLeft size={18} /> Biblioteca
                      </button>
                      <h2 className="display text-[clamp(34px,4vw,56px)]">Meu gosto</h2>
                    </div>
                    {close}
                  </header>
                  <TasteProfile />
                </motion.div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
