import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ApiError, api, fmtDay, useApi, type Coverage, type IngredientItem } from "../api";
import { AssetPreview } from "../components/assets";
import { DataTable, type Column } from "../components/table";
import { useToast } from "../components/toast";
import { IconGrid, IconImage, IconList, IconPlus } from "../components/icons";
import { AssetStatus, Button, ConfirmDialog, EmptyState, ErrorState, Field, FilterBar, Loading, PageHeader, ProgressBar, SearchInput, Segmented, inputCls } from "../components/ui";

const TABS = [
  ["", "Todos"], ["pending", "Sem imagem aprovada"], ["missing", "Sem imagem"], ["review", "Em revisão"], ["approved", "Aprovados"], ["rejected", "Rejeitados"],
] as const;

export function IngredientsPage() {
  const [sp, setSp] = useSearchParams();
  const state = sp.get("state") ?? "";
  const [search, setSearch] = useState("");
  const qs = new URLSearchParams({ ...(state ? { state } : {}), ...(search ? { search } : {}) }).toString();
  const { data, error, loading, reload } = useApi<{ items: IngredientItem[]; coverage: Coverage }>(`/ingredients${qs ? `?${qs}` : ""}`);
  const nav = useNavigate();
  const [creating, setCreating] = useState(false);
  const [view, setView] = useState<"grid" | "list">(() => (localStorage.getItem("studio:ingredients-view") === "list" ? "list" : "grid"));
  const changeView = (v: "grid" | "list") => { setView(v); localStorage.setItem("studio:ingredients-view", v); };
  const c = data?.coverage;
  const counts: Record<string, number | undefined> = c ? { "": c.total, pending: c.pending, missing: c.missing, review: c.review, approved: c.with_image, rejected: c.rejected } : {};

  const columns: Column<IngredientItem>[] = [
    { key: "name", header: "Ingrediente", render: (i) => <span className="flex items-center gap-3.5"><AssetPreview url={i.asset?.url} alt={i.name} size="sm" /><span className="font-medium text-zinc-900">{i.name}</span></span> },
    { key: "recipes", header: "Receitas", className: "tabular", render: (i) => i.recipe_count },
        { key: "status", header: "Status", render: (i) => <AssetStatus state={i.state} /> },
    { key: "updated", header: "Atualizado", className: "tabular text-zinc-500", render: (i) => fmtDay(i.updated_at) },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Biblioteca global"
        title="Ingredientes"
        subtitle="Cada ingrediente existe uma vez e é reutilizado por todas as receitas."
        actions={<Button variant="primary" onClick={() => setCreating(true)}><IconPlus size={15} /> Novo ingrediente</Button>}
      />

      {c && <CoverageHeader c={c} />}

      <FilterBar>
        <SearchInput value={search} onChange={setSearch} placeholder="Buscar ingrediente ou alias…" />
        <Segmented
          label="Filtrar por estado"
          value={state as (typeof TABS)[number][0]}
          onChange={(k) => (k ? setSp({ state: k }) : setSp({}))}
          items={TABS.map(([k, label]) => ({ key: k, label, count: state === k || !search ? counts[k] : undefined }))}
        />
        <div className="ml-auto flex rounded-full bg-zinc-900/[0.05] p-1" role="group" aria-label="Visualização">
          {([["grid", "Grade", IconGrid], ["list", "Lista", IconList]] as const).map(([k, label, Icon]) => (
            <button key={k} aria-pressed={view === k} aria-label={label} title={label} onClick={() => changeView(k)} className={`press flex h-8 w-8 items-center justify-center rounded-full ${view === k ? "bg-sheet text-zinc-900 shadow-[0_1px_2px_rgb(27_20_17/0.12)]" : "text-zinc-500 hover:text-zinc-800"}`}>
              <Icon />
            </button>
          ))}
        </div>
      </FilterBar>

      {error ? <ErrorState message={error.message} onRetry={reload} /> : loading && !data ? <Loading /> : (
        view === "grid" && (data?.items.length ?? 0) > 0 ? (
          <ContactSheet items={data!.items} onOpen={(i) => nav(`/ingredientes/${i.id}`)} />
        ) : (
          <DataTable
            columns={columns}
            rows={data?.items ?? []}
            rowKey={(i) => i.id}
            onRowClick={(i) => nav(`/ingredientes/${i.id}`)}
            empty={
              state === "pending" || state === "missing"
                ? <EmptyState title="Nenhum ingrediente sem imagem." hint="A biblioteca está 100% coberta." />
                : <EmptyState title="Nenhum ingrediente encontrado." hint={search ? "Tente outro termo ou verifique os aliases." : "Crie o primeiro ingrediente ou importe receitas em um lote."} />
            }
          />
        )
      )}

      <NewIngredientDialog open={creating} onClose={() => setCreating(false)} onCreated={(id) => { setCreating(false); nav(`/ingredientes/${id}`); }} />
    </>
  );
}

