import { NavLink } from "react-router-dom";
import { IconBook, IconEye, IconHome, IconLayers, IconLeaf, IconSpark, Mark } from "./icons";

type L = { to: string; label: string; end?: boolean; Icon: typeof IconHome };
const GROUPS: { label: string; links: L[] }[] = [
  { label: "Acervo", links: [
    { to: "/", label: "Dashboard", end: true, Icon: IconHome },
    { to: "/receitas", label: "Receitas", Icon: IconBook },
    { to: "/ingredientes", label: "Ingredientes", Icon: IconLeaf },
  ] },
  { label: "Produção", links: [
    { to: "/lotes", label: "Lotes", Icon: IconLayers },
    { to: "/revisao", label: "Revisão", Icon: IconEye },
    { to: "/factory", label: "Factory", Icon: IconSpark },
  ] },
];

const Count = ({ n }: { n: number }) => (
  <span className="tabular min-w-5 rounded-full bg-accent px-1.5 text-center text-[11px] font-semibold leading-5 text-white" aria-label={`${n} pendentes`}>{n}</span>
);

export function Sidebar({ environment, user, reviewCount }: { environment?: string; user?: string; reviewCount?: number }) {
  const initial = (user ?? "?").trim().charAt(0).toUpperCase();
  return (
    <>
      {/* desktop: trilho cor de tinta */}
      <aside className="sticky top-0 hidden h-full w-[232px] shrink-0 flex-col bg-zinc-900 text-[#f5f0e8] lg:flex">
        <div className="flex items-center gap-3 px-5 pb-8 pt-6">
          <Mark size={30} />
          <div className="leading-none">
            <p className="font-serif text-[17px] font-[480] tracking-[-0.015em]">Receita da Hora</p>
            <p className="mt-1 font-serif text-[14px] italic text-white/45">Studio</p>
          </div>
        </div>

        <nav aria-label="Principal" className="flex flex-1 flex-col gap-7 px-3">
          {GROUPS.map((g) => (
            <div key={g.label}>
              <p className="mb-2 px-3 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/35">{g.label}</p>
              <ul className="flex flex-col gap-0.5">
                {g.links.map(({ to, label, end, Icon }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={end}
                      className={({ isActive }) =>
                        `group relative flex h-9 items-center gap-3 rounded-lg px-3 text-[13.5px] transition-colors duration-150 ${isActive ? "bg-white/[0.08] font-medium text-white" : "text-white/60 hover:bg-white/[0.04] hover:text-white/90"}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span aria-hidden className={`absolute -left-3 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-accent transition-opacity duration-150 ${isActive ? "opacity-100" : "opacity-0"}`} />
                          <Icon className={isActive ? "text-[#f0b8a3]" : "text-white/45 group-hover:text-white/70"} />
                          <span className="flex-1">{label}</span>
                          {to === "/revisao" && !!reviewCount && <Count n={reviewCount} />}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="m-3 flex items-center gap-3 rounded-xl bg-white/[0.04] p-3">
          <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f5f0e8] font-serif text-[15px] text-zinc-900">{initial}</span>
          <div className="min-w-0 text-xs leading-tight">
            <p className="truncate text-white/80">{user ?? "—"}</p>
            {environment && environment !== "production"
              ? <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-amber-200/90"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber-300" />{environment}</p>
              : <p className="mt-1 text-[11px] text-white/40">produção</p>}
          </div>
        </div>
      </aside>

      {/* telas estreitas: barra superior com navegação rolável */}
      <header className="sticky top-0 z-30 bg-zinc-900 text-[#f5f0e8] lg:hidden">
        <div className="flex items-center justify-between px-5 pt-4">
          <div className="flex items-center gap-2.5">
            <Mark size={24} />
            <p className="font-serif text-[16px] tracking-[-0.01em]">Receita da Hora <span className="italic text-white/45">Studio</span></p>
          </div>
          {environment && environment !== "production" && <span className="text-[11px] text-amber-200/90">{environment}</span>}
        </div>
        <nav aria-label="Principal" className="flex gap-1 overflow-x-auto px-3 pb-3 pt-3">
          {GROUPS.flatMap((g) => g.links).map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] ${isActive ? "bg-white/[0.12] font-medium text-white" : "text-white/60"}`}>
              {label}
              {to === "/revisao" && !!reviewCount && <Count n={reviewCount} />}
            </NavLink>
          ))}
        </nav>
      </header>
    </>
  );
}
