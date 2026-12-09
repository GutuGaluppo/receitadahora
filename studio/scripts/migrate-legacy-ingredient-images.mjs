#!/usr/bin/env node
/**
 * Migra para o R2 (staging ou produção) os recortes de ingredientes (WebP transparente)
 * já presentes em public/cutouts do app. A origem de verdade dos vínculos é
 * src/lib/ingredient-images.ts (ingredientCutout/cutoutSrc), a mesma usada pelo app.
 *
 * Por segurança:
 * - sem --apply só mostra o plano;
 * - nunca substitui o asset atual de um ingrediente;
 * - assets entram em "review", para aprovação editorial no Studio;
 * - se a gravação no D1 falhar, remove do R2 só os objetos que o D1 não registrou
 *   (o D1 remoto não tem transação: uma falha no meio deixa parte gravada).
 *
 * Com mais de uma conta Cloudflare no login, defina CLOUDFLARE_ACCOUNT_ID (conta "Receita da Hora").
 *
 * Uso (o ambiente padrão é staging; produção precisa ser explícita):
 *   npm run migrate:legacy-ingredient-images
 *   npm run migrate:legacy-ingredient-images -- --apply
 *   npm run migrate:legacy-ingredient-images -- --apply --env production
 */
import { build } from "esbuild";
import { execFile, execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../..", import.meta.url));
const studio = fileURLToPath(new URL("..", import.meta.url));
const BUCKETS = { staging: "receita-da-hora-assets-staging", production: "receita-da-hora-assets-prod" };
const argv = process.argv.slice(2);
const apply = argv.includes("--apply");
const envIdx = argv.indexOf("--env");
const env = envIdx >= 0 ? argv[envIdx + 1] : "staging";
const known = new Set(["--apply", "--env", ...Object.keys(BUCKETS)]);
if (argv.some((arg) => !known.has(arg)) || !BUCKETS[env]) {
  console.error("Uso: npm run migrate:legacy-ingredient-images [-- --apply] [--env staging|production]");
  process.exit(1);
}
const bucket = BUCKETS[env];
console.log(`• Ambiente: ${env} (D1 remoto + R2 ${bucket})`);

async function load(entry, alias = {}) {
  const out = await build({
    entryPoints: [entry], bundle: true, write: false, format: "esm", platform: "node", logLevel: "silent", alias,
  });
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString("base64")}`);
}

const [{ RECIPES }, { ingredientCutout, cutoutSrc }, { ingredientKey, slugify }] = await Promise.all([
  load(`${root}/src/data/recipes.ts`, { "@": `${root}/src` }),
  load(`${root}/src/lib/ingredient-images.ts`),
  load(`${studio}/src/worker/lib/text.ts`),
]);

const clean = (value) => value.charAt(0).toUpperCase() + value.slice(1).replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
const sql = (value) => `'${String(value).replace(/'/g, "''")}'`;
const legacyId = (key) => `ingredient_legacy_${slugify(key).replace(/-/g, "_")}`;
const assetId = (key) => `asset_legacy_ingredient_${slugify(key).replace(/-/g, "_")}`;

/** Um ingrediente do D1 por normalized_name, com o mesmo recorte que o app exibe. */
const r2Key = (slug) => `ingredients/${slug}.webp`;
const manifest = new Map();
for (const recipe of RECIPES) {
  for (const ingredient of recipe.ingredients) {
    const key = ingredientKey(ingredient.item);
    const cutout = ingredientCutout(ingredient.item);
    if (!key || !cutout) continue;
    const imageUrl = cutoutSrc(cutout);
    const source = join(root, "public", imageUrl);
    const entry = { id: legacyId(key), key, slug: slugify(clean(ingredient.item)), source };
    const current = manifest.get(key);
    if (current && current.source !== source) {
      throw new Error(`Imagens ambíguas para "${key}": ${basename(current.source)} e ${basename(source)}.`);
    }
    manifest.set(key, entry);
  }
}

const items = [...manifest.values()].sort((a, b) => a.key.localeCompare(b.key, "pt-BR"));
const absent = items.filter((item) => !existsSync(item.source));
if (absent.length) throw new Error(`Recortes ausentes em public/cutouts: ${absent.map((item) => basename(item.source)).join(", ")}.`);
console.log(`• ${items.length} imagens de ingrediente encontradas para migrar.`);

if (!apply) {
  console.log("• Simulação concluída. Nenhum arquivo foi enviado nem banco alterado.");
  console.log(`• Para aplicar: npm run migrate:legacy-ingredient-images -- --apply --env ${env}`);
  process.exit(0);
}

function wrangler(args) {
  return execFileSync("npx", ["wrangler", ...args], { cwd: studio, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
}

function wranglerAsync(args) {
  return new Promise((resolve, reject) => {
    execFile("npx", ["wrangler", ...args], { cwd: studio, maxBuffer: 1024 * 1024 }, (error, stdout, stderr) => {
      if (error) reject(new Error(`${error.message}${stderr ? `\n${stderr}` : ""}`));
      else resolve(stdout);
    });
  });
}

async function mapLimit(values, limit, fn) {
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(limit, values.length) }, async () => {
    while (cursor < values.length) {
      const value = values[cursor++];
      await fn(value);
    }
  }));
}

