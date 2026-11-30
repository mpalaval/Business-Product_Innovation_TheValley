import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import type { Area } from "@/data/retos";
import type { Competencias } from "@/data/personas";
import { CompetenciasRadar } from "./radar";
import { AREA_STYLE, VerifiedBadge } from "./ui";
import { cn } from "@/lib/utils";

export function Credencial({ nombre, sub, universidad, areas = [], competencias, sello, className, radarHeight = 200, dark }: {
  nombre: string; sub?: string | undefined; universidad?: string | undefined; areas?: string[]; competencias?: Competencias | undefined; sello?: string | undefined; className?: string; radarHeight?: number; dark?: boolean;
}) {
  const ini = (nombre || "Tu nombre").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className={cn("relative overflow-hidden rounded-xl border p-5 shadow-lift", dark ? "border-hero-foreground/10 bg-hero-card text-hero-foreground" : "border-border bg-card", className)}>
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-soft font-semibold text-secondary-foreground">{ini}</span>
        <div className="min-w-0 flex-1">
          <p className={cn("truncate font-display text-lg font-semibold", !nombre && "opacity-50")}>{nombre || "Tu nombre"}</p>
          {sub !== undefined && <p className={cn("truncate text-sm", dark ? "text-hero-muted" : "text-muted-foreground")}>{sub || "Curso"}</p>}
        </div>
        <VerifiedBadge />
      </div>
      {universidad !== undefined && (
        <p className={cn("mt-3 flex items-center gap-1.5 text-sm", dark ? "text-hero-muted" : "text-muted-foreground", !universidad && "opacity-60")}>
          <GraduationCap size={20} aria-hidden className="shrink-0" /> {universidad || "Tu universidad"}
        </p>
      )}
      {areas.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {areas.map((a) => { const st = AREA_STYLE[a as Area]; return (
            <motion.span key={a} layout initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", st?.bg, st?.text)}>{a}</motion.span>
          ); })}
        </div>
      )}
      {competencias && <CompetenciasRadar valores={competencias} height={radarHeight} />}
      {sello && (
        <motion.span initial={{ scale: 1.6, opacity: 0, rotate: -18 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ delay: 0.3, duration: 0.35 }}
          className="absolute right-4 bottom-4 rounded-lg border-4 border-success bg-card/80 px-3 py-1 font-display text-xl font-bold tracking-wide text-success uppercase">
          {sello}
        </motion.span>
      )}
    </div>
  );
}
