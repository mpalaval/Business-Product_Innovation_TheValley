import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeftRight, ArrowRight, Building2, Clock, FileText, GraduationCap, Star, Timer } from "lucide-react";
import { useRef, useState } from "react";
import { Container, buttonClass } from "@/components/app/ui";
import { Credencial } from "@/components/app/credencial";
import { Counter, Ring } from "@/components/app/motion";
import { DATOS_HOME, LUCIA } from "@/data/personas";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "firstProof · Demuestra lo que sabes hacer" },
      { name: "description", content: "Resuelve encargos reales de empresas y llévate una nota verificable, aunque no tengas experiencia." },
      { property: "og:title", content: "firstProof · Demuestra lo que sabes hacer" },
      { property: "og:description", content: "Encargos reales de empresas y una nota verificable." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pasos = [
  { icon: FileText, t: "La empresa publica un reto", d: "Un problema real de su día a día, acotado y con rúbrica pública." },
  { icon: Clock, t: "Lo resuelves en pocas horas", d: "Desde casa, sin entrevistas ni CV. Solo tu trabajo." },
  { icon: Star, t: "Te llevas nota y feedback", d: "Nota por criterio con rúbrica y comentarios de la empresa en tu perfil." },
];

function Index() {
  return (
    <>
      <Hero />
      <Comparador />
      <Cifras />
      <ComoFunciona />
      <BandaEmpresas />
    </>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -30]);
  const float = (delay: number) => (reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay } });
  return (
    <section ref={ref} className="relative -mt-px flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-hero text-hero-foreground">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[36rem] rounded-full bg-primary opacity-35 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-48 size-[30rem] rounded-full bg-verified opacity-20 blur-[120px]" />
      <Container className="relative grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <motion.div initial={{ y: 12 }} animate={{ y: 0 }}>
          <h1 className="text-display font-bold">Demuestra lo que sabes hacer, aunque no tengas experiencia</h1>
          <p className="mt-6 max-w-xl text-lg text-hero-muted sm:text-xl">Resuelve encargos reales de empresas y llévate una nota verificable.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/registro" search={{ rol: "estudiante" }} className={buttonClass("primary", "min-h-12 px-6 text-base")}><GraduationCap size={20} aria-hidden /> Soy estudiante</Link>
            <Link to="/registro" search={{ rol: "empresa" }} className={cn(buttonClass("ghost", "min-h-12 border border-hero-foreground/25 px-6 text-base text-hero-foreground hover:bg-hero-foreground/10"))}><Building2 size={20} aria-hidden /> Soy empresa</Link>
          </div>
        </motion.div>
        <div className="relative mx-auto w-full max-w-[440px] pb-10 lg:pb-0">
          <motion.div style={{ y: y1 }}><motion.div {...float(0)}>
            <Credencial dark nombre={LUCIA.nombre} sub={`${LUCIA.curso} ${LUCIA.carrera}`} competencias={LUCIA.competencias} radarHeight={220} />
          </motion.div></motion.div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-2 -left-2 sm:-left-10"><motion.div {...float(1.2)} className="flex items-center gap-3 rounded-xl border border-hero-foreground/10 bg-hero-card/95 p-3 pr-5 shadow-lift backdrop-blur">
            <Ring value={4.2 / 5} size={56} stroke={6} trackClass="stroke-hero-foreground/15" barClass="stroke-verified" label="4,2 sobre 5"><span className="font-display text-sm font-bold">4,2</span></Ring>
            <div><p className="text-xs text-hero-muted">Entrega evaluada</p><p className="font-display font-semibold">Entrega evaluada · 4,2</p></div>
          </motion.div></motion.div>
          <motion.div style={{ y: y3 }} className="absolute -top-6 -right-2 sm:-right-8"><motion.div {...float(2.4)} className="flex items-center gap-2 rounded-xl bg-verified px-4 py-3 text-sm font-semibold text-verified-foreground shadow-lift">
            <Timer size={20} aria-hidden /> Evaluada en 4:12 min
          </motion.div></motion.div>
        </div>
      </Container>
    </section>
  );
}

