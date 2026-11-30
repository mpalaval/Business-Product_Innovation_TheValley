import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarClock, Clock, Search } from "lucide-react";
import { AREA_STYLE, AvisoMarcas, Container, EmptyState, Logo, SkeletonBlock, buttonClass, inputClass } from "@/components/app/ui";
import { AREAS, RETOS, TIPOS, empresaById, type Tipo } from "@/data/retos";
import { formatEuros } from "@/lib/format";
import { formatShortDate } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useHydrated } from "@/lib/store";
import { cn } from "@/lib/utils";

type Orden = "recientes" | "cierre";
type Search = { area?: string; tipo?: string; q?: string; orden?: Orden };

export const Route = createFileRoute("/retos/")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    if (typeof s["area"] === "string") out.area = s["area"];
    if (typeof s["tipo"] === "string") out.tipo = s["tipo"];
    if (typeof s["q"] === "string" && s["q"]) out.q = s["q"];
    if (s["orden"] === "cierre") out.orden = "cierre";
    return out;
  },
  head: () => pageHead("Retos abiertos", "Encargos reales y cortos de empresas para universitarios."),
  component: Retos,
});

function Chip({ active, onClick, label, count, dot }: { active: boolean; onClick: () => void; label: string; count: number; dot?: string }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick}
      className={cn("inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors", active ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground")}>
      {dot && <span aria-hidden className={cn("size-2.5 rounded-full", dot)} />}{label}
      <span className={cn("rounded-full px-1.5 text-xs tabular-nums", active ? "bg-background/20" : "bg-muted")}>{count}</span>
    </button>
  );
}

const hoy = () => new Date().toISOString().slice(0, 10);

function Retos() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/retos/" });
  const hydrated = useHydrated();
  const q = (search.q ?? "").toLowerCase();
  const lista = RETOS.filter((r) => (!search.area || r.area === search.area) && (!search.tipo || r.tipo === search.tipo) && (!q || `${r.titulo} ${empresaById(r.empresaId)?.nombre}`.toLowerCase().includes(q)))
    .sort((a, b) => (search.orden === "cierre" ? a.limite.localeCompare(b.limite) : b.publicado.localeCompare(a.publicado)));
  const matchTipo = (t: string) => !search.tipo || t === search.tipo;
  const matchArea = (a: string) => !search.area || a === search.area;
  const upd = (patch: Partial<Search>) => navigate({ search: (prev) => { const n = { ...prev, ...patch }; (Object.keys(n) as (keyof Search)[]).forEach((k) => { if (!n[k]) delete n[k]; }); return n; }, replace: true });

  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Retos abiertos</h1>
      <p className="mt-2 text-muted-foreground">Elige uno, resuélvelo en pocas horas y llévate una nota con rúbrica.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_200px]">
        <div className="relative">
          <label htmlFor="q" className="sr-only">Buscar retos</label>
          <Search size={20} aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
          <input id="q" type="search" placeholder="Buscar por reto o empresa" className={cn(inputClass, "pl-10")} value={search.q ?? ""} onChange={(e) => upd({ q: e.target.value })} />
        </div>
        <div><label htmlFor="orden" className="sr-only">Ordenar</label>
          <select id="orden" className={inputClass} value={search.orden ?? "recientes"} onChange={(e) => upd({ orden: e.target.value as Orden })}><option value="recientes">Más recientes</option><option value="cierre">Cierran antes</option></select></div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Filtrar por área">
          <Chip active={!search.area} onClick={() => upd({ area: "" })} label="Todas las áreas" count={RETOS.filter((r) => matchTipo(r.tipo)).length} />
          {AREAS.map((a) => <Chip key={a} active={search.area === a} onClick={() => upd({ area: a })} label={a} count={RETOS.filter((r) => r.area === a && matchTipo(r.tipo)).length} dot={AREA_STYLE[a].bg} />)}
        </div>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Filtrar por tipo">
          <Chip active={!search.tipo} onClick={() => upd({ tipo: "" })} label="Todos los tipos" count={RETOS.filter((r) => matchArea(r.area)).length} />
          {(Object.keys(TIPOS) as Tipo[]).map((t) => <Chip key={t} active={search.tipo === t} onClick={() => upd({ tipo: t })} label={`${t} · ${TIPOS[t].nombre}`} count={RETOS.filter((r) => r.tipo === t && matchArea(r.area)).length} />)}
        </div>
      </div>

      <AvisoMarcas className="mt-4" />
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{lista.length} {lista.length === 1 ? "reto" : "retos"}</p>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {!hydrated
          ? [0, 1, 2, 3].map((i) => <SkeletonBlock key={i} className="h-52" />)
          : lista.map((r, i) => {
              const emp = empresaById(r.empresaId);
              const cerrado = r.plazas === 0 || r.limite < hoy();
              return (
                <motion.div key={r.id} initial={{ y: 6 }} animate={{ y: 0 }} transition={{ delay: Math.min(i, 6) * 0.03 }} whileHover={{ y: -4 }} className="h-full">
                  <Link to="/retos/$id" params={{ id: r.id }} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft transition-shadow duration-200 hover:shadow-lift">
                    <div className={cn("flex items-center justify-between gap-3 px-5 py-4", AREA_STYLE[r.area].bg, AREA_STYLE[r.area].text)}>
                      <span className="text-sm font-semibold">{r.area}</span>
                      <span className="rounded-full bg-card px-3 py-1.5 font-display text-base font-bold text-foreground shadow-soft">{TIPOS[r.tipo].importe ? formatEuros(TIPOS[r.tipo].importe, 0) : "Gratis"}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-3">
                        <Logo iniciales={emp?.iniciales ?? ""} logo={emp?.logo} />
                        <div className="min-w-0"><p className="truncate font-semibold">{emp?.nombre}</p><p className="truncate text-sm text-muted-foreground">{emp?.sector} · {emp?.ciudad}</p></div>
                      </div>
                      <h2 className="mt-4 flex-1 text-lg font-semibold">{r.titulo}</h2>
                      <p className="mt-2 text-xs font-semibold text-muted-foreground">{r.tipo} · {TIPOS[r.tipo].nombre}</p>
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5"><Clock size={20} aria-hidden /> {r.horas} h</span>
                        <span className="inline-flex items-center gap-1.5"><CalendarClock size={20} aria-hidden /> Hasta {formatShortDate(r.limite)}</span>
                      </div>
                      <div className="mt-4">
                        <div className="mb-1.5 flex justify-between text-xs"><span className={cn("font-semibold", cerrado ? "text-destructive" : "")}>{cerrado ? "Cerrado" : `${r.plazas} plazas`}</span><span className="text-muted-foreground">de {r.plazasTotal}</span></div>
                        <div className="h-2 overflow-hidden rounded-full bg-muted"><motion.div className={cn("h-full origin-left rounded-full", cerrado ? "bg-muted-foreground" : "bg-primary")} initial={{ scaleX: 0 }} animate={{ scaleX: r.plazas / r.plazasTotal || 0.02 }} transition={{ duration: 0.5, delay: 0.1 }} /></div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
      </div>
      {hydrated && lista.length === 0 && (
        <div className="mt-4"><EmptyState title="No hay retos con esos filtros">
          <button className={buttonClass("secondary", "mt-3")} onClick={() => navigate({ search: {}, replace: true })}>Quitar filtros</button>
        </EmptyState></div>
      )}
    </Container>
  );
}
