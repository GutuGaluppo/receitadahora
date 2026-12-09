import { NavLink } from "react-router-dom";
import { Badge } from "../../components/ui";

/* ───────── tipos da API ───────── */
export type JobStatus = "queued" | "processing" | "completed" | "failed" | "cancelled" | "disabled";
export type JobType = "recipe" | "recipe_image" | "ingredient_image" | "description" | "metadata";
export type FactoryState = "Idle" | "Generating" | "Validating" | "Needs review" | "Blocked" | "Completed" | "Failed";

export interface Job {
  id: string; code: string; type: JobType; status: JobStatus; batch_id: string | null; batch_number?: number | null; template_version: string | null;
  provider: string | null; model: string | null; target_type: string | null; target_id: string | null; input: Record<string, any>; output: Record<string, any> | null;
  has_raw_output: boolean; error_kind: "external" | "structural" | "blocked" | null; error_message: string | null; attempts: number; max_attempts: number; items_count: number;
  estimated_cost: number; actual_cost: number; currency: string; created_by: string | null; created_at: string; started_at: string | null; completed_at: string | null; duration_ms: number | null;
}
export interface Summary {
  generated: number; created: number; ready_for_review: number; awaiting_assets: number; approved: number; rejected: number; duplicates: number; needs_decision: number;
  invalid: number; discarded: number; ingredient_assets_reused: number; ingredient_assets_missing: number; recipe_images_pending: number;
}
export interface FactoryConfig {
  flags: { content_generation: boolean; image_generation: boolean; auto_batch_generation: boolean };
  guardrails: { daily_generation_limit: number; monthly_generation_budget: number };
  providers: { recipe: string; image: string };
  spend: { today: number; month: number; currency: string };
  messages: { content: string | null; image: string | null };
}

export const TYPE_LABEL: Record<JobType, string> = {
  recipe: "Recipe generation", recipe_image: "Recipe image", ingredient_image: "Ingredient image", description: "Description", metadata: "Instructions",
};

export const fmtDuration = (ms: number | null) => (ms == null ? "—" : ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`);
export const money = (n: number, cur = "USD") => `${cur === "USD" ? "$" : cur + " "}${n.toFixed(2)}`;

/* ───────── badges ───────── */
const JOB_TONE: Record<JobStatus, ["neutral" | "yellow" | "blue" | "green" | "red", string, string]> = {
  queued: ["neutral", "○", "Queued"], processing: ["blue", "◐", "Processing"], completed: ["green", "✓", "Completed"],
  failed: ["red", "✕", "Failed"], cancelled: ["neutral", "–", "Cancelled"], disabled: ["yellow", "!", "Disabled"],
};
export function JobStatusBadge({ status }: { status: JobStatus }) {
  const [tone, icon, label] = JOB_TONE[status];
  return <Badge tone={tone} icon={icon}>{label}</Badge>;
}

const STATE_TONE: Record<FactoryState, ["neutral" | "yellow" | "blue" | "green" | "red", string]> = {
  Idle: ["neutral", "○"], Generating: ["blue", "◐"], Validating: ["blue", "◑"], "Needs review": ["yellow", "!"], Blocked: ["red", "■"], Completed: ["green", "✓"], Failed: ["red", "✕"],
};
export function FactoryStateBadge({ state }: { state: FactoryState }) {
  const [tone, icon] = STATE_TONE[state];
  return <Badge tone={tone} icon={icon}>{state}</Badge>;
}

/* ───────── navegação da seção ───────── */
const TABS = [
  { to: "/factory/generate", label: "Generate" },
  { to: "/factory/queue", label: "Queue" },
  { to: "/factory/history", label: "History" },
  { to: "/factory/templates", label: "Templates" },
  { to: "/factory/settings", label: "Settings" },
];
export function FactoryTabs() {
  return (
    <nav aria-label="Factory" className="mb-8 max-w-full overflow-x-auto">
      <div className="inline-flex rounded-full bg-zinc-900/[0.05] p-1">
        {TABS.map((t) => (
          <NavLink key={t.to} to={t.to} className={({ isActive }) => `press flex h-8 items-center rounded-full px-4 text-[13px] font-medium ${isActive ? "bg-sheet text-zinc-900 shadow-[0_1px_2px_rgb(27_20_17/0.12)]" : "text-zinc-600 hover:text-zinc-900"}`}>
            {t.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

/** Fluxo da linha de produção (§45). `active` marca a etapa atual. */
export function Pipeline({ active }: { active: number }) {
  const steps = ["Input", "Generate", "Inspect", "Resolve", "Approve", "Publish"];
  return (
    <ol className="mb-8 grid grid-cols-6 gap-2" aria-label="Linha de produção">
      {steps.map((s, i) => {
        const done = i < active, now = i === active;
        return (
          <li key={s} aria-current={now ? "step" : undefined} className="min-w-0">
            <div className={`h-[3px] rounded-full ${done ? "bg-zinc-900" : now ? "bg-accent" : "bg-zinc-900/10"}`} />
            <p className={`mt-2.5 flex items-center gap-1.5 truncate text-[12px] ${now ? "font-semibold text-zinc-900" : done ? "text-zinc-700" : "text-zinc-400"}`}>
              <span className="tabular text-[11px] text-zinc-400">{String(i + 1).padStart(2, "0")}</span>{s}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

export function DisabledNotice({ message }: { message: string }) {
  return (
    <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
      <p className="font-medium">Disabled</p>
      <p className="mt-0.5">{message}</p>
    </div>
  );
}
