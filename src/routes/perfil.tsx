import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Copy, GraduationCap, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Container, EmptyState, SkeletonBlock, VerifiedBadge, buttonClass } from "@/components/app/ui";
import { CompetenciasRadar } from "@/components/app/radar";
import { Counter } from "@/components/app/motion";
import { RUBRICA } from "@/data/rubrica";
import { LUCIA } from "@/data/personas";
import { empresaById, retoById } from "@/data/retos";
import { formatNota, formatShortDate } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { NOTA_ALTA } from "@/lib/pricing";
import { enviarVersion2, notaEntrega, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/perfil")({
  head: () => pageHead("Mi perfil", "Tu perfil verificado con notas por rúbrica y feedback de empresas."),
  component: Perfil,
});

function Perfil() {
  const { entregas, competencias, estudiante } = useStore();
  const hydrated = useHydrated();
  const nombre = estudiante?.nombre ?? LUCIA.nombre;
  const curso = estudiante ? estudiante.curso : `${LUCIA.curso} ${LUCIA.carrera}`;
  const uni = estudiante?.universidad ?? LUCIA.universidad;
  const evaluadas = entregas.filter((e) => e.estado === "evaluada");
  const media = evaluadas.length ? evaluadas.reduce((s, e) => s + (notaEntrega(e) ?? 0), 0) / evaluadas.length : 0;
  const iniciales = nombre.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  async function copiar() {
    const url = `${window.location.origin}/p/${LUCIA.slug}`;
    try { await navigator.clipboard.writeText(url); toast.success("Enlace copiado", { description: url }); }
    catch { toast.error("No se ha podido copiar. Copia esta dirección: " + url); }
  }

  if (!hydrated) return <Container className="space-y-4 py-10"><SkeletonBlock className="h-80" /><SkeletonBlock className="h-40" /><SkeletonBlock className="h-40" /></Container>;

  return (
    <Container className="py-10 sm:py-14">
      <section className="relative overflow-hidden rounded-xl bg-hero p-6 text-hero-foreground shadow-lift sm:p-10">
        <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-primary opacity-40 blur-[100px]" />
        <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-24 size-72 rounded-full bg-verified opacity-15 blur-[100px]" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              {!estudiante ? <img src={LUCIA.foto} alt={`Foto de ${LUCIA.nombre}`} width={80} height={80} className="size-16 shrink-0 rounded-2xl object-cover sm:size-20" /> : <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary-soft font-display text-xl font-bold text-secondary-foreground sm:size-20 sm:text-2xl">{iniciales}</span>}
              <div className="min-w-0">
                <h1 className="text-2xl font-bold sm:text-4xl">{nombre}</h1>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-hero-muted"><GraduationCap size={20} aria-hidden className="shrink-0" /> {curso} · {uni}</p>
              </div>
            </div>
            <div className="mt-4"><VerifiedBadge label="Perfil verificado" /></div>
            <dl className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-4">
              <div><dt className="text-sm text-hero-muted">Nota media</dt>
                <dd className="font-display text-7xl leading-none font-bold sm:text-8xl">{evaluadas.length ? <><Counter key={media.toFixed(2)} to={media} decimals={1} /><span className="text-2xl text-hero-muted">/5</span></> : "—"}</dd></div>
              <div><dt className="text-sm text-hero-muted">Encargos evaluados</dt><dd className="font-display text-4xl font-bold">{evaluadas.length}</dd></div>
            </dl>
            <button onClick={copiar} className={buttonClass("ghost", "mt-8 border border-hero-foreground/25 text-hero-foreground hover:bg-hero-foreground/10")}><Copy size={20} aria-hidden /> Copiar enlace público</button>
          </div>
          <div className="rounded-xl bg-card p-4 text-foreground shadow-lift">
            <h2 className="px-2 pt-1 font-display text-lg font-semibold">Competencias</h2>
            <CompetenciasRadar valores={competencias} height={300} />
          </div>
        </div>
      </section>

      <h2 className="mt-12 text-2xl font-bold">Historial de entregas</h2>
      {entregas.length === 0 && <div className="mt-4"><EmptyState title="Aún no tienes entregas"><Link to="/retos" className={buttonClass("primary", "mt-3")}>Ver retos</Link></EmptyState></div>}
      <ol className="relative mt-6 space-y-6 border-l-2 border-border pl-6 sm:pl-10">
        {entregas.map((e) => {
          const reto = retoById(e.retoId);
          if (!reto) return null;
          const emp = empresaById(reto.empresaId);
          const nota = notaEntrega(e);
          const evaluada = e.estado === "evaluada" && nota !== undefined;
          const diff = evaluada && e.notaAnterior !== undefined ? nota - e.notaAnterior : 0;
          return (
            <motion.li key={e.id} layout initial={{ y: 8, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="relative">
              <span aria-hidden className={cn("absolute top-6 -left-[2.05rem] grid size-6 place-items-center rounded-full border-4 border-background sm:-left-[3.05rem]", evaluada ? "bg-success" : "bg-primary")}>
                {!evaluada && <span className="size-2 animate-ping rounded-full bg-primary-foreground motion-reduce:animate-none" />}
              </span>
              <div className="rounded-xl border border-border bg-card p-5 shadow-soft sm:p-6">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">{emp?.nombre} · {formatShortDate(e.fecha)}{e.version > 1 ? ` · versión ${e.version}` : ""}</p>
                    <Link to="/retos/$id" params={{ id: reto.id }} className="font-display text-lg font-semibold hover:text-primary">{reto.titulo}</Link>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p key={e.estado} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}
                        className={cn("mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", evaluada ? "bg-success/10 text-success" : "bg-primary-soft text-secondary-foreground")}>
                        {evaluada ? <><CheckCircle2 size={16} aria-hidden /> Evaluada</> : <><Loader2 size={16} aria-hidden className="animate-spin motion-reduce:animate-none" /> En corrección</>}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  {evaluada && (
                    <div className="text-right">
                      <p className={cn("rounded-xl px-3 py-1.5 font-display text-3xl font-bold", nota >= NOTA_ALTA ? "bg-verified text-verified-foreground" : "bg-muted")} aria-label={`Nota ${formatNota(nota)} sobre 5`}>
                        <Counter key={`${e.id}-${e.version}`} from={e.notaAnterior ?? 0} to={nota} decimals={1} duration={0.6} /><span className="text-base opacity-70">/5</span>
                      </p>
                      {diff > 0 && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-1.5 inline-block rounded-full bg-verified px-2 py-0.5 text-xs font-bold text-verified-foreground">+{formatNota(diff)}</motion.p>}
                    </div>
                  )}
                </div>
                {evaluada && e.puntos ? (
                  <>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {RUBRICA.map((c, i) => { const p = e.puntos?.[i] ?? 1; return (
                        <li key={c.id} className="text-sm">
                          <div className="mb-1 flex justify-between gap-2"><span className="text-muted-foreground">{c.nombre}</span><span className="font-semibold">{formatNota(p)}/5</span></div>
                          <div className="h-2 overflow-hidden rounded-full bg-muted"><motion.div className="h-full origin-left rounded-full bg-primary" initial={{ scaleX: 0 }} whileInView={{ scaleX: p / 5 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.06 }} /></div>
                        </li>); })}
                    </ul>
                    {e.feedback && <div className="mt-5"><p className="text-sm font-semibold">Feedback de {emp?.nombre}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{e.feedback.map((f) => <li key={f}>{f}</li>)}</ul></div>}
                    <button className={buttonClass("secondary", "mt-5")} onClick={() => { enviarVersion2(e.id); toast.success("Versión enviada", { description: "Aprendizaje sube por incorporar el feedback." }); }}>
                      <RefreshCw size={20} aria-hidden /> Entregar versión {e.version + 1}
                    </button>
                  </>
                ) : <p className="mt-4 text-sm text-muted-foreground">La IA está corrigiendo con la rúbrica y después la valida la empresa. Tardará unos segundos.</p>}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </Container>
  );
}
