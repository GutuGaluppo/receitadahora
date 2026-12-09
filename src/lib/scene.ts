import { hash } from "@/lib/color";
import { ingredientCutout, slugify } from "@/lib/ingredient-images";
import type { Recipe } from "@/types";

/**
 * A "cena" de uma receita: o prato fotografado (se houver) e os ingredientes reais dela, dispostos como
 * mise en place. Sem foto do prato, o ingrediente mais bonito assume o centro. Nunca mostra comida que
 * não está na receita.
 */

/** Seguram o centro da composição. */
const STAR = new Set([
  "abacate", "abobora", "abobrinha", "alface", "banana", "batata-doce", "berinjela", "brocolis", "camarao", "cebola-roxa",
  "cenoura", "cogumelo", "cogumelos-mistos", "cogumelos-variados", "couve", "espaguete", "espinafre", "grao-de-bico", "limao", "limao-2", "maca",
  "mandioca", "manga", "manjericao", "milho", "morango", "ovos", "pao-integral", "parmesao", "pepino", "pimentao-verde",
  "pimentao-vermelho", "queijo", "queijo-minas", "repolho", "repolho-roxo", "salmao", "tagliatelle", "tomate",
]);

/** Ficam só na lista: rótulos, carne crua, pós brancos, líquidos. */
const PLAIN = new Set([
  "acucar", "agua", "amido-milho", "azeite-2", "caldo-legumes", "carne-bovina", "carne-cubos", "carne-desfiada",
  "carne-desfiada-2", "farinha-trigo", "frango", "leite", "leite-soja", "molho-shoyu", "oleo", "oleo-gergelim",
  "peito-de-frango", "peixe-branco", "peixe-posta", "sal-grosso", "tilapia",
]);

const MAX = 6;
const MIN = 3;

/** Fotos do catálogo de exemplo que têm versão recortada. As demais (Studio) dissolvem a borda. */
const DISH_CUTOUT: Record<string, string> = {
  "/recipes/pasta-cremosa-abobora.webp": "/cutouts/dish-pasta-cremosa-abobora.webp",
  "/recipes/torrada-abacate-ovo.webp": "/cutouts/dish-torrada-abacate-ovo.webp",
};

export type Dish = { src: string; feather: boolean };
export type Slot = {
  /** Centro, em % da cena; largura em cqmin; rotação em graus. */
  x: number;
  y: number;
  w: number;
  r: number;
  /** 0 = colado no fundo, 1 = mais perto de quem olha (responde mais ao cursor). */
  depth: number;
  z: number;
};
export type SceneItem = { name: string; slot: Slot };
export type Scene = { dish: Dish | null; dishSlot: Slot; items: SceneItem[] };

const WITHOUT_DISH: Slot[] = [
  { x: 47, y: 47, w: 60, r: -5, depth: 0.45, z: 2 },
  { x: 86, y: 25, w: 42, r: 9, depth: 0.75, z: 1 },
  { x: 83, y: 79, w: 40, r: -8, depth: 0.9, z: 3 },
  { x: 29, y: 85, w: 28, r: 10, depth: 1, z: 4 },
  { x: 43, y: 10, w: 27, r: -12, depth: 0.3, z: 1 },
  { x: 12, y: 24, w: 18, r: 16, depth: 0.6, z: 1 },
];

const SOLO: Slot[] = [{ x: 50, y: 50, w: 78, r: -4, depth: 0.6, z: 2 }];

/** Receita de dois ingredientes: um par, e não uma cena com buracos. */
const PAIR: Slot[] = [
  { x: 45, y: 56, w: 70, r: -5, depth: 0.5, z: 2 },
  { x: 80, y: 24, w: 46, r: 8, depth: 0.85, z: 1 },
];

const WITH_DISH: Slot[] = [
  { x: 88, y: 17, w: 27, r: 10, depth: 0.8, z: 1 },
  { x: 86, y: 86, w: 29, r: -8, depth: 1, z: 3 },
  { x: 22, y: 88, w: 22, r: 12, depth: 0.9, z: 3 },
  { x: 28, y: 12, w: 20, r: -14, depth: 0.4, z: 1 },
];
const DISH_SLOT: Slot = { x: 54, y: 50, w: 96, r: 0, depth: 0.35, z: 2 };

/** 0 = bonito e citado no título; 1 = bonito; 2 = citado no título; 3 = os demais; 4 = só se faltar gente. */
function rankIn(recipe: Recipe): Map<string, number> {
  const title = slugify(recipe.title).split("-");
  const ranks = new Map<string, number>();
  for (const { item } of recipe.ingredients) {
    const name = ingredientCutout(item);
    if (!name || ranks.has(name)) continue;
    const word = slugify(item).split("-")[0].replace(/s$/, "");
    const named = title.some((t) => t.replace(/s$/, "") === word);
    ranks.set(name, PLAIN.has(name) ? 4 : STAR.has(name) ? (named ? 0 : 1) : named ? 2 : 3);
  }
  return ranks;
}

export function dishOf(recipe: Recipe): Dish | null {
  if (!recipe.imageUrl) return null;
  const cutout = DISH_CUTOUT[recipe.imageUrl];
  return cutout ? { src: cutout, feather: false } : { src: recipe.imageUrl, feather: true };
}

export function sceneOf(recipe: Recipe): Scene {
  const dish = dishOf(recipe);
  const ranks = rankIn(recipe);
  const rank = (name: string) => ranks.get(name) ?? 4;
  // `sort` é estável: dentro de cada nível vale a ordem da receita (o principal vem primeiro).
  const names = [...ranks.keys()];
  const ordered = [...names].sort((a, b) => rank(a) - rank(b));
  const showy = ordered.filter((n) => rank(n) < 4);
  const slots = dish ? WITH_DISH : names.length === 1 ? SOLO : names.length === 2 ? PAIR : WITHOUT_DISH;
  const picked = ordered.slice(0, Math.min(MAX, slots.length, Math.max(MIN, showy.length)));

  // Duas composições espelhadas, fixas por receita: a mesma receita é sempre a mesma imagem.
  const flip = hash(recipe.slug) % 2 === 1;
  const items = picked.map((name, i) => {
    const s = slots[i];
    return { name, slot: flip ? { ...s, y: 100 - s.y, r: -s.r } : s };
  });
  return { dish, dishSlot: DISH_SLOT, items };
}
