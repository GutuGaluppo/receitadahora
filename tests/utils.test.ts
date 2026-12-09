import { describe, expect, it } from "vitest";
import { contextLine, mealForHour, seasonFor } from "@/lib/context";
import { norm, splitTerms, stem } from "@/lib/text";
import { conditionFromCode } from "@/services/weather";

describe("contexto", () => {
  it("explica o momento e o clima da sugestão", () => {
    expect(contextLine(17, null)).toBe("Lanche da tarde");
    expect(contextLine(2, null)).toBe("Lanche da noite");
    expect(contextLine(20, { temperature: 3.6, condition: "cloudy" }, "Berlim")).toBe("Jantar · 4°, nublado em Berlim");
    expect(contextLine(8, { temperature: 22, condition: "clear" })).toBe("Café da manhã · 22°, céu aberto");
  });

  it("mapeia hora → refeição", () => {
    expect(mealForHour(7)).toBe("breakfast");
    expect(mealForHour(12)).toBe("lunch");
    expect(mealForHour(16)).toBe("snack");
    expect(mealForHour(20)).toBe("dinner");
    expect(mealForHour(2)).toBe("snack");
  });
  it("estação no hemisfério sul", () => {
    expect(seasonFor(new Date(2026, 0, 10))).toBe("summer");
    expect(seasonFor(new Date(2026, 6, 10))).toBe("winter");
  });
  it("códigos WMO → condição", () => {
    expect(conditionFromCode(0)).toBe("clear");
    expect(conditionFromCode(3)).toBe("cloudy");
    expect(conditionFromCode(63)).toBe("rain");
    expect(conditionFromCode(75)).toBe("snow");
    expect(conditionFromCode(96)).toBe("storm");
  });
});

describe("texto", () => {
  it("normaliza acentos e plurais", () => {
    expect(norm("  Camarão ")).toBe("camarao");
    expect(stem("camarões")).toBe("camarao");
    expect(stem("ovos")).toBe("ovo");
  });
  it("separa termos", () => {
    expect(splitTerms("amendoim, camarão;  ovo\n")).toEqual(["amendoim", "camarão", "ovo"]);
  });
});
