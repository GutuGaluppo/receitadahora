"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_WIPE } from "@/lib/motion";
import { paletteBackground } from "@/lib/theme";
import type { RecipePalette } from "@/types";

type Layer = { id: number; palette: RecipePalette };

const keyOf = (p: RecipePalette) => p.background + (p.backgroundSecondary ?? "");

/**
 * Fundo da receita. Trocar de paleta abre a cor nova a partir do ponto onde fica o prato
 * (a mesma origem da luz); ao terminar, a camada antiga é descartada.
 */
export function AtmosphereBackground({ palette, mood }: { palette: RecipePalette; mood?: "rain" | "night" | null }) {
  const reduced = useReducedMotion();
  const counter = useRef(0);
  const [layers, setLayers] = useState<Layer[]>([{ id: 0, palette }]);
  const key = keyOf(palette);

  useEffect(() => {
    setLayers((current) => {
      if (keyOf(current[current.length - 1].palette) === key) return current;
      counter.current += 1;
      return [...current.slice(-1), { id: counter.current, palette }];
    });
    // A barra do navegador e a área além da rolagem acompanham a receita.
    const edge = palette.backgroundSecondary ?? palette.background;
    document.documentElement.style.background = edge;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", edge);
  }, [key, palette]);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden">
      {layers.map((layer, i) => (
        <motion.div
          key={layer.id}
          className="absolute inset-0"
          style={{ background: paletteBackground(layer.palette) }}
          initial={i === 0 && layers.length === 1 ? false : reduced ? { opacity: 0 } : { clipPath: "circle(0% at 70% 38%)" }}
          animate={reduced ? { opacity: 1 } : { clipPath: "circle(125% at 70% 38%)" }}
          transition={reduced ? { duration: 0.3 } : { duration: 0.8, ease: EASE_WIPE }}
          onAnimationComplete={() => setLayers((cur) => (cur.length > 1 && cur[cur.length - 1].id === layer.id ? [layer] : cur))}
        />
      ))}
      {/* Atmosfera extremamente sutil: chuva esfria, noite escurece um pouco. */}
      <div
        className="absolute inset-0 transition-opacity duration-[1200ms]"
        style={{
          opacity: mood ? 1 : 0,
          background:
            mood === "rain"
              ? "linear-gradient(180deg, rgba(70,95,125,0.07), rgba(70,95,125,0.02))"
              : "linear-gradient(180deg, rgba(20,20,40,0.035), rgba(20,20,40,0.01))",
        }}
      />
    </div>
  );
}
