import { Link, useNavigate } from "react-router-dom";
import { api, useApi, type Batch, type Coverage, type IngredientItem } from "../api";
import { BatchProgress } from "../components/batch";
import { IconArrow, IconImage, IconPlus } from "../components/icons";
import { useToast } from "../components/toast";
import { FactoryStateBadge, type FactoryState, type Summary, type Job } from "./factory/shared";
import { Button, EmptyState, ErrorState, Loading, ProgressBar } from "../components/ui";

type Dash = {
  batch: Batch | null;
  recipes: { total: number; published: number; in_production: number };
  ingredients: Coverage;
  review: { recipes: number; images: number; ingredients_without_asset: number };
};

const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const pad = (n: number) => String(n).padStart(3, "0");
const dateline = () => {
  const s = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export function DashboardPage() {
  const { data, error, loading, reload } = useApi<Dash>("/dashboard");
  const nav = useNavigate();
  const toast = useToast();
  const fac = useApi<{ state: FactoryState; current: { job: Job; batch: { id: string; number: number } | null; summary: Summary } | null }>("/factory/overview");
  const lib = useApi<{ items: IngredientItem[] }>("/ingredients");

  async function newBatch() {
    try {
      const b = await api<{ id: string }>("/batches", { method: "POST" });
      nav(`/lotes/${b.id}`);
    } catch (e) {
      toast.error("Não foi possível criar o lote.", (e as Error).message);
    }
  }

  if (loading && !data) return <Loading />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!data) return null;
  const { batch, recipes, ingredients, review } = data;
  const decisions = review.recipes + review.images;

  const queue = [
    { to: "/revisao?tab=recipes", n: review.recipes, one: "receita aguardando revisão", many: "receitas aguardando revisão" },
    { to: "/revisao?tab=images", n: review.images, one: "imagem aguardando aprovação", many: "imagens aguardando aprovação" },
    { to: "/revisao?tab=ingredients", n: review.ingredients_without_asset, one: "ingrediente sem imagem", many: "ingredientes sem imagem" },
  ];

  return (
    <div className="space-y-12">
      {/* ── manchete ── */}
      <header className="border-b border-[var(--line)] pb-10">
        <p className="eyebrow rise" style={{ "--y": "0px" } as React.CSSProperties}>{dateline()} · Painel de produção</p>
        <h1 className="display rise mt-5 max-w-4xl text-[46px] text-zinc-900 md:text-[68px]" style={{ "--y": "14px" } as React.CSSProperties}>
          {decisions > 0 ? (
            <>{decisions === 1 ? "Uma decisão" : `${decisions} decisões`} <em className="font-[380] text-accent">esperando</em> por você.</>
          ) : (
            <>Tudo em dia. <em className="font-[380] text-accent">Hora de produzir.</em></>
          )}
        </h1>
        <div className="rise mt-5 flex flex-wrap items-end justify-between gap-6" style={{ "--d": "70ms", "--y": "8px" } as React.CSSProperties}>
          <p className="max-w-xl text-[16px] leading-relaxed text-zinc-600">
            {pl(recipes.total, "receita", "receitas")} no acervo, {recipes.published} no ar no app.
            {review.ingredients_without_asset > 0 && <> A biblioteca ainda tem {pl(review.ingredients_without_asset, "ingrediente", "ingredientes")} sem foto aprovada.</>}
          </p>
          <div className="flex flex-wrap gap-2">
            {decisions > 0 && <Link to={review.recipes ? "/revisao?tab=recipes" : "/revisao?tab=images"}><Button variant="primary">Abrir revisão <IconArrow size={15} /></Button></Link>}
            <Link to="/receitas/nova"><Button><IconPlus size={15} /> Nova receita</Button></Link>
          </div>
        </div>

        {/* números do acervo */}
        <dl className="rise mt-10 grid grid-cols-2 gap-y-6 md:grid-cols-4" style={{ "--d": "120ms", "--y": "6px" } as React.CSSProperties}>
          <Figure label="Receitas" value={recipes.total} note={`${recipes.published} publicadas`} to="/receitas" />
          <Figure label="Em produção" value={recipes.in_production} note="rascunho → aprovação" to="/receitas?status=review" />
          <Figure label="Ingredientes" value={ingredients.total} note={`${ingredients.with_image} com foto`} to="/ingredientes" />
          <div className="md:border-l md:border-[var(--line)] md:pl-6">
            <dt className="eyebrow">Cobertura</dt>
            <dd className="mt-3 flex items-baseline gap-1"><span className="figure text-[52px] text-zinc-900">{ingredients.percent}</span><span className="font-serif text-xl text-zinc-400">%</span></dd>
            <div className="mt-3 max-w-[180px]"><ProgressBar percent={ingredients.percent} label="Cobertura de ingredientes" tone="accent" /></div>
          </div>
        </dl>
      </header>

      <div className="rise grid gap-5 lg:grid-cols-12" style={{ "--d": "180ms", "--y": "0px" } as React.CSSProperties}>
        {/* ── lote atual ── */}
        <section className="sheet p-6 lg:col-span-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Lote atual</p>
              <h2 className="display mt-2 text-[34px]">{batch ? <>Lote <span className="tabular">#{pad(batch.number)}</span></> : "Nenhum lote"}</h2>
              {batch && <p className="mt-2 text-zinc-500">{pl(batch.progress.recipes_total, "receita", "receitas")} · {batch.progress.counts.approved} aprovadas · {batch.progress.counts.review} em revisão · {batch.progress.counts.pending} pendentes</p>}
            </div>
            {batch && <Link to={`/lotes/${batch.id}`}><Button size="sm">Abrir lote <IconArrow size={14} /></Button></Link>}
          </div>
          {batch ? <BatchProgress progress={batch.progress} /> : (
            <EmptyState title="Nenhum lote ainda." hint="Um lote agrupa as receitas de uma rodada de produção." action={<Button variant="primary" onClick={newBatch}>Criar lote #001</Button>} />
          )}
        </section>

        <div className="flex flex-col gap-5 lg:col-span-4">
          {/* ── fila de decisões ── */}
          <section className="sheet p-6">
            <p className="eyebrow">Na sua mesa</p>
            {queue.every((q) => !q.n) ? (
              <p className="mt-4 font-serif text-[19px] text-zinc-800">Nada aguardando você.</p>
            ) : (
              <ul className="-mx-2 mt-3">
                {queue.map((q) => (
                  <li key={q.to}>
                    <Link to={q.to} className={`press group flex items-center gap-4 rounded-xl px-2 py-2.5 hover:bg-zinc-900/[0.035] ${q.n ? "" : "opacity-45"}`}>
                      <span className={`figure w-10 text-[32px] ${q.n ? "text-zinc-900" : "text-zinc-400"}`}>{q.n}</span>
                      <span className="flex-1 leading-snug text-zinc-600">{(q.n === 1 ? q.one : q.many)}</span>
                      <IconArrow size={15} className="text-zinc-300 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-zinc-700" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* ── factory ── */}
          <section className="sheet relative overflow-hidden p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow">Factory</p>
              {fac.data && <FactoryStateBadge state={fac.data.state} />}
            </div>
            {fac.data?.current?.batch ? (
              <>
                <p className="mt-4 flex items-baseline gap-2"><span className="figure text-[52px]">{fac.data.current.summary.generated}</span><span className="text-zinc-500">geradas no lote <Link className="link font-medium text-zinc-900" to={`/lotes/${fac.data.current.batch.id}`}>#{pad(fac.data.current.batch.number)}</Link></span></p>
                <ul className="mt-4 space-y-1.5 text-[13px] text-zinc-600">
                  <li className="flex justify-between"><span>Em revisão</span><span className="tabular font-medium text-zinc-900">{fac.data.current.summary.ready_for_review}</span></li>
                  <li className="flex justify-between"><span>Duplicidades</span><span className="tabular font-medium text-zinc-900">{fac.data.current.summary.duplicates}</span></li>
                  <li className="flex justify-between"><span>Assets ausentes</span><span className="tabular font-medium text-zinc-900">{fac.data.current.summary.ingredient_assets_missing}</span></li>
                </ul>
                <Link to="/factory" className="mt-5 inline-block"><Button size="sm">Abrir Factory <IconArrow size={14} /></Button></Link>
              </>
            ) : (
              <>
                <p className="mt-4 font-serif text-[19px] text-zinc-800">Nenhuma geração ainda.</p>
                <p className="mt-1 text-zinc-500">Gere um lote de receitas a partir de um brief.</p>
                <Link to="/factory/generate" className="mt-4 inline-block"><Button variant="primary" size="sm">Generate</Button></Link>
              </>
            )}
          </section>
        </div>

        {/* ── biblioteca como folha de contato ── */}
        {lib.data && lib.data.items.length > 0 && <Library items={lib.data.items} coverage={ingredients} />}
      </div>
    </div>
  );
}

function Figure({ label, value, note, to }: { label: string; value: number; note: string; to: string }) {
  return (
    <div className="pr-6 [&:nth-child(n+2)]:md:border-l [&:nth-child(n+2)]:md:border-[var(--line)] [&:nth-child(n+2)]:md:pl-6">
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-3">
        <Link to={to} className="figure block text-[52px] text-zinc-900 transition-colors duration-150 hover:text-accent">{value}</Link>
        <span className="mt-2 block text-[13px] text-zinc-500">{note}</span>
      </dd>
    </div>
  );
}

/** Folha de contato: as fotos aprovadas primeiro, as lacunas depois. A cobertura vira imagem. */
function Library({ items, coverage }: { items: IngredientItem[]; coverage: Coverage }) {
  const rank = { approved: 0, review: 1, rejected: 2, missing: 3 } as const;
  const sorted = [...items].sort((a, b) => rank[a.state] - rank[b.state] || b.recipe_count - a.recipe_count);
  const shown = sorted.slice(0, 32);
  return (
    <section className="sheet p-6 lg:col-span-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Biblioteca de ingredientes</p>
          <h2 className="display mt-2 text-[30px]">{coverage.with_image} de {coverage.total} com foto</h2>
        </div>
        <div className="flex gap-2">
          {coverage.pending > 0 && <Link to="/ingredientes?state=pending"><Button size="sm">Ver {coverage.pending} sem foto aprovada <IconArrow size={14} /></Button></Link>}
          <Link to="/ingredientes"><Button size="sm" variant="ghost">Biblioteca</Button></Link>
        </div>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] gap-2">
        {shown.map((i) => (
          <li key={i.id}>
            <Link to={`/ingredientes/${i.id}`} title={`${i.name} · ${i.recipe_count} receitas`} className="press group relative block aspect-square overflow-hidden rounded-xl">
              {i.asset ? (
                <>
                  <img src={i.asset.url} alt={i.name} loading="lazy" className={`h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.04] ${i.state === "approved" ? "" : "opacity-70"}`} />
                  {i.state !== "approved" && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sky-700 ring-2 ring-white" aria-label="em revisão" />}
                </>
              ) : (
                <span className="flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed border-zinc-300 bg-zinc-50/60 p-1 text-zinc-400 transition-colors duration-150 group-hover:border-zinc-400 group-hover:text-zinc-600">
                  <IconImage size={16} />
                  <span className="line-clamp-1 max-w-full text-[10px] leading-tight">{i.name}</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      {items.length > shown.length && <p className="mt-3 text-xs text-zinc-500">e mais {items.length - shown.length} na biblioteca.</p>}
    </section>
  );
}
