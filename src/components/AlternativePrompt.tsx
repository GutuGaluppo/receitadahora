"use client";

import { motion, type PanInfo } from "framer-motion";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { SHEET_IN, SHEET_OUT } from "@/lib/motion";
import { ArrowRight } from "./icons";
import type { Intent } from "@/types";

const OPTIONS: { id: Intent; label: string }[] = [
  { id: "faster", label: "Mais rápido" },
  { id: "lighter", label: "Mais leve" },
  { id: "comfort", label: "Algo reconfortante" },
  { id: "surprise", label: "Surpreenda-me" },
];

/** Faixa que sobe do rodapé na cor forte da receita. A cena continua visível acima; arrastar para baixo fecha. */
export function AlternativePrompt({ onChoose, onCancel }: { onChoose: (intent: Intent) => void; onCancel: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Foco entra na primeira opção e volta para quem abriu ao fechar.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    return () => opener?.focus?.({ preventScroll: true });
  }, []);

  // Tab circula dentro do painel (é um diálogo modal).
  const trapTab = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const items = [...panelRef.current.querySelectorAll<HTMLButtonElement>("button")];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  // Distância OU velocidade: um peteleco curto também fecha.
  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    if (offset.y > 120 || velocity.y > 500) onCancel();
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-black/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: SHEET_IN }}
        exit={{ opacity: 0, transition: SHEET_OUT }}
        onClick={onCancel}
        aria-hidden
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="alt-title"
        ref={panelRef}
        onKeyDown={trapTab}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={onDragEnd}
        className="themed fixed inset-x-0 bottom-0 z-50 touch-none bg-strong px-[var(--gutter)] pb-[max(20px,env(safe-area-inset-bottom))] pt-3 text-white lg:pb-[6dvh] lg:pt-[7dvh]"
        initial={{ y: "100%" }}
        animate={{ y: 0, transition: SHEET_IN }}
        exit={{ y: "100%", transition: SHEET_OUT }}
      >
        {/* Cobre o vão sob a faixa se ela for puxada para cima. */}
        <div aria-hidden className="absolute inset-x-0 top-full h-40 bg-inherit" />
        <div aria-hidden className="mx-auto mb-6 h-1 w-10 rounded-full bg-white/40 lg:hidden" />
        <div className="lg:grid lg:grid-cols-[46%_54%]">
          <h2 id="alt-title" className="display mb-4 max-w-[12ch] text-[32px] lg:mb-0 lg:text-[clamp(40px,4.4vw,72px)] lg:leading-[0.96]">
            O que você prefere agora?
          </h2>
          <div>
            <ul>
              {OPTIONS.map(({ id, label }) => (
                <li key={id} className="border-t border-white/20">
                  <button
                    type="button"
                    onClick={() => onChoose(id)}
                    className="press group flex min-h-[60px] w-full items-center justify-between text-left text-[20px] font-medium lg:min-h-[72px] lg:text-[24px]"
                  >
                    <span className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:[@media(hover:hover)]:translate-x-2">{label}</span>
                    <ArrowRight size={22} className="opacity-60 transition-opacity duration-200 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={onCancel} className="press mt-2 min-h-11 text-[16px] text-white/85 underline-offset-4 hover:underline">
              Voltar
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
