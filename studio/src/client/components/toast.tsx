import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { IconCheck, IconX } from "./icons";

type Toast = { id: number; kind: "ok" | "error"; title: string; detail?: string; leaving?: boolean };
const Ctx = createContext<{ ok: (t: string, d?: string) => void; error: (t: string, d?: string) => void }>({ ok() {}, error() {} });
export const useToast = () => useContext(Ctx);

/** Erros dizem o que aconteceu, o que não foi salvo e o que fazer. Ficam até serem dispensados. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  // sai pelo mesmo lado por onde entrou; só então deixa o DOM
  const dismiss = useCallback((id: number) => {
    setItems((x) => x.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), 260);
    const tm = timers.current.get(id);
    if (tm) { clearTimeout(tm); timers.current.delete(id); }
  }, []);

  const push = useCallback((kind: Toast["kind"], title: string, detail?: string) => {
    const id = Date.now() + Math.random();
    setItems((x) => [...x, { id, kind, title, detail }]);
    if (kind === "ok") timers.current.set(id, setTimeout(() => dismiss(id), 3800));
  }, [dismiss]);

  const api = useMemo(() => ({ ok: (t: string, d?: string) => push("ok", t, d), error: (t: string, d?: string) => push("error", t, d) }), [push]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[380px] max-w-[calc(100vw-2.5rem)] flex-col gap-2" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} data-leaving={t.leaving ? "true" : undefined} className="toast pointer-events-auto rounded-2xl border border-[var(--line)] bg-sheet p-3.5 shadow-[var(--shadow-float)]">
            <div className="flex items-start gap-3">
              <span aria-hidden className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${t.kind === "error" ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"}`}>
                {t.kind === "error" ? <IconX size={12} /> : <IconCheck size={12} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-zinc-900">{t.title}</p>
                {t.detail && <p className="mt-0.5 text-zinc-600">{t.detail}</p>}
              </div>
              <button className="press -m-1 rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700" onClick={() => dismiss(t.id)} aria-label="Dispensar"><IconX size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