function query(command) {
  const raw = wrangler(["d1", "execute", "DB", "--env", env, "--remote", "--json", "--command", command]);
  const payload = JSON.parse(raw);
  return Array.isArray(payload) ? payload.flatMap((result) => Array.isArray(result.results) ? result.results : []) : [];
}

const ids = items.map((item) => sql(item.id)).join(",");
const current = query(`SELECT i.id, i.slug, i.asset_id, a.r2_key AS current_r2_key FROM ingredients i LEFT JOIN assets a ON a.id = i.asset_id AND a.deleted_at IS NULL WHERE i.id IN (${ids})`);
const byId = new Map(current.map((row) => [row.id, row]));
const missing = items.filter((item) => !byId.has(item.id));
if (missing.length) throw new Error(`Ingredientes legacy ausentes no D1: ${missing.map((item) => item.key).join(", ")}. Rode primeiro npm run import:legacy -- --apply --env ${env}.`);

const candidates = items
  .map((item) => ({ ...item, db: byId.get(item.id) }))
  .filter((item) => !item.db.asset_id);
const skipped = items.length - candidates.length;
if (skipped) console.log(`• ${skipped} ingrediente(s) já têm asset e serão preservados.`);

const keys = candidates.map((item) => sql(r2Key(item.db.slug)));
const taken = keys.length
  ? query(`SELECT r2_key FROM assets WHERE deleted_at IS NULL AND r2_key IN (${keys.join(",")})`)
  : [];
if (taken.length) throw new Error(`Chaves de R2 já registradas sem asset atual: ${taken.map((row) => row.r2_key).join(", ")}. Revise manualmente para não sobrescrever conteúdo.`);

if (!candidates.length) {
  console.log("• Nada a migrar.");
  process.exit(0);
}

const uploaded = [];
try {
  await mapLimit(candidates, 6, async (item) => {
    const key = r2Key(item.db.slug);
    await wranglerAsync(["r2", "object", "put", `${bucket}/${key}`, "--remote", "--file", item.source, "--content-type", "image/webp", "--cache-control", "public, max-age=31536000, immutable"]);
    uploaded.push(key);
  });

  const timestamp = new Date().toISOString();
  const statements = [];
  for (const item of candidates) {
    const key = r2Key(item.db.slug);
    statements.push(
      `INSERT INTO assets (id, type, owner_id, r2_key, filename, mime_type, size_bytes, version, status, created_at, updated_at) VALUES (${sql(assetId(item.key))}, 'ingredient', ${sql(item.id)}, ${sql(key)}, ${sql(basename(item.source))}, 'image/webp', ${readFileSync(item.source).byteLength}, 1, 'review', ${sql(timestamp)}, ${sql(timestamp)});`,
      `UPDATE ingredients SET asset_id = ${sql(assetId(item.key))}, updated_at = ${sql(timestamp)} WHERE id = ${sql(item.id)} AND asset_id IS NULL;`,
    );
  }
  // `--command` evita o modo de importação de arquivo do D1, que bloqueia o banco
  // e pode falhar com D1_RESET_DO em bancos remotos recém-criados. D1 remoto não
  // aceita BEGIN/COMMIT explícitos; cada par INSERT/UPDATE é idempotente.
  wrangler(["d1", "execute", "DB", "--env", env, "--remote", "--command", statements.join("\n")]);
} catch (error) {
  // O D1 remoto aplica as instruções em sequência, sem transação: uma falha no meio
  // deixa parte dos registros gravada. Só removemos do R2 o que o D1 NÃO registrou;
  // apagar tudo deixaria registros apontando para arquivos inexistentes.
  let registered;
  try {
    const rows = uploaded.length
      ? query(`SELECT r2_key FROM assets WHERE deleted_at IS NULL AND r2_key IN (${uploaded.map(sql).join(",")})`)
      : [];
    registered = new Set(rows.map((row) => row.r2_key));
  } catch {
    console.error("✘ Não foi possível conferir o D1 após a falha. Nenhum arquivo foi removido do R2; revise manualmente:");
    for (const key of uploaded) console.error(`  ${key}`);
    throw error;
  }
  const orphans = uploaded.filter((key) => !registered.has(key));
  for (const key of orphans) {
    try { wrangler(["r2", "object", "delete", `${bucket}/${key}`, "--remote"]); } catch { /* best effort: report the original error */ }
  }
  if (registered.size) console.error(`• ${registered.size} imagem(ns) já registrada(s) no D1 foram mantidas no R2.`);
  if (orphans.length) console.error(`• ${orphans.length} imagem(ns) sem registro foram removidas do R2.`);
  throw error;
}

console.log(`✔ ${candidates.length} imagem(ns) enviada(s) ao R2 e vinculada(s) como "em revisão".`);
console.log("Próximo passo: no Studio, aprove as imagens em Ingredientes → pendentes.");
