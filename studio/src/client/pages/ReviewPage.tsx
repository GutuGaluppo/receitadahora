import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api, useApi, type RecipeStatus } from "../api";
import { AssetPreview, UploadButton } from "../components/assets";
import { useToast } from "../components/toast";
import { IconCheck, IconX } from "../components/icons";
import { Badge, Button, ConfirmDialog, EmptyState, ErrorState, Field, Loading, PageHeader, Segmented, StatusBadge, inputCls } from "../components/ui";

type Item =
  | { kind: "recipe"; id: string; name: string; status: RecipeStatus; preview_url: string | null; issue: string }
  | { kind: "recipe_image" | "ingredient_image"; id: string; owner_id: string; name: string; version: number; preview_url: string; issue: string }
  | { kind: "ingredient"; id: string; name: string; recipe_count: number; issue: string };
type Review = { recipes: Item[]; images: Item[]; ingredients: Item[]; counts: { recipes: number; images: number; ingredients: number } };

const TABS = [["recipes", "Receitas"], ["images", "Imagens"], ["ingredients", "Ingredientes"]] as const;
const EMPTY: Record<string, [string, string]> = {
  recipes: ["Nenhuma receita aguardando revisão.", "Quando uma receita ficar completa, ela aparece aqui."],
  images: ["Nenhuma imagem aguardando aprovação.", "Imagens enviadas entram aqui para aprovação."],
  ingredients: ["Nenhum ingrediente sem imagem.", "A biblioteca está 100% coberta."],
};

export function ReviewPage() {
  const [sp, setSp] = useSearchParams();
  const tab = (sp.get("tab") as "recipes" | "images" | "ingredients") ?? "recipes";
  const { data, error, loading, reload } = useApi<Review>("/review");
  const toast = useToast();
  const [reject, setReject] = useState<Item | null>(null);
  const [reason, setReason] = useState("");
  // itens decididos saem da lista antes do recarregamento: os vizinhos sobem no mesmo gesto
  const [leaving, setLeaving] = useState<Set<string>>(new Set());
  const keyOf = (i: Item) => `${i.kind}-${i.id}`;

  async function post(path: string, ok: string, body: unknown = {}, item?: Item) {
    try {
      await api(path, { method: "POST", body });
      toast.ok(ok);
      if (item) {
        const k = keyOf(item);
        setLeaving((s) => new Set(s).add(k));
        setTimeout(() => { reload(); setLeaving((s) => { const n = new Set(s); n.delete(k); return n; }); }, 300);
      } else reload();
    }
    catch (e) { toast.error("A ação não foi concluída.", (e as Error).message); }
  }

  const approve = (i: Item) =>
    i.kind === "recipe" ? post(`/recipes/${i.id}/approve`, "Receita aprovada", {}, i)
    : i.kind === "recipe_image" ? post(`/recipes/${i.owner_id}/hero/approve`, "Imagem aprovada", {}, i)
    : i.kind === "ingredient_image" ? post(`/ingredients/${i.owner_id}/asset/approve`, "Imagem aprovada", {}, i) : undefined;

  const doReject = () => {
    const i = reject!; setReject(null);
    const body = { reason };
    setReason("");
    if (i.kind === "recipe") post(`/recipes/${i.id}/reject`, "Receita rejeitada", body, i);
    else if (i.kind === "recipe_image") post(`/recipes/${i.owner_id}/hero/reject`, "Imagem rejeitada", body, i);
    else if (i.kind === "ingredient_image") post(`/ingredients/${i.owner_id}/asset/reject`, "Imagem rejeitada", body, i);
  };

  const editLink = (i: Item) => (i.kind === "recipe" ? `/receitas/${i.id}` : i.kind === "recipe_image" ? `/receitas/${i.owner_id}` : i.kind === "ingredient_image" ? `/ingredientes/${i.owner_id}` : `/ingredientes/${i.id}`);

  return (
    <>
      <PageHeader
        eyebrow={data ? `${data.counts.recipes + data.counts.images} ${data.counts.recipes + data.counts.images === 1 ? "decisão pendente" : "decisões pendentes"}` : "Mesa de revisão"}
        title="Revisão"
        subtitle="Tudo o que está esperando uma decisão sua. Nada vai ao ar sem passar por aqui."
      />
      <div className="mb-6">
        <Segmented label="Categorias" value={tab} onChange={(k) => setSp({ tab: k })} items={TABS.map(([k, label]) => ({ key: k, label, count: data?.counts[k] }))} />
      </div>

      {error ? <ErrorState message={error.message} onRetry={reload} /> : loading && !data ? <Loading /> : (
        (data?.[tab] ?? []).length === 0 ? (
          <div className="sheet"><EmptyState title={EMPTY[tab][0]} hint={EMPTY[tab][1]} /></div>
        ) : (
          <ul className="flex flex-col">
            {(data?.[tab] ?? []).map((i) => (
              <li key={keyOf(i)} className="leave-row" data-leaving={leaving.has(keyOf(i)) ? "true" : undefined}>
                <div>
                  <div className="sheet mb-3 flex flex-wrap items-center gap-5 p-3 pr-5">
                    <AssetPreview url={"preview_url" in i ? i.preview_url : null} alt={i.name} size="md" />
                    <div className="min-w-48 flex-1">
                      <p className="font-serif text-[20px] leading-tight tracking-[-0.015em] text-zinc-900">{i.name}</p>
                      <p className="mt-1 text-zinc-500">{i.issue}</p>
                      <div className="mt-2">
                        {i.kind === "recipe" ? <StatusBadge status={i.status} /> : i.kind === "ingredient" ? <Badge tone="yellow" icon="!">Usado em {i.recipe_count} {i.recipe_count === 1 ? "receita" : "receitas"}</Badge> : <Badge tone="blue" icon="◐">Em revisão · v{i.version}</Badge>}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link to={editLink(i)}><Button variant="ghost">Editar</Button></Link>
                      {i.kind === "ingredient" ? (
                        <UploadButton path={`/ingredients/${i.id}/asset`} label="Enviar imagem" variant="primary" onDone={reload} />
                      ) : (
                        <>
                          <Button variant="danger" onClick={() => setReject(i)}><IconX size={14} /> Rejeitar</Button>
                          <Button variant="primary" onClick={() => approve(i)}><IconCheck size={14} /> Aprovar</Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )
      )}

      <ConfirmDialog open={!!reject} title={`Rejeitar “${reject?.name ?? ""}”`} confirmLabel="Rejeitar" tone="danger" onCancel={() => setReject(null)} onConfirm={doReject}>
        <Field label="Motivo (opcional)"><input className={inputCls} value={reason} onChange={(e) => setReason(e.target.value)} autoFocus /></Field>
      </ConfirmDialog>
    </>
  );
}
