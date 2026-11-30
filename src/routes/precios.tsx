import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Card, Container, buttonClass } from "@/components/app/ui";
import { candidatoById } from "@/data/personas";
import { formatEuros } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { COMISION, FEE_CONTRATACION, type Plan } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/precios")({
  validateSearch: (s: Record<string, unknown>): { candidato?: string } => (typeof s["candidato"] === "string" ? { candidato: s["candidato"] } : {}),
  head: () => pageHead("Precios", "Reto gratis, 20 % en encargos pagados y 600 € solo si contratas."),
  component: Precios,
});

const FAQ = [
  ["¿El estudiante paga algo?", "Nunca. firstProof lo pagan solo las empresas."],
  ["¿Qué pasa si no contrato a nadie?", "Con el plan Reto gratis no pagas nada. La tarifa de contratación solo se cobra si contratas."],
  ["¿Cómo se paga al estudiante en un encargo?", `Pagas el importe del encargo más un ${Math.round(COMISION * 100)} % de gestión. El estudiante recibe el importe completo.`],
  ["¿Puedo cambiar de plan?", "Sí, en cualquier momento. Los planes se suman: puedes publicar retos gratis y contratar cuando encuentres a alguien."],
];

function Precios() {
  const { candidato } = Route.useSearch();
  const cand = candidato ? candidatoById(candidato) : undefined;
  const planes: { id: Plan; nombre: string; precio: string; nota: string; items: string[]; destacado?: boolean; cta: string }[] = [
    { id: "gratis", nombre: "Reto gratis", precio: formatEuros(0, 0), nota: "para siempre", items: ["Retos M1 ilimitados", "Rúbrica estándar", "Ranking con IA"], cta: "Empezar gratis" },
    { id: "encargos", nombre: "Encargos", precio: `${Math.round(COMISION * 100)} %`, nota: "del encargo", items: ["Encargos pagados M2 y M3", "Gestión del pago al estudiante", "Feedback y segunda versión"], destacado: true, cta: "Elegir Encargos" },
    { id: "contratacion", nombre: "Contratación", precio: formatEuros(FEE_CONTRATACION, 0), nota: "solo si contratas", items: ["Defensa en vivo con finalistas", "Perfil completo del candidato", "Gestión del alta"], cta: cand ? `Contratar a ${cand.nombre}` : "Elegir Contratación" },
  ];
  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Pagas cuando obtienes valor</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">Una agencia de selección cobra entre el 15 % y el 25 % del salario anual.</p>
      {cand && <p className="mt-4 inline-flex rounded-lg bg-primary-soft px-3 py-2 text-sm font-medium text-secondary-foreground">Candidato elegido: {cand.nombre} · {cand.estudios}</p>}
      <div className="mt-8 grid gap-4 md:grid-cols-3 md:items-stretch">
        {planes.map((p) => (
          <Card key={p.id} className={cn("relative flex flex-col", p.destacado && "border-primary md:-translate-y-4 md:shadow-lift")}>
            {p.destacado && <span aria-hidden className="pointer-events-none absolute -inset-px rounded-[inherit] shadow-glow [animation:glow-pulse_2.4s_ease-in-out_infinite]" />}
            {p.destacado && <span className="mb-3 self-start rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">El más elegido</span>}
            <h2 className="font-display text-xl font-semibold">{p.nombre}</h2>
            <p className="mt-3"><span className="font-display text-4xl font-bold">{p.precio}</span> <span className="text-sm text-muted-foreground">{p.nota}</span></p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm">{p.items.map((i) => <li key={i} className="flex gap-2"><Check size={20} aria-hidden className="shrink-0 text-success" />{i}</li>)}</ul>
            <Link to="/alta" search={{ plan: p.id, ...(cand && p.id === "contratacion" ? { candidato: cand.id } : {}) }} className={buttonClass(p.destacado || (cand && p.id === "contratacion") ? "primary" : "secondary", "mt-6 w-full")}>{p.cta}</Link>
          </Card>
        ))}
      </div>

      <Calculadora />

      <h2 className="mt-14 text-2xl font-bold">Preguntas frecuentes</h2>
      <div className="mt-4 space-y-3">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group rounded-xl border border-border bg-card">
            <summary className="flex min-h-14 cursor-pointer items-center px-5 font-semibold">{q}</summary>
            <p className="px-5 pb-5 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>

      <Card className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        <GraduationCap size={20} aria-hidden className="shrink-0 text-primary" />
        <p className="flex-1 text-sm"><strong>Universidades:</strong> licencia para su servicio de empleo.</p>
        <a href="mailto:universidades@firstproof.example" className={buttonClass("secondary")}>Contactar</a>
      </Card>
    </Container>
  );
}

function Calculadora() {
  const [salario, setSalario] = useState(24000);
  const min = salario * 0.15, max = salario * 0.25;
  const barras = [
    { l: "Agencia (25 %)", v: max, cls: "bg-area-operaciones" },
    { l: "Agencia (15 %)", v: min, cls: "bg-area-operaciones/60" },
    { l: "firstProof", v: FEE_CONTRATACION, cls: "bg-primary" },
  ];
  return (
    <section className="mt-14 rounded-xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <h2 className="text-2xl font-bold">¿Cuánto ahorras?</h2>
      <div className="mt-6 grid gap-8 lg:grid-cols-[320px_1fr] lg:items-center">
        <div>
          <label htmlFor="salario" className="text-sm font-medium">Salario anual del puesto</label>
          <p className="mt-1 font-display text-4xl font-bold tabular-nums">{formatEuros(salario, 0)}</p>
          <input id="salario" type="range" min={18000} max={35000} step={500} value={salario} onChange={(e) => setSalario(Number(e.target.value))}
            className="mt-4 h-11 w-full cursor-pointer accent-primary" />
          <div className="flex justify-between text-xs text-muted-foreground"><span>{formatEuros(18000, 0)}</span><span>{formatEuros(35000, 0)}</span></div>
          <p className="mt-6 rounded-lg bg-verified px-4 py-3 text-sm font-semibold text-verified-foreground">Ahorras entre {formatEuros(min - FEE_CONTRATACION, 0)} y {formatEuros(max - FEE_CONTRATACION, 0)}</p>
        </div>
        <ul className="space-y-4">
          {barras.map((b) => (
            <li key={b.l}>
              <div className="mb-1.5 flex justify-between text-sm"><span className="font-medium">{b.l}</span><span className="font-semibold tabular-nums">{formatEuros(b.v, 0)}</span></div>
              <div className="h-8 overflow-hidden rounded-lg bg-muted">
                <motion.div className={cn("h-full w-full origin-left rounded-lg", b.cls)} initial={{ scaleX: 0 }} whileInView={{ scaleX: b.v / (35000 * 0.25) }} animate={{ scaleX: b.v / (35000 * 0.25) }} viewport={{ once: true }} transition={{ duration: 0.4, ease: "easeOut" }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
