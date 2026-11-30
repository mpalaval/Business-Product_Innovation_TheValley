import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { resetDemo, setState, useStore, type Rol } from "@/lib/store";
import { Container, buttonClass } from "./ui";
import { cn } from "@/lib/utils";

const linkCls = "inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground hover:text-foreground";
const activeCls = { className: "text-foreground" };

export function Wordmark() {
  return (
    <span className="font-display text-xl font-bold tracking-tight">
      firstProof<span aria-hidden className="ml-0.5 inline-block size-2 rounded-full bg-verified align-baseline" />
    </span>
  );
}

export function SiteHeader() {
  const { rol } = useStore();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links =
    rol === "estudiante" ? (
      <>
        <Link to="/retos" className={linkCls} activeProps={activeCls} onClick={close}>Retos</Link>
        <Link to="/perfil" className={linkCls} activeProps={activeCls} onClick={close}>Mi perfil</Link>
      </>
    ) : (
      <>
        <Link to="/empresa/evaluar" className={linkCls} activeProps={activeCls} onClick={close}>Evaluar entregas</Link>
        <Link to="/precios" className={linkCls} activeProps={activeCls} onClick={close}>Precios</Link>
      </>
    );
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex min-h-11 items-center" aria-label="firstProof, inicio"><Wordmark /></Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">{links}</nav>
        <div className="flex items-center gap-2">
          <RolSwitch rol={rol} />
          <button className="grid size-11 place-items-center rounded-lg hover:bg-muted md:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>
      {open && <nav className="border-t border-border md:hidden" aria-label="Principal móvil"><Container className="flex flex-col py-2">{links}</Container></nav>}
    </header>
  );
}

function RolSwitch({ rol }: { rol: Rol }) {
  const navigate = useNavigate();
  const opts: { v: Rol; l: string }[] = [{ v: "estudiante", l: "Estudiante" }, { v: "empresa", l: "Empresa" }];
  return (
    <div role="group" aria-label="Modo demo: ver como" className="flex rounded-lg border border-border bg-card p-0.5">
      {opts.map((o) => (
        <button key={o.v} aria-pressed={rol === o.v}
          onClick={() => { if (rol === o.v) return; setState((s) => ({ ...s, rol: o.v })); void navigate({ to: o.v === "estudiante" ? "/retos" : "/empresa/evaluar" }); }}
          className={cn("min-h-10 rounded-md px-2.5 text-xs font-semibold transition-colors sm:px-3", rol === o.v ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}>
          {o.l}
        </button>
      ))}
    </div>
  );
}

export function SiteFooter() {
  const navigate = useNavigate();
  return (
    <footer className="mt-20 border-t border-border py-6">
      <Container className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-muted-foreground">Prototipo de clase · datos de ejemplo</p>
        <button className={buttonClass("ghost", "text-muted-foreground")} onClick={() => { resetDemo(); toast.success("Demo reiniciada con los datos de ejemplo"); void navigate({ to: "/" }); }}>
          <RotateCcw size={20} aria-hidden /> Reiniciar demo
        </button>
      </Container>
    </footer>
  );
}
