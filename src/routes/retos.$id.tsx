import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { fireConfetti } from "@/components/app/motion";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Paperclip, UserCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AvisoMarcas, Card, Container, Logo, SimulatedNote, Tag, TipoTag, buttonClass, inputClass, labelClass } from "@/components/app/ui";
import { RubricaTabla } from "@/components/app/rubrica";
import { RETOS, TIPOS, empresaById, retoById } from "@/data/retos";
import { formatEuros, formatShortDate } from "@/lib/format";
import { hoyISO, newId, setState, useHydrated, useStore, type Idea } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/retos/$id")({
  loader: ({ params }) => { if (!retoById(params.id)) throw notFound(); },
  head: ({ params }) => {
    const r = RETOS.find((x) => x.id === params.id);
    const t = r ? `${r.titulo} · firstProof` : "Reto · firstProof";
    const d = r?.problema.slice(0, 150) ?? "Reto real para universitarios.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  component: RetoDetalle,
  errorComponent: () => <Container className="py-20 text-center"><h1 className="text-2xl font-bold">No hemos podido cargar este reto</h1><Link to="/retos" className={buttonClass("primary", "mt-6")}>Ver retos</Link></Container>,
  notFoundComponent: () => <Container className="py-20 text-center"><h1 className="text-2xl font-bold">Este reto no existe</h1><Link to="/retos" className={buttonClass("primary", "mt-6")}>Ver retos</Link></Container>,
});

const MIN = 80;
type Borrador = { ideas: Idea[]; dato: string; adjunto: string };
const vacio = (): Borrador => ({ ideas: [0, 1, 2].map(() => ({ titulo: "", descripcion: "" })), dato: "", adjunto: "" });

function RetoDetalle() {
  const { id } = Route.useParams();
  const reto = retoById(id)!;
  const emp = empresaById(reto.empresaId);
  const { entregas, rol } = useStore();
  const hydrated = useHydrated();
  const mia = entregas.find((e) => e.retoId === reto.id);
  const cerrado = reto.plazas === 0 || reto.limite < hoyISO();
  const importe = TIPOS[reto.tipo].importe;

  return (
    <Container className="py-10 sm:py-14">
      <Link to="/retos" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft size={20} aria-hidden /> Todos los retos</Link>
      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0 space-y-6">
          <div>
            <div className="flex items-center gap-3"><Logo iniciales={emp?.iniciales ?? ""} logo={emp?.logo} size="lg" /><div className="min-w-0"><p className="font-semibold">{emp?.nombre}</p><p className="text-sm text-muted-foreground">{emp?.sector} · {emp?.ciudad}</p></div></div>
            <h1 className="mt-5 text-3xl font-bold sm:text-4xl">{reto.titulo}</h1>
            <AvisoMarcas className="mt-4" />
            <div className="mt-3 flex flex-wrap gap-2"><TipoTag t={reto.tipo} /><Tag>{reto.area}</Tag><Tag>{reto.horas} h</Tag><Tag>Hasta {formatShortDate(reto.limite)}</Tag><Tag>{cerrado ? "Cerrado" : `${reto.plazas} de ${reto.plazasTotal} plazas`}</Tag></div>
          </div>
          <Card><h2 className="text-lg font-semibold">El problema</h2><p className="mt-2 text-muted-foreground">{reto.problema}</p></Card>
          <Card><h2 className="text-lg font-semibold">Qué hay que entregar</h2><p className="mt-2 text-muted-foreground">{reto.entregable}</p></Card>
          <Card>
            <h2 className="text-lg font-semibold">Rúbrica</h2>
            <p className="mt-1 text-sm text-muted-foreground">Cada criterio se puntúa de 1 a 5. La nota es la media.</p>
            <RubricaTabla />
          </Card>
          <Card className="flex items-start gap-3">
            <UserCheck size={20} aria-hidden className="mt-0.5 shrink-0 text-primary" />
            <div><h2 className="font-semibold">Quién evalúa</h2><p className="mt-1 text-sm text-muted-foreground">La IA hace una primera corrección con la rúbrica y la valida {emp?.evaluador} de {emp?.nombre}.</p></div>
          </Card>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card>
            <p className="text-sm text-muted-foreground">Recibes</p>
            <p className="font-display text-2xl font-bold">{importe ? formatEuros(importe) : "Nota y feedback"}</p>
            {importe > 0 && <div className="mt-3"><SimulatedNote>En este prototipo no se mueve dinero real.</SimulatedNote></div>}
          </Card>
          {!hydrated ? null : rol === "empresa" ? (
            <Card><p className="text-sm text-muted-foreground">Estás en modo empresa. Cambia a «Estudiante» arriba para entregar.</p></Card>
          ) : mia ? (
            <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }}>
              <Card>
                <p className="flex items-center gap-2 font-semibold text-success"><CheckCircle2 size={20} aria-hidden /> Entrega enviada: la corrige la IA y la valida la empresa</p>
                <p className="mt-2 text-sm text-muted-foreground">{mia.estado === "evaluada" ? "Ya tienes la nota." : "Estado: en corrección."} Enviada el {formatShortDate(mia.fecha)}.</p>
                <Link to="/perfil" className={buttonClass("primary", "mt-4 w-full")}>Ver mi nota y mi perfil</Link>
              </Card>
            </motion.div>
          ) : cerrado ? (
            <Card><p className="font-semibold">Este reto ya está cerrado.</p><Link to="/retos" className={buttonClass("secondary", "mt-4 w-full")}>Ver retos abiertos</Link></Card>
          ) : (
            <FormEntrega retoId={reto.id} />
          )}
        </aside>
      </div>
    </Container>
  );
}

