#!/usr/bin/env node
/**
 * Recortes leves para o app: lê os PNGs originais (1–3 MB), apara a transparência e grava WebP.
 *
 *   node scripts/optimize-cutouts.mjs
 *
 *   public/ingredients/ingredient-<nome>.png → public/cutouts/<nome>.webp   (640 px)
 *   DISHES                                   → public/cutouts/dish-<nome>.webp (1200 px)
 *
 * Rode de novo ao adicionar fotos e inclua os nomes novos em src/lib/ingredient-images.ts.
 */
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const OUT = `${root}/public/cutouts`;
mkdirSync(OUT, { recursive: true });

const DISHES = {
  "pasta-cremosa-abobora": "recipe-013-massa-abobora-salvia.png",
  "torrada-abacate-ovo": "recipe-011-torrada-abacate-ovos.png",
};

async function convert(src, out, size, quality) {
  if (statSync(out, { throwIfNoEntry: false })?.mtimeMs > statSync(src).mtimeMs) return 0;
  const { size: bytes } = await sharp(src)
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 })
    .resize(size, size, { fit: "inside", withoutEnlargement: true })
    .webp({ quality, alphaQuality: 80, effort: 5 })
    .toFile(out);
  return bytes;
}

let total = 0;
let count = 0;
for (const f of readdirSync(`${root}/public/ingredients`)) {
  const name = /^ingredient-(.+)\.png$/.exec(f)?.[1];
  if (!name) continue;
  total += await convert(`${root}/public/ingredients/${f}`, `${OUT}/${name}.webp`, 640, 72);
  count++;
}
for (const [name, f] of Object.entries(DISHES)) {
  total += await convert(`${root}/public/recipes/${f}`, `${OUT}/dish-${name}.webp`, 1200, 74);
  count++;
}
console.log(`✔ ${count} recortes, ${(total / 1e6).toFixed(1)} MB gravados`);
