import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, CreditCard, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Credencial } from "@/components/app/credencial";
import { fireConfetti } from "@/components/app/motion";
import { LUCIA } from "@/data/personas";
import { Card, Container, SimulatedNote, buttonClass, inputClass, labelClass } from "@/components/app/ui";
import { candidatoById } from "@/data/personas";
import { formatEuros, formatShortDate } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { COMISION, FEE_CONTRATACION, type Plan } from "@/lib/pricing";
import { setState, useStore } from "@/lib/store";
import { caducidadValida, cifValido, formatCaducidad, formatTarjeta, soloDigitos } from "@/lib/validation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/alta")({
  validateSearch: (s: Record<string, unknown>): { plan: Plan; candidato?: string } => ({
    plan: s["plan"] === "encargos" || s["plan"] === "contratacion" ? s["plan"] : "gratis",
    ...(typeof s["candidato"] === "string" ? { candidato: s["candidato"] } : {}),
  }),
  head: () => pageHead("Alta de empresa", "Da de alta tu empresa en firstProof. Pago simulado."),
  component: Alta,
});

const NOMBRES: Record<Plan, string> = { gratis: "Reto gratis", encargos: "Encargos", contratacion: "Contratación" };

function Alta() {
  const { plan, candidato } = Route.useSearch();
  const { empresa } = useStore();
  const cand = candidato ? candidatoById(candidato) : undefined;
  const pago = plan === "contratacion";
  const tarjetaNecesaria = plan !== "gratis";
  const [f, setF] = useState({ empresa: empresa?.empresa ?? "", cif: "", direccion: "", cp: "", ciudad: "", titular: "", numero: "", caducidad: "", cvc: "" });
  const [t, setT] = useState<Record<string, boolean>>({});
  const [estado, setEstado] = useState<"form" | "cargando" | "ok">("form");
  const [inicio] = useState(() => { const d = new Date(); d.setDate(d.getDate() + 14); return d; });

  const errs: Record<string, string | undefined> = {
    empresa: f.empresa.trim().length < 2 ? "Escribe la razón social." : undefined,
    cif: !cifValido(f.cif) ? "CIF no válido. Formato: letra, 7 números y control (ej.: B12345674)." : undefined,
    direccion: f.direccion.trim().length < 5 ? "Escribe la dirección de facturación." : undefined,
    cp: !/^\d{5}$/.test(f.cp) ? "Código postal de 5 cifras." : undefined,
    ciudad: f.ciudad.trim().length < 2 ? "Escribe la ciudad." : undefined,
    ...(tarjetaNecesaria ? {
      titular: f.titular.trim().length < 3 ? "Escribe el nombre del titular." : undefined,
      numero: soloDigitos(f.numero).length !== 16 ? "La tarjeta tiene 16 cifras." : undefined,
      caducidad: !caducidadValida(f.caducidad) ? "Fecha MM/AA no caducada." : undefined,
      cvc: !/^\d{3}$/.test(f.cvc) ? "3 cifras." : undefined,
    } : {}),
  };
  const valido = Object.values(errs).every((e) => !e);
  const err = (k: string) => (t[k] ? errs[k] : undefined);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setT(Object.fromEntries(Object.keys(errs).map((k) => [k, true])));
    if (!valido) return;
    setEstado("cargando");
    setTimeout(() => {
      setState((s) => ({ ...s, alta: { plan, ...(cand ? { candidatoId: cand.id } : {}), fecha: new Date().toISOString() } }));
      setEstado("ok");
    }, 1500);
  }

  if (estado === "ok") return <Exito plan={plan} candNombre={cand?.nombre} candEstudios={cand?.estudios} inicio={inicio} tarjeta={tarjetaNecesaria} pago={pago} />;

  const field = (k: keyof typeof f, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}, fmt?: (v: string) => string) => (
    <div>
      <label htmlFor={k} className={labelClass}>{label}</label>
      <input id={k} className={cn(inputClass, err(k) && "border-destructive")} value={f[k]} aria-invalid={!!err(k)} aria-describedby={err(k) ? `${k}-e` : undefined}
        onChange={(e) => setF({ ...f, [k]: fmt ? fmt(e.target.value) : e.target.value })} onBlur={() => setT({ ...t, [k]: true })} {...extra} />
      {err(k) && <p id={`${k}-e`} className="mt-1.5 text-sm text-destructive">{err(k)}</p>}
    </div>
  );

  return (
    <Container className="py-10 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Alta de empresa</h1>
      <form onSubmit={submit} noValidate className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card className="space-y-4">
            <h2 className="font-display text-lg font-semibold">Datos de facturación</h2>
            {field("empresa", "Razón social", { autoComplete: "organization" })}
            {field("cif", "CIF", { placeholder: "B12345674", autoCapitalize: "characters" }, (v) => v.toUpperCase())}
            {field("direccion", "Dirección", { autoComplete: "street-address" })}
            <div className="grid gap-4 sm:grid-cols-[140px_1fr]">{field("cp", "Código postal", { inputMode: "numeric", autoComplete: "postal-code" }, (v) => soloDigitos(v).slice(0, 5))}{field("ciudad", "Ciudad", { autoComplete: "address-level2" })}</div>
          </Card>
          {tarjetaNecesaria ? (
            <Card className="space-y-4">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold"><CreditCard size={20} aria-hidden /> Tarjeta</h2>
              <SimulatedNote>Pago simulado: no se cobra nada. Puedes usar 4242 4242 4242 4242.</SimulatedNote>
              <TarjetaVisual numero={f.numero} titular={f.titular} caducidad={f.caducidad} />
              {field("titular", "Titular", { autoComplete: "cc-name" })}
              {field("numero", "Número de tarjeta", { inputMode: "numeric", autoComplete: "cc-number", placeholder: "0000 0000 0000 0000" }, formatTarjeta)}
              <div className="grid grid-cols-2 gap-4">{field("caducidad", "Caducidad", { inputMode: "numeric", autoComplete: "cc-exp", placeholder: "MM/AA" }, formatCaducidad)}{field("cvc", "CVC", { inputMode: "numeric", autoComplete: "cc-csc", placeholder: "123" }, (v) => soloDigitos(v).slice(0, 3))}</div>
            </Card>
          ) : <Card><p className="text-sm text-muted-foreground">El plan Reto gratis no necesita tarjeta. Solo confirma el alta.</p></Card>}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="space-y-4">
            <h2 className="font-display text-lg font-semibold">Resumen</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Plan</dt><dd className="font-semibold">{NOMBRES[plan]}</dd></div>
              {cand && <div className="flex justify-between gap-3"><dt className="text-muted-foreground">Candidato</dt><dd className="text-right font-semibold">{cand.nombre} · {cand.estudios}</dd></div>}
              <div className="flex justify-between gap-3 border-t border-border pt-3 text-base"><dt className="font-semibold">{plan === "encargos" ? "Comisión" : "Hoy pagas"}</dt>
                <dd className="font-display text-xl font-bold">{plan === "gratis" ? formatEuros(0) : plan === "encargos" ? `${Math.round(COMISION * 100)} % por encargo` : formatEuros(FEE_CONTRATACION)}</dd></div>
            </dl>
            {plan === "encargos" && <p className="text-xs text-muted-foreground">Solo se cobra al publicar un encargo pagado. La tarjeta queda guardada (simulado).</p>}
            {tarjetaNecesaria && <p className="rounded-lg bg-verified px-3 py-2 text-sm font-semibold text-verified-foreground">Pago simulado: no se cobra nada</p>}
            <button type="submit" disabled={estado === "cargando"} className={buttonClass("primary", "w-full")}>
              {estado === "cargando" ? <><Loader2 size={20} aria-hidden className="animate-spin motion-reduce:animate-none" /> Procesando…</> : pago ? `Pagar ${formatEuros(FEE_CONTRATACION)} (simulado)` : tarjetaNecesaria ? "Guardar tarjeta y dar de alta" : "Confirmar alta gratis"}
            </button>
          </Card>
        </aside>
      </form>
    </Container>
  );
}