function FormEntrega({ retoId }: { retoId: string }) {
  const navigate = useNavigate();
  const key = `firstproof-borrador-${retoId}`;
  const [b, setB] = useState<Borrador>(vacio);
  const [cargado, setCargado] = useState(false);
  const [intentado, setIntentado] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(key); if (raw) setB(JSON.parse(raw) as Borrador); } catch { /* nada */ }
    setCargado(true);
  }, [key]);
  useEffect(() => { if (cargado) try { localStorage.setItem(key, JSON.stringify(b)); } catch { /* nada */ } }, [b, cargado, key]);

  const ideaOk = (i: Idea) => i.titulo.trim().length >= 3 && i.descripcion.trim().length >= MIN;
  const valido = b.ideas.every(ideaOk) && b.dato.trim().length >= 10;
  const setIdea = (n: number, patch: Partial<Idea>) => setB({ ...b, ideas: b.ideas.map((x, j) => (j === n ? { ...x, ...patch } : x)) });

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    setIntentado(true);
    if (!valido) { toast.error("Revisa los campos marcados"); return; }
    setState((s) => ({ ...s, entregas: [{ id: newId("e"), retoId, ideas: b.ideas.map((i) => ({ titulo: i.titulo.trim(), descripcion: i.descripcion.trim() })), dato: b.dato.trim(), ...(b.adjunto ? { adjunto: b.adjunto } : {}), fecha: hoyISO(), enviadoEn: Date.now(), estado: "correccion", version: 1 }, ...s.entregas] }));
    localStorage.removeItem(key);
    toast.success("Entrega enviada: la corrige la IA y la valida la empresa");
    fireConfetti();
    setTimeout(() => void navigate({ to: "/perfil" }), 1400);
  }

  return (
    <Card>
      <form onSubmit={enviar} className="space-y-5" noValidate>
        <div><h2 className="text-lg font-semibold">Tu entrega</h2><p className="text-xs text-muted-foreground">{cargado ? "Borrador guardado automáticamente." : "\u00a0"}</p></div>
        {b.ideas.map((idea, n) => {
          const len = idea.descripcion.trim().length;
          const errT = intentado && idea.titulo.trim().length < 3;
          const errD = intentado && len < MIN;
          return (
            <fieldset key={n} className="space-y-2 rounded-lg border border-border p-3">
              <legend className="px-1 text-sm font-semibold">Idea {n + 1}</legend>
              <div><label htmlFor={`t${n}`} className={labelClass}>Título</label><input id={`t${n}`} className={cn(inputClass, errT && "border-destructive")} value={idea.titulo} onChange={(e) => setIdea(n, { titulo: e.target.value })} aria-invalid={errT} /></div>
              <div>
                <label htmlFor={`d${n}`} className={labelClass}>Descripción</label>
                <textarea id={`d${n}`} rows={3} className={cn(inputClass, errD && "border-destructive")} value={idea.descripcion} onChange={(e) => setIdea(n, { descripcion: e.target.value })} aria-invalid={errD} aria-describedby={`c${n}`} />
                <p id={`c${n}`} className={cn("mt-1 text-xs", len >= MIN ? "text-success" : errD ? "text-destructive" : "text-muted-foreground")}>{len}/{MIN} caracteres mínimo</p>
              </div>
            </fieldset>
          );
        })}
        <div>
          <label htmlFor="dato" className={labelClass}>Dato propio que lo respalda</label>
          <textarea id="dato" rows={2} className={cn(inputClass, intentado && b.dato.trim().length < 10 && "border-destructive")} value={b.dato} onChange={(e) => setB({ ...b, dato: e.target.value })} placeholder="Ej.: encuesté a 40 compañeros y…" />
          {intentado && b.dato.trim().length < 10 && <p className="mt-1 text-xs text-destructive">Este campo es obligatorio.</p>}
        </div>
        <div>
          <label htmlFor="adjunto" className={labelClass}>Adjunto (opcional)</label>
          <input id="adjunto" type="file" className="block w-full text-sm file:mr-3 file:min-h-11 file:rounded-lg file:border file:border-border file:bg-card file:px-4 file:font-semibold" onChange={(e) => setB({ ...b, adjunto: e.target.files?.[0]?.name ?? "" })} />
          {b.adjunto && <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Paperclip size={16} aria-hidden /> {b.adjunto} (en la demo solo se guarda el nombre)</p>}
        </div>
        <button type="submit" className={buttonClass("primary", "w-full")}>Enviar entrega</button>
      </form>
    </Card>
  );
}
