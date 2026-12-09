import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ASSET_STATE_LABEL, RECIPE_STATUS_LABEL, type AssetState, type RecipeStatus } from "../api";
import { IconAlert, IconSearch, StatusGlyph } from "./icons";

/* ───────── botões ───────── */
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger" | "ghost"; size?: "sm" | "md" };
export function Button({ variant = "secondary", size = "md", className = "", ...p }: BtnProps) {
  const v = {
    primary: "bg-zinc-900 text-[#fffdf9] border-zinc-900 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_1px_2px_rgb(27_20_17/0.2)] hover:bg-zinc-800",
    secondary: "bg-sheet text-zinc-800 border-[var(--line-strong)] shadow-[0_1px_1px_rgb(27_20_17/0.04)] hover:bg-zinc-50 hover:border-zinc-300",
    danger: "bg-sheet text-red-700 border-red-200 hover:bg-red-50 hover:border-red-300",
    ghost: "border-transparent text-zinc-600 hover:bg-zinc-900/[0.05] hover:text-zinc-900",
  }[variant];
  const s = size === "sm" ? "h-8 px-3 text-[13px]" : "h-9 px-4 text-sm";
  return <button {...p} className={`press inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full border font-medium disabled:cursor-not-allowed disabled:opacity-45 ${s} ${v} ${className}`} />;
}

/* ───────── badges: cor + forma + texto (nunca só cor) ───────── */
const TONES = {
  neutral: "bg-zinc-100 text-zinc-600",
  yellow: "bg-amber-50 text-amber-800",
  blue: "bg-sky-50 text-sky-800",
  green: "bg-emerald-50 text-emerald-800",
  red: "bg-red-50 text-red-800",
} as const;

export function Badge({ tone, icon, children }: { tone: keyof typeof TONES; icon: string; children: ReactNode }) {
  return (
    <span className={`inline-flex h-[22px] items-center gap-1.5 whitespace-nowrap rounded-full pl-1.5 pr-2.5 text-[12px] font-medium ${TONES[tone]}`}>
      <StatusGlyph icon={icon} />
      {children}
    </span>
  );
}

const RECIPE_TONE: Record<RecipeStatus, [keyof typeof TONES, string]> = {
  draft: ["neutral", "○"], image_pending: ["yellow", "◔"], review: ["blue", "◐"], approved: ["green", "✓"], published: ["green", "●"], rejected: ["red", "✕"],
};
export function StatusBadge({ status }: { status: RecipeStatus }) {
  const [tone, icon] = RECIPE_TONE[status];
  return <Badge tone={tone} icon={icon}>{RECIPE_STATUS_LABEL[status]}</Badge>;
}

const ASSET_TONE: Record<AssetState, [keyof typeof TONES, string]> = { missing: ["yellow", "!"], review: ["blue", "◐"], approved: ["green", "✓"], rejected: ["red", "✕"] };
export function AssetStatus({ state }: { state: AssetState }) {
  const [tone, icon] = ASSET_TONE[state];
  return <Badge tone={tone} icon={icon}>{ASSET_STATE_LABEL[state]}</Badge>;
}

/* ───────── estrutura ───────── */
export function PageHeader({ title, subtitle, actions, eyebrow }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; eyebrow?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-[var(--line)] pb-7">
      <div className="min-w-0 max-w-3xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="display text-[40px] text-zinc-900 md:text-[52px]">{title}</h1>
        {subtitle && <div className="mt-3 text-[15px] leading-relaxed text-zinc-600">{subtitle}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Card({ title, actions, children, className = "" }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`sheet ${className}`}>
      {(title || actions) && (
        <div className="flex min-h-[52px] items-center justify-between gap-3 px-5 pt-4">
          <h2 className="font-serif text-[19px] font-[450] tracking-[-0.015em] text-zinc-900">{title}</h2>
          {actions}
        </div>
      )}
      <div className="px-5 pb-5 pt-3">{children}</div>
    </section>
  );
}

export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <span aria-hidden className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-zinc-300 text-zinc-400">
        <svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="2" fill="currentColor" /></svg>
      </span>
      <p className="font-serif text-[19px] tracking-[-0.01em] text-zinc-800">{title}</p>
      {hint && <p className="mt-1 max-w-sm text-zinc-500">{hint}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
      <IconAlert className="mt-0.5 shrink-0 text-red-600" />
      <div>
        <p className="font-medium">Não foi possível carregar.</p>
        <p className="mt-0.5 text-red-800">{message}</p>
        {onRetry && <Button className="mt-4" size="sm" onClick={onRetry}>Tentar novamente</Button>}
      </div>
    </div>
  );
}

/** Carregamento silencioso: a forma do conteúdo, sem spinner nem shimmer. */
export const Loading = () => (
  <div role="status" aria-label="Carregando" className="space-y-3 py-2">
    <div className="skeleton h-5 w-1/3" />
    <div className="skeleton h-24 w-full" style={{ animationDelay: "80ms" }} />
    <div className="skeleton h-24 w-full" style={{ animationDelay: "160ms" }} />
    <span className="sr-only">Carregando…</span>
  </div>
);

