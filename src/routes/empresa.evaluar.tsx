import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Briefcase, Sparkles, Timer, Video } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Ring, Counter } from "@/components/app/motion";
import { AvisoMarcas, Card, Container, Logo, NotaPill, SkeletonBlock, TipoTag, buttonClass, inputClass, labelClass } from "@/components/app/ui";
import { PuntosSelector } from "@/components/app/rubrica";
import { CANDIDATOS, candidatoById } from "@/data/personas";
import { RUBRICA } from "@/data/rubrica";
import { empresaById, retoById } from "@/data/retos";
import { formatDuracion, formatNota } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { notaRubrica } from "@/lib/pricing";
import { setState, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/empresa/evaluar")({
  head: () => pageHead("Evaluar entregas", "Evalúa entregas con la rúbrica, compara candidatos y contrata."),
  component: Evaluar,
});

const RETO = retoById("huerta-universitarios")!;
const EMP = empresaById(RETO.empresaId)!;

function Evaluar() {
  const { evaluaciones } = useStore();
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const [abierto, setAbierto] = useState<string | null>(null);
  const nota = (id: string) => { const ev = evaluaciones[id]; return ev ? notaRubrica(ev.puntos) : candidatoById(id)?.notaIA ?? 0; };
  const ranking = [...CANDIDATOS].sort((a, b) => nota(b.id) - nota(a.id));
  const tiempos = Object.values(evaluaciones).map((e) => e.segundos);
  const medio = tiempos.length ? tiempos.reduce((s, x) => s + x, 0) / tiempos.length : 0;
  const notaMedia = CANDIDATOS.reduce((acc, c) => acc + nota(c.id), 0) / CANDIDATOS.length;
  const sel = abierto ? candidatoById(abierto) : undefined;

  return (
    <Container className="py-10 sm:py-14">
      <div className="flex items-center gap-3"><Logo iniciales={EMP.iniciales} logo={EMP.logo} size="lg" /><div className="min-w-0"><p className="text-sm text-muted-foreground">{EMP.nombre} · Reto activo</p><h1 className="text-2xl font-bold sm:text-3xl">{RETO.titulo}</h1></div></div>
      <div className="mt-3"><TipoTag t={RETO.tipo} /></div>
      <AvisoMarcas className="mt-4" />

      <dl className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { l: "Entregas", v: <Counter to={CANDIDATOS.length} />, sub: `${hydrated ? tiempos.length : 0} evaluadas por ti` },
          { l: "Tiempo medio", v: tiempos.length ? formatDuracion(medio) : "—", sub: "por entrega" },
          { l: "Nota media", v: <Counter key={notaMedia.toFixed(2)} to={notaMedia} decimals={1} />, sub: "sobre 5" },
        ].map((k) => (
          <div key={k.l} className="rounded-xl border border-border bg-card p-5 shadow-soft">
            <dt className="text-sm text-muted-foreground">{k.l}</dt>
            <dd className="mt-1 font-display text-4xl font-bold">{k.v}</dd>
            <p className="text-xs text-muted-foreground">{k.sub}</p>
          </div>
        ))}
      </dl>

      {sel ? (
        <DetalleEntrega key={sel.id} id={sel.id} onClose={() => setAbierto(null)} onContratar={() => navigate({ to: "/precios", search: { candidato: sel.id } })} />
      ) : (
        <>
          <h2 className="mt-10 text-xl font-bold">Ranking</h2>
          <p className="text-sm text-muted-foreground">Ordenado por tu nota o, si aún no has evaluado, por la nota previa de la IA.</p>
          <ol className="mt-4 space-y-3">
            {!hydrated ? [0, 1, 2].map((i) => <SkeletonBlock key={i} className="h-28" />) : (
              <AnimatePresence initial={false}>
                {ranking.map((c, i) => {
                  const ev = evaluaciones[c.id];
                  return (
                    <motion.li key={c.id} layout transition={{ type: "spring", stiffness: 380, damping: 32 }}>
                      <Card className="p-4 sm:p-5">
                        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
                          <span className="grid size-10 place-items-center rounded-full bg-muted font-display font-bold">{i + 1}</span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2"><img src={c.foto} alt="" width={32} height={32} loading="lazy" className="size-8 shrink-0 rounded-full object-cover" /><p className="min-w-0 font-semibold">{c.nombre} <span className="font-normal text-muted-foreground">· {c.estudios}</span></p></div>
                            <p className="mt-1 text-sm text-muted-foreground">{c.resumen}</p>
                            <p className="mt-2 text-xs text-muted-foreground">{ev ? `Evaluada por ti en ${formatDuracion(ev.segundos)}` : <span className="inline-flex items-center gap-1"><Sparkles size={16} aria-hidden /> Nota previa de la IA: {c.puntosIA.join(" · ")}</span>}</p>
                          </div>
                          <NotaPill nota={nota(c.id)} />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button className={buttonClass(ev ? "secondary" : "primary")} onClick={() => setAbierto(c.id)}>{ev ? "Revisar evaluación" : "Abrir y evaluar"}</button>
                          {ev && <button className={buttonClass("secondary")} onClick={() => navigate({ to: "/precios", search: { candidato: c.id } })}><Briefcase size={20} aria-hidden /> Contratar</button>}
                        </div>
                      </Card>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            )}
          </ol>
        </>
      )}
    </Container>
  );
}

function DetalleEntrega({ id, onClose, onContratar }: { id: string; onClose: () => void; onContratar: () => void }) {
  const c = candidatoById(id)!;
  const { evaluaciones } = useStore();
  const previa = evaluaciones[id];
  const [puntos, setPuntos] = useState<number[]>(previa?.puntos ?? c.puntosIA);
  const [fb, setFb] = useState<string[]>(previa?.feedback ?? ["", "", ""]);
  const [seg, setSeg] = useState(0);
  const [guardado, setGuardado] = useState(!!previa);
  useEffect(() => {
    if (guardado) return;
    const t = setInterval(() => setSeg((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [guardado]);

  function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (fb.some((f) => f.trim().length < 3)) { toast.error("Escribe los 3 puntos de feedback"); return; }
    setState((s) => ({ ...s, evaluaciones: { ...s.evaluaciones, [id]: { puntos, feedback: fb.map((f) => f.trim()), segundos: previa?.segundos ?? seg } } }));
    setGuardado(true);
    toast.success(`Evaluación guardada: ${formatNota(notaRubrica(puntos))}/5`, { description: "El ranking se ha actualizado." });
  }

  return (
    <motion.div initial={{ y: 8 }} animate={{ y: 0 }} className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onClose} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft size={20} aria-hidden /> Volver al ranking</button>
        <Ring value={((previa?.segundos ?? seg) % 300) / 300 || 0.001} size={96} stroke={8} barClass={guardado ? "stroke-success" : "stroke-primary"} label={`Tiempo de evaluación ${formatDuracion(previa?.segundos ?? seg)}`}>
          <span className="text-center"><Timer size={16} aria-hidden className="mx-auto text-muted-foreground" /><span className="block font-display text-lg font-bold tabular-nums">{formatDuracion(previa?.segundos ?? seg)}</span></span>
        </Ring>
      </div>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_420px]">
        <Card className="min-w-0">
          <div className="flex items-center gap-4"><img src={c.foto} alt={`Foto de ${c.nombre}`} width={64} height={64} loading="lazy" className="size-16 shrink-0 rounded-2xl object-cover" /><div className="min-w-0"><p className="text-sm text-muted-foreground">{c.estudios}</p>
          <h2 className="text-2xl font-bold">{c.nombre}</h2></div></div>
          <ol className="mt-5 space-y-5">
            {c.ideas.map((i, n) => <li key={i.titulo}><p className="font-semibold">{n + 1}. {i.titulo}</p><p className="mt-1 text-muted-foreground">{i.descripcion}</p></li>)}
          </ol>
          <div className="mt-6 rounded-lg bg-muted p-4"><p className="text-sm font-semibold">Dato propio que lo respalda</p><p className="mt-1 text-sm text-muted-foreground">{c.dato}</p></div>
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold">IA frente a tu nota</p>
              <p className="flex gap-3 text-xs text-muted-foreground"><span className="inline-flex items-center gap-1"><span className="size-2.5 rounded-full bg-area-operaciones/50" />IA</span><span className="inline-flex items-center gap-1"><span className="size-2.5 rounded-full bg-primary" />Tú</span></p></div>
            <ul className="mt-3 space-y-3">
              {RUBRICA.map((cr, i) => (
                <li key={cr.id} className="text-sm">
                  <div className="mb-1 flex justify-between gap-2"><span className="text-muted-foreground">{cr.nombre}</span><span className="font-semibold tabular-nums">IA {c.puntosIA[i]} · Tú {puntos[i]}</span></div>
                  <div className="relative h-3 overflow-hidden rounded-full bg-muted">
                    <div className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-area-operaciones/50" style={{ transform: `scaleX(${(c.puntosIA[i] ?? 0) / 5})` }} />
                    <motion.div className="absolute inset-y-[3px] left-0 w-full origin-left rounded-full bg-primary" animate={{ scaleX: (puntos[i] ?? 0) / 5 }} transition={{ duration: 0.3 }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Card>
        <Card className="lg:sticky lg:top-24 lg:self-start">
          <form onSubmit={guardar} className="space-y-5">
            <div className="flex items-center justify-between gap-3"><h2 className="font-display text-lg font-semibold">Rúbrica</h2><NotaPill nota={notaRubrica(puntos)} /></div>
            <p className="-mt-3 flex items-center gap-1 text-xs text-muted-foreground"><Sparkles size={16} aria-hidden /> Valores iniciales propuestos por la IA</p>
            {RUBRICA.map((cr, i) => <PuntosSelector key={cr.id} criterio={cr} valor={puntos[i] ?? 3} onChange={(v) => setPuntos(puntos.map((p, j) => (j === i ? v : p)))} />)}
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold">Feedback en 3 puntos</legend>
              {fb.map((f, i) => <div key={i}><label htmlFor={`fb${i}`} className={cn(labelClass, "text-xs text-muted-foreground")}>Punto {i + 1}</label><input id={`fb${i}`} className={inputClass} value={f} onChange={(e) => setFb(fb.map((x, j) => (j === i ? e.target.value : x)))} /></div>)}
            </fieldset>
            <button type="submit" className={buttonClass("primary", "w-full")}>{previa ? "Actualizar evaluación" : "Guardar evaluación"}</button>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <button type="button" className={buttonClass("secondary")} onClick={() => toast.success(`Invitación enviada a ${c.nombre}`, { description: "Defensa de 10 min por videollamada." })}><Video size={20} aria-hidden /> Invitar a defensa (10 min)</button>
              <button type="button" className={buttonClass("secondary")} onClick={onContratar}><Briefcase size={20} aria-hidden /> Contratar</button>
            </div>
          </form>
        </Card>
      </div>
    </motion.div>
  );
}
