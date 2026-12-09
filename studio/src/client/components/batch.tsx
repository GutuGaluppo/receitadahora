import type { Progress } from "../api";
import { ProgressBar } from "./ui";

type ItemState = "approved" | "review" | "pending";
const itemState = (i: Progress["items"][number]): ItemState =>
  i.approved ? "approved" : i.recipe_ok && i.hero !== "missing" && !i.ingredients_missing ? "review" : "pending";

const CELL: Record<ItemState, string> = {
  approved: "bg-zinc-900",
  review: "bg-sky-700/80",
  pending: "bg-[repeating-linear-gradient(135deg,rgb(27_20_17/0.14)_0_2px,transparent_2px_5px)] ring-1 ring-inset ring-zinc-900/10",
};
const LEGEND: [ItemState, string][] = [["approved", "Aprovada"], ["review", "Pronta p/ revisão"], ["pending", "Pendente"]];

/** Mapa do lote: uma célula por receita, na ordem do lote. */
export function BatchMap({ items, compact = false }: { items: Progress["items"]; compact?: boolean }) {
  if (!items.length) return null;
  return (
    <div>
      <ol aria-label="Receitas do lote" className="flex flex-wrap gap-1">
        {items.map((i) => {
          const st = itemState(i);
          return <li key={i.id} title={`${String(i.position).padStart(2, "0")} · ${i.name}`} className={`${compact ? "h-5 w-3" : "h-7 w-4"} rounded-[4px] ${CELL[st]}`}><span className="sr-only">{i.name}: {LEGEND.find(([k]) => k === st)?.[1]}</span></li>;
        })}
      </ol>
      {!compact && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
          {LEGEND.map(([k, label]) => <li key={k} className="flex items-center gap-1.5"><span aria-hidden className={`h-2.5 w-2.5 rounded-[3px] ${CELL[k]}`} />{label}</li>)}
        </ul>
      )}
    </div>
  );
}

/** Bloco de progresso do lote (docs §19). */
export function BatchProgress({ progress }: { progress: Progress }) {
  const p = progress;
  const rows: [string, string, string?][] = [
    ["Receitas", String(p.recipes_total)],
    ["Imagens principais", String(p.heroes), `/${p.recipes_total}`],
    ["Ingredientes novos", String(p.new_ingredients)],
    ["Assets gerados", String(p.new_ingredients_with_asset), `/${p.new_ingredients}`],
    ["Aprovadas", String(p.approved), `/${p.recipes_total}`],
  ];
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <p className="flex items-baseline gap-2">
          <span className="figure text-[56px] text-zinc-900">{p.percent}</span>
          <span className="font-serif text-2xl text-zinc-400">%</span>
          <span className="ml-1 text-zinc-500">concluído</span>
        </p>
        <div className="min-w-0 flex-1 sm:max-w-[60%]"><BatchMap items={p.items} /></div>
      </div>
      <div className="mt-4"><ProgressBar percent={p.percent} label="Progresso do lote" /></div>
      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-[var(--line)] sm:grid-cols-5">
        {rows.map(([k, v, of]) => (
          <div key={k} className="bg-sheet px-3 py-3">
            <dt className="text-[11px] font-medium text-zinc-500">{k}</dt>
            <dd className="mt-1 flex items-baseline"><span className="figure text-[24px] text-zinc-900">{v}</span>{of && <span className="tabular ml-0.5 text-xs text-zinc-400">{of}</span>}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
