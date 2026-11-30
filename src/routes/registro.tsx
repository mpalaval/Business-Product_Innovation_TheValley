import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Card, Container, Logo, buttonClass, inputClass, labelClass, AREA_STYLE } from "@/components/app/ui";
import { Credencial } from "@/components/app/credencial";
import { motion } from "framer-motion";
import type { Area } from "@/data/retos";
import { AREAS } from "@/data/retos";
import { CURSOS, SECTORES, TAMANOS, UNIVERSIDADES } from "@/data/personas";
import { pageHead } from "@/lib/head";
import { setState, type Rol } from "@/lib/store";
import { emailUniversitario, emailValido } from "@/lib/validation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/registro")({
  validateSearch: (s: Record<string, unknown>): { rol?: Rol } => (s["rol"] === "empresa" || s["rol"] === "estudiante" ? { rol: s["rol"] } : {}),
  head: () => pageHead("Crea tu cuenta", "Regístrate como estudiante o como empresa en firstProof."),
  component: Registro,
});

function Field({ id, label, error, warning, children }: { id: string; label: string; error?: string | undefined; warning?: string | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      {children}
      {error ? <p id={`${id}-msg`} className="mt-1.5 text-sm text-destructive">{error}</p>
        : warning ? <p id={`${id}-msg`} className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground"><AlertTriangle size={16} aria-hidden /> {warning}</p> : null}
    </div>
  );
}

function Registro() {
  const { rol = "estudiante" } = Route.useSearch();
  const navigate = useNavigate();
  return (
    <Container className="py-10 sm:py-14">
      <div className="max-w-[560px]">
      <h1 className="text-3xl font-bold sm:text-4xl">Crea tu cuenta</h1>
      <p className="mt-2 text-muted-foreground">Es una demo: los datos solo se guardan en este navegador.</p>
      <div role="tablist" aria-label="Tipo de cuenta" className="mt-6 grid max-w-[560px] grid-cols-2 rounded-lg border border-border bg-card p-1">
        {(["estudiante", "empresa"] as Rol[]).map((r) => (
          <button key={r} role="tab" aria-selected={rol === r} onClick={() => navigate({ to: "/registro", search: { rol: r }, replace: true })}
            className={cn("min-h-11 rounded-md text-sm font-semibold transition-colors", rol === r ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}>
            {r === "estudiante" ? "Estudiante" : "Empresa"}
          </button>
        ))}
      </div>
      </div>
      <div className="mt-4">{rol === "estudiante" ? <FormEstudiante /> : <FormEmpresa />}</div>
    </Container>
  );
}

function Split({ preview, children }: { preview: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,560px)_1fr] lg:gap-12">
      <Card>{children}</Card>
      <div>
        <div className="lg:sticky lg:top-24">
          <p className="mb-3 text-sm font-semibold text-muted-foreground">Vista previa en vivo</p>
          <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative rounded-xl bg-hero p-6 sm:p-10">
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"><div className="absolute -top-20 -right-20 size-72 rounded-full bg-primary opacity-40 blur-[90px]" /></div>
            <div className="relative mx-auto max-w-[380px]">{preview}</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function useTouched() {
  const [t, setT] = useState<Record<string, boolean>>({});
  return { t, touch: (k: string) => () => setT((p) => ({ ...p, [k]: true })) };
}

function FormEstudiante() {
  const navigate = useNavigate();
  const [f, setF] = useState({ nombre: "", email: "", universidad: "", curso: "" });
  const [areas, setAreas] = useState<string[]>([]);
  const { t, touch } = useTouched();
  const errs = {
    nombre: f.nombre.trim().length < 2 ? "Escribe tu nombre." : undefined,
    email: !emailValido(f.email) ? "Escribe un email válido." : undefined,
    universidad: !f.universidad ? "Elige tu universidad." : undefined,
    curso: !f.curso ? "Elige tu curso." : undefined,
    areas: areas.length === 0 ? "Elige al menos un área." : undefined,
  };
  const valido = Object.values(errs).every((e) => !e);
  const aviso = emailValido(f.email) && !emailUniversitario(f.email) ? "¿Seguro que es tu email universitario? Suelen terminar en .es o .edu." : undefined;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valido) return;
    setState((s) => ({ ...s, rol: "estudiante", estudiante: { ...f, nombre: f.nombre.trim(), areas } }));
    toast.success(`Bienvenida a firstProof, ${f.nombre.trim().split(" ")[0]}`);
    void navigate({ to: "/retos" });
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <Split preview={<Credencial nombre={f.nombre.trim()} sub={f.curso ? `${f.curso} curso` : ""} universidad={f.universidad} areas={areas} />}>
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field id="nombre" label="Nombre y apellidos" error={t["nombre"] ? errs.nombre : undefined}><input id="nombre" autoComplete="name" className={inputClass} value={f.nombre} onChange={set("nombre")} onBlur={touch("nombre")} /></Field>
      <Field id="email" label="Email universitario" error={t["email"] ? errs.email : undefined} warning={aviso}><input id="email" type="email" autoComplete="email" className={inputClass} value={f.email} onChange={set("email")} onBlur={touch("email")} placeholder="nombre@alumni.universidad.es" /></Field>
      <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
        <Field id="universidad" label="Universidad" error={t["universidad"] ? errs.universidad : undefined}>
          <select id="universidad" className={inputClass} value={f.universidad} onChange={set("universidad")} onBlur={touch("universidad")}><option value="">Elige una</option>{UNIVERSIDADES.map((u) => <option key={u}>{u}</option>)}</select>
        </Field>
        <Field id="curso" label="Curso" error={t["curso"] ? errs.curso : undefined}>
          <select id="curso" className={inputClass} value={f.curso} onChange={set("curso")} onBlur={touch("curso")}><option value="">Elige</option>{CURSOS.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
      </div>
      <fieldset>
        <legend className={labelClass}>Áreas de interés</legend>
        <div className="flex flex-wrap gap-2">
          {AREAS.map((a) => {
            const on = areas.includes(a);
            return (
              <button type="button" key={a} aria-pressed={on} onClick={() => setAreas(on ? areas.filter((x) => x !== a) : [...areas, a])}
                className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-4 text-sm font-medium transition-colors", on ? cn("border-transparent", AREA_STYLE[a as Area].bg, AREA_STYLE[a as Area].text) : "border-border bg-card text-muted-foreground hover:text-foreground")}>
                {on && <Check size={16} aria-hidden />}{a}
              </button>
            );
          })}
        </div>
      </fieldset>
      <button type="submit" disabled={!valido} className={buttonClass("primary", "w-full")}>Crear cuenta y ver retos</button>
      {!valido && <p className="text-center text-xs text-muted-foreground">Completa todos los campos para continuar.</p>}
    </form>
    </Split>
  );
}

function FormEmpresa() {
  const navigate = useNavigate();
  const [f, setF] = useState({ empresa: "", nombre: "", cargo: "", email: "", sector: "", tamano: "" });
  const { t, touch } = useTouched();
  const errs = {
    empresa: f.empresa.trim().length < 2 ? "Escribe el nombre de la empresa." : undefined,
    nombre: f.nombre.trim().length < 2 ? "Escribe tu nombre." : undefined,
    cargo: f.cargo.trim().length < 2 ? "Escribe tu cargo." : undefined,
    email: !emailValido(f.email) ? "Escribe un email válido." : undefined,
    sector: !f.sector ? "Elige un sector." : undefined,
    tamano: !f.tamano ? "Elige el tamaño." : undefined,
  };
  const valido = Object.values(errs).every((e) => !e);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valido) return;
    setState((s) => ({ ...s, rol: "empresa", empresa: f }));
    toast.success(`${f.empresa.trim()} ya está en firstProof`);
    void navigate({ to: "/empresa/evaluar" });
  }
  const inp = (k: keyof typeof f, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={k} label={label} error={t[k] ? errs[k] : undefined}><input id={k} className={inputClass} value={f[k]} onChange={set(k)} onBlur={touch(k)} {...extra} /></Field>
  );
  const ini = f.empresa.trim().split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "··";
  return (
    <Split preview={
      <div className="rounded-xl border border-border bg-card p-5 shadow-lift">
        <div className="flex items-center gap-3"><Logo iniciales={ini} size="lg" /><div className="min-w-0"><p className={cn("truncate font-display text-lg font-semibold", !f.empresa && "opacity-50")}>{f.empresa || "Tu empresa"}</p><p className="truncate text-sm text-muted-foreground">{[f.sector, f.tamano && `${f.tamano} personas`].filter(Boolean).join(" · ") || "Sector · tamaño"}</p></div></div>
        <p className="mt-4 text-sm text-muted-foreground">{f.nombre || "Tu nombre"}{f.cargo ? `, ${f.cargo}` : ""}</p>
      </div>
    }>
    <form onSubmit={submit} className="space-y-4" noValidate>
      {inp("empresa", "Nombre de la empresa", { autoComplete: "organization" })}
      <div className="grid gap-4 sm:grid-cols-2">{inp("nombre", "Tu nombre", { autoComplete: "name" })}{inp("cargo", "Tu cargo", { autoComplete: "organization-title" })}</div>
      {inp("email", "Email de trabajo", { type: "email", autoComplete: "email" })}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="sector" label="Sector" error={t["sector"] ? errs.sector : undefined}><select id="sector" className={inputClass} value={f.sector} onChange={set("sector")} onBlur={touch("sector")}><option value="">Elige uno</option>{SECTORES.map((x) => <option key={x}>{x}</option>)}</select></Field>
        <Field id="tamano" label="Tamaño" error={t["tamano"] ? errs.tamano : undefined}><select id="tamano" className={inputClass} value={f.tamano} onChange={set("tamano")} onBlur={touch("tamano")}><option value="">Elige uno</option>{TAMANOS.map((x) => <option key={x} value={x}>{x} personas</option>)}</select></Field>
      </div>
      <button type="submit" disabled={!valido} className={buttonClass("primary", "w-full")}>Crear cuenta de empresa</button>
      {!valido && <p className="text-center text-xs text-muted-foreground">Completa todos los campos para continuar.</p>}
    </form>
    </Split>
  );
}
