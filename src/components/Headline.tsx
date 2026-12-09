"use client";

import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

const WORD_DELAY = [0, 0.06, 0.11, 0.15, 0.18, 0.2];

/**
 * Título de capa. Cada palavra sobe de trás da própria linha, com atraso decrescente.
 * A máscara é clip-path (e não overflow): não mexe na linha de base nem corta acentos e descendentes.
 */
export function Headline({ text, entering, delay = 0.08 }: { text: string; entering: boolean; delay?: number }) {
  return (
    <h1 className="headline">
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="inline-block whitespace-nowrap [clip-path:inset(-0.14em_-0.12em_-0.2em)]">
            <motion.span
              className="inline-block"
              initial={entering ? { y: "118%", opacity: 0 } : false}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.75,
                ease: EASE_OUT,
                delay: delay + WORD_DELAY[Math.min(i, WORD_DELAY.length - 1)],
                opacity: { duration: 0.2, delay: delay + WORD_DELAY[Math.min(i, WORD_DELAY.length - 1)] },
              }}
            >
              {word}
            </motion.span>
          </span>
        </span>
      ))}
    </h1>
  );
}
