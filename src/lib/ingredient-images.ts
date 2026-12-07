/**
 * Foto recortada (PNG com fundo transparente) de cada ingrediente em /public/ingredients.
 * Casa o nome livre da receita ("Peito de frango", "Leite de coco") com um arquivo;
 * sem correspondência devolve `null` e a linha segue com o marcador de texto.
 */

const FILES = new Set([
  "abacate", "abobora", "abobrinha", "alecrim", "alface", "alho-poro", "alho", "amido-milho",
  "arroz-2", "arroz-arborio", "arroz", "aveia", "azeite-2", "azeite", "batata-doce", "batata",
  "berinjela", "brocolis", "cacau-nibs", "cacau-po", "camarao", "canela", "carne-bovina",
  "carne-desfiada", "cebola-amarela", "cebola-roxa", "cebola", "cenoura", "coentro-2", "coentro",
  "cogumelo", "cominho", "couve", "creme-de-leite", "cuscuz", "ervas", "ervilha-torta", "ervilha",
  "espaguete", "espinafre", "extrato-tomate", "farinha-trigo", "feijao-carioca", "feijao-preto",
  "frango", "gengibre", "granola", "grao-de-bico", "iogurte-natural", "leite-coco", "leite",
  "limao-2", "limao", "linguica", "maca", "macarrao", "mandioca", "manjericao", "manteiga",
  "mel-pote-2", "mel-pote", "mel", "melado", "milho", "molho-shoyu", "molho-tomate", "morango",
  "mostarda", "mussarela", "nhoque", "oleo-gergelim", "oleo", "ovos", "pao-integral", "parmesao",
  "pasta-amendoim-pote", "pasta-amendoim", "peito-de-frango", "peixe-branco", "pepino",
  "pimenta-calabresa-pote-2", "pimenta-calabresa-pote-3", "pimenta-calabresa-pote",
  "pimenta-calabresa", "pimentao-verde", "pimentao-vermelho", "queijo-branco", "queijo-minas",
  "queijo-ralado", "queijo", "quinoa", "repolho-roxo", "repolho", "requeijao", "ricota-barra",
  "ricota", "salmao", "salsinha", "salvia", "tagliatelle", "tahine-pote-2", "tahine-pote", "tahine",
  "tilapia", "tomate", "tortilhas-2", "tortilhas",
]);

/** Nomes que não casam com o arquivo pelo prefixo. */
const ALIAS: Record<string, string> = {
  ovo: "ovos",
  "leite-de-coco": "leite-coco",
  "limao-siciliano": "limao-2",
  "tortilha-de-trigo": "tortilhas",
  "tortilhas-de-milho": "tortilhas-2",
};

const STOP = new Set(["de", "do", "da", "em", "com", "a", "e", "ou", "ralado", "cozido", "cozida", "picado", "picada"]);

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, "-");
}

/** "Peito de frango" → /ingredients/ingredient-peito-de-frango.png (ou o prefixo que existir). */
export function ingredientImage(item: string): string | null {
  const slug = slugify(item);
  if (!slug) return null;
  const aliased = ALIAS[slug];
  if (aliased && FILES.has(aliased)) return `/ingredients/ingredient-${aliased}.png`;
  if (FILES.has(slug)) return `/ingredients/ingredient-${slug}.png`;

  // tenta prefixos das palavras, do mais específico ao mais geral: "Grão-de-bico cozido" → grão-de-bico,
  // "Limão siciliano" → limão. Primeiro com todas as palavras, depois sem as de ligação.
  const words = slug.split("-").filter(Boolean);
  const content = words.filter((w) => !STOP.has(w));
  for (const list of [words, content]) {
    for (let n = list.length; n > 0; n--) {
      const candidate = list.slice(0, n).join("-");
      const hit = ALIAS[candidate] ?? candidate;
      if (FILES.has(hit)) return `/ingredients/ingredient-${hit}.png`;
    }
  }
  return null;
}
