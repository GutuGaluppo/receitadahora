/**
 * Vocabulário de movimento do app. Curvas fortes e poucas durações, para tudo parecer uma coisa só.
 * As mesmas curvas existem em globals.css (--ease-out, --ease-drawer).
 */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
/** Cor que toma a tela: arranca logo (não deixa a tela vazia) e assenta devagar. */
export const EASE_WIPE = [0.5, 0, 0.1, 1] as const;
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

/** Objeto que muda de lugar (cena ↔ lista). */
export const TRAVEL = { type: "spring", duration: 0.6, bounce: 0.12 } as const;

/** Sai mais rápido do que entra: quem fechou já decidiu. */
export const SHEET_IN = { duration: 0.45, ease: EASE_DRAWER } as const;
export const SHEET_OUT = { duration: 0.28, ease: EASE_DRAWER } as const;
