import type { SVGProps } from "react";

/** Ícones de traço único (1.6px), desenhados numa grade de 20px. */
type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 16): SVGProps<SVGSVGElement> => ({
  width: size, height: size, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor",
  strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
});

export const IconHome = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M3.5 8.5 10 3.5l6.5 5V16a.5.5 0 0 1-.5.5h-3.5v-4.5h-5v4.5H4a.5.5 0 0 1-.5-.5Z" /></svg>;
export const IconBook = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H15v12H5.5A1.5 1.5 0 0 0 4 16.5Zm0 12A1.5 1.5 0 0 0 5.5 18H15v-3" /><path d="M7.5 6.5h4" /></svg>;
export const IconLeaf = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M4 16c0-7 4.5-11 12-12-.5 7.5-5 12-12 12Z" /><path d="M4 16 10.5 9.5" /></svg>;
export const IconLayers = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="m10 3 7 3.5-7 3.5-7-3.5Z" /><path d="m3 10 7 3.5 7-3.5" /><path d="m3 13.5 7 3.5 7-3.5" /></svg>;
export const IconEye = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10Z" /><circle cx="10" cy="10" r="2.2" /></svg>;
export const IconSpark = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3" /><path d="M10 6.5 11 9l2.5 1-2.5 1-1 2.5L9 11l-2.5-1L9 9Z" /></svg>;
export const IconSearch = ({ size, ...p }: P) => <svg {...base(size)} {...p}><circle cx="9" cy="9" r="5" /><path d="m13 13 3.5 3.5" /></svg>;
export const IconArrow = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M4 10h11.5M11 5.5l4.5 4.5-4.5 4.5" /></svg>;
export const IconPlus = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M10 4v12M4 10h12" /></svg>;
export const IconCheck = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="m4.5 10.5 3.5 3.5 7.5-8" /></svg>;
export const IconX = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="m5 5 10 10M15 5 5 15" /></svg>;
export const IconAlert = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M10 6.5v4.5" /><circle cx="10" cy="14" r=".4" fill="currentColor" /><circle cx="10" cy="10" r="7.5" /></svg>;
export const IconImage = ({ size, ...p }: P) => <svg {...base(size)} {...p}><rect x="3" y="4" width="14" height="12" rx="2" /><circle cx="7.5" cy="8.5" r="1.3" /><path d="m3.5 14 4-3.5 3 2.5 2.5-2 3.5 3" /></svg>;
export const IconGrid = ({ size, ...p }: P) => <svg {...base(size)} {...p}><rect x="3.5" y="3.5" width="5" height="5" rx="1.2" /><rect x="11.5" y="3.5" width="5" height="5" rx="1.2" /><rect x="3.5" y="11.5" width="5" height="5" rx="1.2" /><rect x="11.5" y="11.5" width="5" height="5" rx="1.2" /></svg>;
export const IconList = ({ size, ...p }: P) => <svg {...base(size)} {...p}><path d="M7.5 5.5h9M7.5 10h9M7.5 14.5h9" /><circle cx="4" cy="5.5" r=".6" fill="currentColor" /><circle cx="4" cy="10" r=".6" fill="currentColor" /><circle cx="4" cy="14.5" r=".6" fill="currentColor" /></svg>;

/** Marca do Studio: o marcador de página do app público. */
export const Mark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
    <rect width="32" height="32" rx="9" fill="#b5412a" />
    <path d="M11 8.5h9.5a1.5 1.5 0 0 1 1.5 1.5v14l-6-3.8-6.5 3.8V10A1.5 1.5 0 0 1 11 8.5Z" fill="#fffdf9" />
  </svg>
);

/**
 * Glifo de status: a forma também carrega o significado (nunca só a cor).
 * Recebe os mesmos símbolos que a API de Badge já usava.
 */
export function StatusGlyph({ icon }: { icon: string }) {
  const s = { width: 12, height: 12, viewBox: "0 0 12 12", "aria-hidden": true } as const;
  switch (icon) {
    case "✓": return <svg {...s} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="m2.5 6.3 2.2 2.2L9.5 3.5" /></svg>;
    case "✕": return <svg {...s} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"><path d="m3 3 6 6M9 3 3 9" /></svg>;
    case "!": return <svg {...s} fill="currentColor"><rect x="5.1" y="2" width="1.8" height="5.2" rx=".9" /><circle cx="6" cy="9.4" r="1" /></svg>;
    case "●": return <svg {...s}><circle cx="6" cy="6" r="3.5" fill="currentColor" /></svg>;
    case "○": return <svg {...s} fill="none" stroke="currentColor" strokeWidth={1.5}><circle cx="6" cy="6" r="3.4" /></svg>;
    case "■": return <svg {...s}><rect x="2.6" y="2.6" width="6.8" height="6.8" rx="1.4" fill="currentColor" /></svg>;
    case "–": return <svg {...s} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"><path d="M3 6h6" /></svg>;
    case "⚙": return <svg {...s} fill="currentColor"><path d="M6 1.5 7 5l3.5 1L7 7l-1 3.5L5 7 1.5 6 5 5Z" /></svg>;
    case "◔": return <svg {...s}><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" strokeWidth={1.4} /><path d="M6 6V2.4A3.6 3.6 0 0 1 9.6 6Z" fill="currentColor" /></svg>;
    default: /* ◐ ◑ e afins: meio caminho */
      return <svg {...s}><circle cx="6" cy="6" r="3.6" fill="none" stroke="currentColor" strokeWidth={1.4} /><path d="M6 2.4a3.6 3.6 0 0 1 0 7.2Z" fill="currentColor" /></svg>;
  }
}