function TarjetaVisual({ numero, titular, caducidad }: { numero: string; titular: string; caducidad: string }) {
  const d = soloDigitos(numero).padEnd(16, "•");
  const grupos = [0, 4, 8, 12].map((i) => (i < 12 && soloDigitos(numero).length > i + 4 ? "••••" : d.slice(i, i + 4)));
  return (
    <div aria-hidden className="relative mx-auto aspect-[1.586] w-full max-w-[340px] overflow-hidden rounded-xl bg-hero p-5 text-hero-foreground shadow-lift">
      <div className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-primary opacity-50 blur-[60px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 size-40 rounded-full bg-verified opacity-25 blur-[60px]" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between"><span className="font-display font-bold">firstProof<span className="ml-0.5 inline-block size-1.5 rounded-full bg-verified" /></span><span className="h-7 w-10 rounded-md bg-verified/80" /></div>
        <p className="font-display text-xl tracking-[0.12em] tabular-nums sm:text-2xl">{grupos.join(" ")}</p>
        <div className="flex items-end justify-between gap-3 text-xs">
          <div className="min-w-0"><p className="text-hero-muted">Titular</p><p className="truncate text-sm font-semibold uppercase">{titular || "Nombre Apellido"}</p></div>
          <div className="text-right"><p className="text-hero-muted">Caduca</p><p className="text-sm font-semibold tabular-nums">{caducidad || "MM/AA"}</p></div>
        </div>
      </div>
    </div>
  );
}

function Exito({ plan, candNombre, candEstudios, inicio, tarjeta, pago }: { plan: Plan; candNombre?: string | undefined; candEstudios?: string | undefined; inicio: Date; tarjeta: boolean; pago: boolean }) {
  useEffect(() => { fireConfetti(); }, []);
  const contratado = pago && candNombre;
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-hero text-hero-foreground">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/4 size-[32rem] rounded-full bg-primary opacity-35 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute right-0 -bottom-40 size-[26rem] rounded-full bg-verified opacity-20 blur-[120px]" />
      <Container className="relative grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
        <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <CheckCircle2 size={40} aria-hidden className="text-verified" />
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
            {contratado ? `Contratación confirmada: ${candNombre} empieza el ${formatShortDate(inicio)}` : `Alta confirmada con el plan ${NOMBRES[plan]}`}
          </h1>
          <p className="mt-4 text-lg text-hero-muted">{tarjeta ? "Pago simulado: no se ha cobrado nada." : "No hemos pedido tarjeta: el plan es gratis."}</p>
          <Link to="/empresa/evaluar" className={buttonClass("primary", "mt-8 min-h-12 px-6 text-base")}>Volver al panel</Link>
        </motion.div>
        {contratado && (
          <motion.div initial={{ y: 24, opacity: 0, rotate: -2 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ delay: 0.15, duration: 0.4 }} className="mx-auto w-full max-w-[400px]">
            <Credencial nombre={candNombre ?? LUCIA.nombre} sub={candNombre === LUCIA.nombre ? `${LUCIA.curso} ${LUCIA.carrera}` : candEstudios} competencias={candNombre === LUCIA.nombre ? LUCIA.competencias : undefined} sello={["Lucía M.", "Marta L.", "Aitana G."].includes(candNombre ?? "") ? "Contratada" : "Contratado"} radarHeight={200} />
            <p className="mt-3 text-center text-sm text-hero-muted">Empieza el {formatShortDate(inicio)}</p>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
