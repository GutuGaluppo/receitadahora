import type { ReactNode } from "react";
import { IconArrow } from "./icons";

export type Column<T> = { key: string; header: string; render: (row: T) => ReactNode; className?: string };

export function DataTable<T>({ columns, rows, rowKey, onRowClick, empty }: { columns: Column<T>[]; rows: T[]; rowKey: (r: T) => string; onRowClick?: (r: T) => void; empty: ReactNode }) {
  if (!rows.length) return <div className="sheet">{empty}</div>;
  return (
    <div className="sheet overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-[var(--line)]">
            {columns.map((c) => <th key={c.key} scope="col" className={`eyebrow whitespace-nowrap px-5 pb-3 pt-4 !font-semibold ${c.className ?? ""}`}>{c.header}</th>)}
            {onRowClick && <th aria-hidden className="w-10" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--line)]">
          {rows.map((r) => (
            <tr
              key={rowKey(r)}
              onClick={onRowClick ? () => onRowClick(r) : undefined}
              onKeyDown={onRowClick ? (e) => { if (e.key === "Enter") onRowClick(r); } : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              className={`row ${onRowClick ? "row-interactive cursor-pointer focus-visible:bg-zinc-50 focus-visible:outline-none" : ""}`}
            >
              {columns.map((c) => <td key={c.key} className={`px-5 py-3 align-middle ${c.className ?? ""}`}>{c.render(r)}</td>)}
              {onRowClick && <td aria-hidden className="pr-4 text-zinc-400"><IconArrow className="row-arrow" /></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
