"use client";

import { useState } from "react";
import { ingredientCutout } from "@/lib/ingredient-images";
import { dishOf, sceneOf } from "@/lib/scene";
import type { Recipe } from "@/types";
import { IngredientObject } from "./RecipeScene";

export function RecipeMeta({ recipe, className = "" }: { recipe: Recipe; className?: string }) {
  return (
    <p className={`text-[18px] ${className}`}>
      {recipe.prepTimeMinutes} min <span aria-hidden>&nbsp;·&nbsp;</span>
      Serve {recipe.servings}
    </p>
  );
}

function qty(q: number): string {
  const whole = Math.trunc(q);
  const frac = q - whole;
  const f = frac === 0.5 ? "½" : frac === 0.25 ? "¼" : frac === 0.75 ? "¾" : "";
  if (f) return whole ? `${whole}${f}` : f;
  return Number.isInteger(q) ? String(q) : String(q).replace(".", ",");
}

/** "300 g", "1 dente", "2", "a gosto, opcional". */
function amount(i: Recipe["ingredients"][number]): string {
  // quantity null (ou unidade "a gosto") nunca vira "0 g": é "a gosto".
  const base = i.quantity === null || i.unit === "a gosto" ? "a gosto" : i.unit === "un" || i.unit === "" ? qty(i.quantity) : `${qty(i.quantity)} ${i.unit}`;
  return i.optional ? `${base}, opcional` : base;
}

export function Ingredients({ recipe }: { recipe: Recipe }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const toggle = (item: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });

  // Só quem estava na cena voa até aqui. Sem foto do prato, o primeiro fica junto do título.
  const scene = sceneOf(recipe);
  const waiting = new Set(scene.items.slice(dishOf(recipe) ? 0 : 1).map((i) => i.name));

  return (
    <section aria-labelledby="ingredientes">
      <h2 id="ingredientes" className="display arrive text-[36px] lg:text-[44px]">
        Ingredientes
      </h2>
      <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
        {recipe.ingredients.map((ing) => {
          const checked = done.has(ing.item);
          const name = ingredientCutout(ing.item);
          const travels = name !== null && waiting.delete(name);
          return (
            <li key={ing.item} className="border-b border-fg/10">
              {/* marcar enquanto prepara: toque risca o item */}
              <label className="press flex min-h-[84px] cursor-pointer items-center gap-4 py-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle(ing.item)} />
                <span aria-hidden className={`flex h-16 w-16 shrink-0 items-center justify-center transition-opacity duration-200 ${checked ? "opacity-35" : ""}`}>
                  {name ? (
                    <IngredientObject recipeId={recipe.id} name={name} travels={travels} className="h-16 w-16" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  )}
                </span>
                <span className="arrive min-w-0 leading-snug">
                  <span className="strike text-[18px] font-medium" data-on={checked}>
                    {ing.item}
                  </span>
                  <span className="block text-[16px] text-muted">{amount(ing)}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Steps({ recipe }: { recipe: Recipe }) {
  return (
    <section aria-labelledby="preparo" className="arrive">
      <h2 id="preparo" className="display text-[36px] lg:text-[44px]">
        Modo de preparo
      </h2>
      <ol className="mt-5">
        {recipe.steps.map((s) => (
          <li key={s.number} className="grid grid-cols-[2.6rem_1fr] items-baseline border-t border-fg/10 py-5 lg:grid-cols-[4.5rem_1fr] lg:py-7">
            <span className="display text-[34px] leading-none text-strong lg:text-[52px]">{s.number}</span>
            <p className="max-w-[46ch] text-pretty text-[19px] leading-[1.5] lg:text-[21px]">{s.instruction}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