export function ProgressBar({ percent, label, tone = "ink" }: { percent: number; label?: string; tone?: "ink" | "accent" }) {
  const p = Math.max(0, Math.min(100, percent));
  return (
    <div role="progressbar" aria-valuenow={p} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? "Progresso"} className="flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-900/[0.07]">
        <div className={`bar-fill h-full w-full rounded-full ${tone === "accent" ? "bg-accent" : "bg-zinc-900"}`} style={{ transform: `scaleX(${p / 100})` }} />
      </div>
      <span className="tabular w-9 text-right text-xs font-medium text-zinc-600">{p}%</span>
    </div>
  );
}

/* ───────── formulário ───────── */
export const inputCls =
  "h-9 w-full rounded-[10px] border border-[var(--line-strong)] bg-sheet px-3 text-sm text-zinc-900 shadow-[inset_0_1px_1px_rgb(27_20_17/0.03)] placeholder:text-zinc-400 transition-[border-color,box-shadow] duration-150 hover:border-zinc-300 focus:border-zinc-900 focus:outline-none focus:ring-4 focus:ring-zinc-900/[0.06]";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-medium text-zinc-600">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs leading-snug text-zinc-400">{hint}</span>}
    </label>
  );
}

export function SearchInput({ value, onChange, placeholder = "Buscar…" }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative w-full sm:w-72">
      <IconSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className={`${inputCls} rounded-full pl-9`} />
    </div>
  );
}

export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-2">{children}</div>;
}

export function Select({ value, onChange, label, children }: { value: string; onChange: (v: string) => void; label: string; children: ReactNode }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className={`${inputCls.replace("w-full", "w-auto")} rounded-full ${value ? "border-zinc-900/40 font-medium" : ""}`}>
      {children}
    </select>
  );
}

/**
 * Segmented control. A versão ativa é uma cópia recortada por clip-path:
 * a troca de cor acontece no mesmo quadro que o deslocamento, sem duas cores se cruzando.
 */
export function Segmented<K extends string>({ items, value, onChange, label }: { items: { key: K; label: ReactNode; count?: number }[]; value: K; onChange: (k: K) => void; label: string }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [clip, setClip] = useState("inset(0 100% 0 0 round 999px)");
  const [ready, setReady] = useState(false);
  const sig = items.map((i) => `${i.key}:${i.count ?? ""}`).join("|");

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const btn = list.querySelector<HTMLElement>(`[data-key="${CSS.escape(value)}"]`);
      if (!btn) return;
      const right = list.offsetWidth - btn.offsetLeft - btn.offsetWidth;
      setClip(`inset(0 ${right}px 0 ${btn.offsetLeft}px round 999px)`);
    };
    measure();
    const raf = requestAnimationFrame(() => setReady(true));
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [value, sig]);

  const cell = "flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium";
  const count = (n: number | undefined, active: boolean) => n == null ? null : <span className={`tabular text-[11px] ${active ? "text-white/60" : "text-zinc-400"}`}>{n}</span>;

  return (
    <div className="max-w-full overflow-x-auto">
      <div className="inline-flex rounded-full bg-zinc-900/[0.05] p-1">
        <div ref={listRef} role="tablist" aria-label={label} className="relative flex">
          {items.map((it) => (
            <button key={it.key} data-key={it.key} role="tab" aria-selected={value === it.key} onClick={() => onChange(it.key)} className={`${cell} text-zinc-600 transition-colors duration-150 hover:text-zinc-900`}>
              {it.label}{count(it.count, false)}
            </button>
          ))}
          <div aria-hidden className={`pointer-events-none absolute inset-0 flex rounded-full bg-zinc-900 shadow-[0_1px_2px_rgb(27_20_17/0.25)] ${ready ? "seg-clip" : ""}`} style={{ clipPath: clip }}>
            {items.map((it) => <span key={it.key} className={`${cell} text-[#fffdf9]`}>{it.label}{count(it.count, true)}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── diálogo ───────── */
export function ConfirmDialog({
  open, title, children, confirmLabel = "Confirmar", cancelLabel = "Cancelar", tone = "primary", onConfirm, onCancel, extra,
}: {
  open: boolean; title: string; children?: ReactNode; confirmLabel?: string; cancelLabel?: string; tone?: "primary" | "danger";
  onConfirm: () => void; onCancel: () => void; extra?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref} onClose={onCancel} onCancel={onCancel}
      className="modal m-auto w-[30rem] max-w-[calc(100vw-2rem)] rounded-[20px] border border-[var(--line)] bg-sheet p-0 text-zinc-900 shadow-[var(--shadow-float)]"
    >
      <div className="p-6">
        <h2 className="font-serif text-[24px] font-[450] leading-tight tracking-[-0.02em]">{title}</h2>
        <div className="mt-3 text-zinc-600">{children}</div>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          {extra}
          <Button onClick={onCancel}>{cancelLabel}</Button>
          <Button variant={tone === "danger" ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </dialog>
  );
}