function CoverageHeader({ c }: { c: Coverage }) {
  const stats: [string, number][] = [["com foto aprovada", c.with_image], ["em revisão", c.review], ["sem imagem", c.missing], ["rejeitados", c.rejected]];
  return (
    <section className="sheet mb-6 flex flex-wrap items-center gap-x-10 gap-y-5 p-6">
      <div className="flex items-baseline gap-1">
        <span className="figure text-[56px] text-zinc-900">{c.percent}</span>
        <span className="font-serif text-2xl text-zinc-400">%</span>
        <span className="ml-2 max-w-[9rem] text-[13px] leading-tight text-zinc-500">de cobertura em {c.total} ingredientes</span>
      </div>
      <div className="min-w-[220px] flex-1"><ProgressBar percent={c.percent} label="Cobertura da biblioteca" tone="accent" /></div>
      <dl className="flex flex-wrap gap-x-8 gap-y-2">
        {stats.map(([k, v]) => (
          <div key={k}>
            <dd className="figure text-[26px] text-zinc-900">{v}</dd>
            <dt className="mt-1 text-xs text-zinc-500">{k}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Folha de contato: a biblioteca vista como fotografia. Lacunas ficam visíveis. */
function ContactSheet({ items, onOpen }: { items: IngredientItem[]; onOpen: (i: IngredientItem) => void }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(168px,1fr))] gap-3">
      {items.map((i) => (
        <li key={i.id}>
          <button onClick={() => onOpen(i)} className="press group block w-full rounded-2xl border border-[var(--line)] bg-sheet p-2 text-left shadow-[var(--shadow-sheet)] hover:border-[var(--line-strong)]">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100">
              {i.asset ? (
                <img src={i.asset.url} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.035]" />
              ) : (
                <span className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 text-zinc-300 transition-colors duration-150 group-hover:border-zinc-400 group-hover:text-zinc-400"><IconImage size={24} /><span className="text-[11px] font-medium text-zinc-400">Sem imagem</span></span>
              )}
              {(i.state === "review" || i.state === "rejected") && <span className="absolute left-2 top-2"><AssetStatus state={i.state} /></span>}
            </div>
            <div className="flex items-baseline justify-between gap-2 px-1.5 pb-1 pt-2.5">
              <span className="truncate font-medium text-zinc-900">{i.name}</span>
              <span className="tabular shrink-0 text-xs text-zinc-500">{i.recipe_count} {i.recipe_count === 1 ? "receita" : "receitas"}</span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}

function NewIngredientDialog({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: (id: string) => void }) {
  const [name, setName] = useState("");
  const [aliases, setAliases] = useState("");
  const [possible, setPossible] = useState<{ id: string; name: string }[] | null>(null);
  const toast = useToast();

  async function create(force = false) {
    try {
      const r = await api<{ id: string }>("/ingredients", { method: "POST", body: { name, aliases: aliases.split(",").map((a) => a.trim()).filter(Boolean), force } });
      toast.ok("Ingrediente criado");
      setName(""); setAliases(""); setPossible(null);
      onCreated(r.id);
    } catch (e) {
      const err = e as ApiError;
      if (err.body.error === "possible_match") setPossible(err.body.candidates);
      else if (err.body.error === "exists") toast.error(err.message, "Use o ingrediente existente em vez de criar outro.");
      else toast.error("Não foi possível criar o ingrediente.", err.message);
    }
  }

  if (possible) {
    return (
      <ConfirmDialog
        open={open} title="Possível correspondência encontrada" confirmLabel="Criar ingrediente" onCancel={() => setPossible(null)} onConfirm={() => create(true)}
        extra={possible[0] && <Button onClick={() => { onCreated(possible[0].id); setPossible(null); }}>Usar existente</Button>}
      >
        <p><strong>{name}</strong> parece com:</p>
        <ul className="mt-1 list-inside list-disc">{possible.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
      </ConfirmDialog>
    );
  }
  return (
    <ConfirmDialog open={open} title="Novo ingrediente" confirmLabel="Criar" onCancel={onClose} onConfirm={() => name.trim() && create()}>
      <div className="space-y-3">
        <Field label="Nome"><input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoFocus placeholder="Ex.: Tomate" /></Field>
        <Field label="Aliases" hint="Separe por vírgula. Ex.: tomate cereja, tomates"><input className={inputCls} value={aliases} onChange={(e) => setAliases(e.target.value)} /></Field>
      </div>
    </ConfirmDialog>
  );
}
