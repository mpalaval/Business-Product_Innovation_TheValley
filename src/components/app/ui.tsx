import { BadgeCheck } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { formatNota } from "@/lib/format";
import { NOTA_ALTA } from "@/lib/pricing";
import { TIPOS, type Area, type Tipo } from "@/data/retos";

export const btn = {
  base: "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px] px-5 text-sm font-semibold transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50",
  primary: "bg-primary text-primary-foreground hover:bg-primary-hover",
  secondary: "border border-border bg-card text-foreground hover:bg-muted",
  ghost: "text-foreground hover:bg-muted",
};
export function buttonClass(variant: "primary" | "secondary" | "ghost" = "primary", extra?: string) {
  return cn(btn.base, btn[variant], extra);
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-xl border border-border bg-card p-5 shadow-soft sm:p-6", className)}>{children}</div>;
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}>{children}</div>;
}

export function VerifiedBadge({ label = "Verificado" }: { label?: string }) {
  return (
    <span className="shimmer inline-flex items-center gap-1 rounded-full bg-verified px-2.5 py-1 text-xs font-semibold text-verified-foreground">
      <BadgeCheck size={16} aria-hidden className="relative" /> <span className="relative">{label}</span>
    </span>
  );
}

export function NotaPill({ nota, size = "md" }: { nota: number; size?: "md" | "lg" }) {
  const alta = nota >= NOTA_ALTA;
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-0.5 rounded-lg font-display font-bold",
        alta ? "bg-verified text-verified-foreground" : "bg-muted text-foreground",
        size === "lg" ? "px-3 py-1.5 text-2xl" : "px-2 py-1 text-sm",
      )}
      aria-label={`Nota ${formatNota(nota)} sobre 5`}
    >
      {formatNota(nota)}
      <span className="text-[0.65em] font-medium opacity-70">/5</span>
    </span>
  );
}

export function TipoTag({ t }: { t: Tipo }) {
  const info = TIPOS[t];
  return (
    <span className="inline-flex items-center rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
      {t} · {info.nombre} · {info.importe ? `${info.importe} €` : "gratis"}
    </span>
  );
}

export function Logo({ iniciales, logo, size = "md" }: { iniciales: string; logo?: string | undefined; size?: "md" | "lg" }) {
  const [fallo, setFallo] = useState(false);
  if (logo && !fallo) {
    return <span aria-hidden className={cn("grid shrink-0 place-items-center overflow-hidden rounded-lg border border-border bg-white", size === "lg" ? "size-14 p-2" : "size-10 p-1.5")}><img src={logo} alt="" width={64} height={64} loading="lazy" className="size-full object-contain" onError={() => setFallo(true)} /></span>;
  }
  return <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-lg bg-foreground font-display font-bold text-background", size === "lg" ? "size-14 text-lg" : "size-10 text-sm")}>{iniciales}</span>;
}

export function SkeletonBlock({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-xl bg-muted", className)} />;
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return <Card className="text-center"><p className="font-display text-lg font-semibold">{title}</p>{children && <div className="mt-2 text-sm text-muted-foreground">{children}</div>}</Card>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">{children}</span>;
}

export function SimulatedNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
      <strong className="font-semibold text-foreground">Pago simulado.</strong> {children}
    </p>
  );
}

export const inputClass =
  "min-h-11 w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary";
export const labelClass = "mb-1.5 block text-sm font-medium text-foreground";

/** Area colour classes; text colour chosen for AA contrast on each. */
export const AREA_STYLE: Record<Area, { bg: string; text: string; soft: string }> = {
  Marketing: { bg: "bg-area-marketing", text: "text-foreground", soft: "bg-area-marketing/15" },
  Datos: { bg: "bg-area-datos", text: "text-foreground", soft: "bg-area-datos/15" },
  Producto: { bg: "bg-area-producto", text: "text-primary-foreground", soft: "bg-area-producto/15" },
  Finanzas: { bg: "bg-area-finanzas", text: "text-foreground", soft: "bg-area-finanzas/15" },
  Tecnología: { bg: "bg-area-tecnologia", text: "text-foreground", soft: "bg-area-tecnologia/15" },
  Operaciones: { bg: "bg-area-operaciones", text: "text-foreground", soft: "bg-area-operaciones/15" },
};
export function AreaChip({ area }: { area: Area }) {
  const st = AREA_STYLE[area];
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", st.bg, st.text)}>{area}</span>;
}

export function AvisoMarcas({ className }: { className?: string }) {
  return <p className={cn("rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground", className)}>Los nombres y logos de empresas reales son solo ejemplos. Estas empresas no colaboran con firstProof ni han publicado estos retos.</p>;
}