function Comparador() {
  const [pos, setPos] = useState(50);
  return (
    <Container className="py-20">
      <h2 className="text-3xl font-bold sm:text-4xl">Tu CV / Tu perfil firstProof</h2>
      <div className="relative mt-8 h-[420px] overflow-hidden rounded-xl border border-border shadow-lift select-none sm:h-[380px]">
        {/* Perfil (fondo) */}
        <div className="absolute inset-0 grid place-items-center bg-primary-soft p-4">
          <Credencial className="w-full max-w-[360px]" nombre={LUCIA.nombre} sub={`${LUCIA.curso} ${LUCIA.carrera}`} competencias={LUCIA.competencias} radarHeight={190} />
        </div>
        {/* CV (encima, recortado) */}
        <div className="absolute inset-0 grid place-items-center bg-muted p-4" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
          <div className="w-full max-w-[360px] rounded-lg bg-card p-6 text-muted-foreground shadow-soft grayscale">
            <p className="font-display text-lg font-semibold text-foreground">Curriculum vitae</p>
            {["Formación", "Experiencia", "Idiomas", "Otros"].map((h, i) => (
              <div key={h} className="mt-4"><p className="text-xs font-semibold uppercase">{h}</p>
                {i === 1 ? <p className="mt-1 text-sm italic">Sin experiencia</p> : <><div className="mt-2 h-2 w-4/5 rounded bg-muted" /><div className="mt-1.5 h-2 w-3/5 rounded bg-muted" /></>}
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift"><ArrowLeftRight size={20} /></span>
        </div>
        <label htmlFor="comparador" className="sr-only">Comparar CV con perfil firstProof</label>
        <input id="comparador" type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-card px-3 py-1 text-xs font-semibold shadow-soft">Tu CV</span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-card px-3 py-1 text-xs font-semibold shadow-soft">Tu perfil firstProof</span>
      </div>
    </Container>
  );
}

function Cifras() {
  const [d1, d2] = DATOS_HOME;
  return (
    <Container className="grid gap-4 py-8 md:grid-cols-3">
      {d1 && <div className="rounded-xl border border-border bg-card p-6 shadow-soft"><p className="font-display text-5xl font-bold"><Counter to={7} /> de 10</p><p className="mt-3 text-muted-foreground">{d1.texto}</p><p className="mt-3 text-xs text-muted-foreground">Fuente: {d1.fuente}</p></div>}
      {d2 && <div className="rounded-xl border border-border bg-card p-6 shadow-soft"><p className="font-display text-5xl font-bold"><Counter to={42} /> %</p><p className="mt-3 text-muted-foreground">{d2.texto}</p><p className="mt-3 text-xs text-muted-foreground">Fuente: {d2.fuente}</p></div>}
      <div className="rounded-xl bg-verified p-6 text-verified-foreground shadow-soft"><p className="font-display text-5xl font-bold"><Counter from={0} to={11} /> h → <Counter from={11} to={4} /> h</p><p className="mt-3">De horas leyendo CV a horas viendo trabajo real.</p></div>
    </Container>
  );
}

function ComoFunciona() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  return (
    <Container className="py-20">
      <h2 className="text-3xl font-bold sm:text-4xl">Cómo funciona</h2>
      <div ref={ref} className="relative mt-10">
        <motion.div aria-hidden style={{ scaleX: scale }} className="absolute top-12 right-[16%] left-[16%] hidden h-0.5 origin-left bg-primary md:block" />
        <motion.div aria-hidden style={{ scaleY: scale }} className="absolute top-8 bottom-8 left-[2.25rem] w-0.5 origin-top bg-primary md:hidden" />
        <ol className="relative grid gap-4 md:grid-cols-3">
          {pasos.map((p, i) => (
            <motion.li key={p.t} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.12, duration: 0.4 }}
              className={cn("rounded-xl border border-border bg-card p-6 shadow-soft", i === 1 && "md:translate-y-6")}>
              <span className="relative z-10 grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lift"><p.icon size={20} aria-hidden /></span>
              <p className="mt-5 text-sm font-semibold text-muted-foreground">Paso {i + 1}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.t}</h3>
              <p className="mt-2 text-muted-foreground">{p.d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Container>
  );
}

function BandaEmpresas() {
  return (
    <section className="mt-16 bg-primary text-primary-foreground">
      <Container className="grid gap-6 py-16 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-sm font-semibold opacity-90">Para empresas</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-bold sm:text-4xl">De 11 horas leyendo CV a 4 horas viendo trabajo real. Pagas solo si contratas.</h2>
        </div>
        <Link to="/precios" className={buttonClass("ghost", "min-h-12 bg-primary-foreground px-6 text-base text-foreground hover:bg-primary-soft")}>Ver precios <ArrowRight size={20} aria-hidden /></Link>
      </Container>
    </section>
  );
}
