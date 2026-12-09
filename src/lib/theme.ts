import type { CSSProperties } from "react";
import type { RecipePalette } from "@/types";

export function paletteVars(p: RecipePalette): CSSProperties {
  return {
    "--bg": p.background,
    "--bg2": p.backgroundSecondary ?? p.background,
    "--accent": p.accent,
    "--strong": p.accentStrong,
    "--fg": p.text,
    "--muted": p.mutedText,
  } as CSSProperties;
}

/** Luz de estúdio: clareia atrás do prato e assenta na cor cheia da receita onde fica o texto. */
export function paletteBackground(p: RecipePalette): string {
  return p.backgroundSecondary
    ? `radial-gradient(64vmax 58vmax at 70% 38% in oklab, ${p.background} 0%, ${p.backgroundSecondary} 100%) ${p.backgroundSecondary}`
    : p.background;
}
