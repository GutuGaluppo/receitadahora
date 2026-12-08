import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import snapshot from "@/data/catalog.snapshot.json";
import { toRecipe } from "@/lib/catalog-adapter";
import { cutoutSrc, ingredientCutout } from "@/lib/ingredient-images";
import { sceneOf } from "@/lib/scene";
import type { StudioPublicRecipe } from "@contracts/catalog";

const recipes = (snapshot.recipes as unknown as StudioPublicRecipe[]).map((r) => toRecipe(r, null));
const bySlug = (slug: string) => recipes.find((r) => r.slug === slug)!;

describe("cena da receita", () => {
  it("só mostra ingredientes da própria receita, sem repetir", () => {
    for (const r of recipes) {
      const own = new Set(r.ingredients.map((i) => ingredientCutout(i.item)));
      const names = sceneOf(r).items.map((i) => i.name);
      expect(new Set(names).size, r.slug).toBe(names.length);
      for (const n of names) expect(own.has(n), `${r.slug}: ${n}`).toBe(true);
    }
  });

  it("nenhuma receita do catálogo de exemplo fica sem imagem, e todo recorte existe em disco", () => {
    for (const r of recipes) {
      const { dish, items } = sceneOf(r);
      expect(items.length, r.slug).toBeGreaterThan(0);
      const srcs = [...(dish ? [dish.src] : []), ...r.ingredients.flatMap((i) => ingredientCutout(i.item) ?? []).map(cutoutSrc)];
      for (const src of srcs) expect(existsSync(`public${src}`), src).toBe(true);
    }
  });

  it("o ingrediente citado no título assume o centro", () => {
    expect(sceneOf(bySlug("tacos-feijao-preto")).items[0].name).toBe("abacate");
    expect(sceneOf(bySlug("panqueca-espinafre-ricota")).items[0].name).toBe("espinafre");
  });
});

describe("recorte do ingrediente", () => {
  it("casa nomes livres, plurais e apelidos", () => {
    expect(ingredientCutout("Peito de frango")).toBe("peito-de-frango");
    expect(ingredientCutout("Grão-de-bico cozido")).toBe("grao-de-bico");
    expect(ingredientCutout("Cenouras")).toBe("cenoura");
    expect(ingredientCutout("Ovo")).toBe("ovos");
    expect(ingredientCutout("Goma de tapioca")).toBeNull();
  });
});
