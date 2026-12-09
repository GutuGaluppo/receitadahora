/**
 * Recorte (WebP transparente, /public/cutouts) de cada ingrediente. Gerado por scripts/optimize-cutouts.mjs.
 * Casa o nome livre da receita ("Peito de frango", "Leite de coco") com um arquivo;
 * sem correspondência devolve `null` e a linha segue só com texto.
 */

const FILES = new Set([
  "abacate", "abobora", "abobrinha", "acucar", "agua", "alecrim", "alface", "alho", "alho-poro", "amido-milho",
  "arroz", "arroz-2", "arroz-arborio", "aveia", "azeite", "azeite-2", "banana", "batata", "batata-doce",
  "berinjela", "brocolis", "cacau-nibs", "cacau-po", "caldo-legumes", "camarao", "canela", "carne-bovina",
  "carne-cubos", "carne-desfiada", "carne-desfiada-2", "cebola", "cebola-amarela", "cebola-roxa", "cenoura",
  "coentro", "coentro-2", "cogumelo", "cogumelos-mistos", "cogumelos-variados", "cominho", "couve",
  "creme-de-leite", "curcuma", "cuscuz", "ervas", "ervilha", "ervilha-torta", "espaguete", "espinafre",
  "extrato-tomate", "farinha-trigo", "feijao-carioca", "feijao-molho", "feijao-preto", "frango", "fuba",
  "gengibre", "gotas-chocolate", "granola", "grao-de-bico", "iogurte-natural", "leite", "leite-2", "leite-coco",
  "leite-soja", "limao", "limao-2", "linguica", "maca", "macarrao", "mandioca", "manga", "manjericao", "manteiga",
  "mel", "mel-3", "mel-pote", "mel-pote-2", "melado", "milho", "molho-shoyu", "molho-tomate", "morango",
  "mostarda", "mussarela", "nhoque", "oleo", "oleo-gergelim", "ovos", "pao-integral", "parmesao", "pasta-amendoim",
  "pasta-amendoim-pote", "peito-de-frango", "peixe-branco", "peixe-posta", "pepino", "pimenta-calabresa",
  "pimenta-calabresa-pote", "pimenta-calabresa-pote-2", "pimenta-calabresa-pote-3", "pimenta-do-reino",
  "pimentao-verde", "pimentao-vermelho", "queijo", "queijo-branco", "queijo-minas", "queijo-ralado", "quinoa",
  "repolho", "repolho-roxo", "requeijao", "ricota", "ricota-barra", "sal-grosso", "salmao", "salsinha", "salvia",
  "tagliatelle", "tahine", "tahine-pote", "tahine-pote-2", "tilapia", "tomate", "tortilhas", "tortilhas-2",
]);

/** Nomes que não casam com o arquivo pelo prefixo. */
const ALIAS: Record<string, string> = {
  acem: "carne-cubos",
  "bebida-vegetal": "leite-soja",
  "carne-seca": "carne-desfiada-2",
  cogumelos: "cogumelos-mistos",
  curry: "curcuma",
  feijao: "feijao-molho",
  "file-de-tilapia": "tilapia",
  "flocao-de-milho": "fuba",
  "folhas-de-salvia": "salvia",
  "leite-de-coco": "leite-coco",
  "limao-siciliano": "limao-2",
  massa: "tagliatelle",
  mucarela: "mussarela",
  "nibs-de-cacau": "cacau-nibs",
  ovo: "ovos",
  pimentao: "pimentao-vermelho",
  "posta-de-peixe": "peixe-posta",
  sal: "sal-grosso",
  shoyu: "molho-shoyu",
  "tortilha-de-trigo": "tortilhas",
  "tortilhas-de-milho": "tortilhas-2",
};

const STOP = new Set(["de", "do", "da", "em", "com", "a", "e", "ou", "ralado", "cozido", "cozida", "picado", "picada"]);

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, "-");
}

function lookup(candidate: string): string | null {
  for (const c of [candidate, candidate.replace(/s$/, "")]) {
    const hit = ALIAS[c] ?? c;
    if (FILES.has(hit)) return hit;
  }
  return null;
}

/** "Peito de frango" → "peito-de-frango" (ou o prefixo que existir). */
export function ingredientCutout(item: string): string | null {
  const words = slugify(item).split("-").filter(Boolean);
  // do mais específico ao mais geral: "Grão-de-bico cozido" → grão-de-bico, "Limão siciliano" → limão.
  // Primeiro com todas as palavras, depois sem as de ligação.
  for (const list of [words, words.filter((w) => !STOP.has(w))]) {
    for (let n = list.length; n > 0; n--) {
      const hit = lookup(list.slice(0, n).join("-"));
      if (hit) return hit;
    }
  }
  return null;
}

export const cutoutSrc = (name: string) => `/cutouts/${name}.webp`;
