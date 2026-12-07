import type { MealType, WeatherCondition, WeatherContext } from "@/types";

export type Season = "spring" | "summer" | "fall" | "winter";

/** Refeição esperada para a hora local. */
export function mealForHour(hour: number): MealType {
  if (hour >= 5 && hour < 11) return "breakfast";
  if (hour >= 11 && hour < 15) return "lunch";
  if (hour >= 15 && hour < 18) return "snack";
  if (hour >= 18 && hour <= 23) return "dinner";
  return "snack";
}

export const MEAL_LABEL: Record<MealType, string> = {
  breakfast: "Café da manhã",
  lunch: "Almoço",
  snack: "Lanche",
  dinner: "Jantar",
};

const MOMENT_LABEL: Record<MealType, string> = {
  breakfast: "Café da manhã",
  lunch: "Almoço",
  snack: "Lanche da tarde",
  dinner: "Jantar",
};

const CONDITION_LABEL: Record<WeatherCondition, string> = {
  clear: "céu aberto",
  cloudy: "nublado",
  rain: "chuva",
  snow: "neve",
  storm: "tempestade",
};

/**
 * Linha curta que explica "por que esta receita agora": momento do dia + clima.
 * Ex.: "Lanche da tarde · 4°, nublado em Berlim". Sem clima, só o momento.
 */
export function contextLine(hour: number, weather: WeatherContext | null, city?: string): string {
  const meal = mealForHour(hour);
  const moment = meal === "snack" && (hour >= 22 || hour < 5) ? "Lanche da noite" : MOMENT_LABEL[meal];
  if (!weather) return moment;
  const where = city ? ` em ${city}` : "";
  return `${moment} · ${Math.round(weather.temperature)}°, ${CONDITION_LABEL[weather.condition]}${where}`;
}

/** Estação no hemisfério sul (público-alvo: Brasil). */
export function seasonFor(date: Date): Season {
  const m = date.getMonth();
  if (m === 11 || m <= 1) return "summer";
  if (m <= 4) return "fall";
  if (m <= 7) return "winter";
  return "spring";
}
