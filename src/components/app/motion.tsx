import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect, useRef, useState } from "react";
import { formatNota } from "@/lib/format";

/** Counts from `from` to `to` once the element is in view. */
export function Counter({ to, from = 0, decimals = 0, format, duration = 0.6 }: { to: number; from?: number; decimals?: number; format?: (n: number) => string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : from);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setV(to); return; }
    const c = animate(from, to, { duration, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
  }, [inView, to, from, reduce, duration]);
  const txt = format ? format(v) : decimals ? v.toFixed(decimals).replace(".", ",") : String(Math.round(v));
  return <span ref={ref} className="tabular-nums">{txt}</span>;
}

/** Progress ring drawn with transform-free stroke animation via pathLength. */
export function Ring({ value, size = 72, stroke = 7, className, trackClass = "stroke-muted", barClass = "stroke-verified", children, label }: {
  value: number; size?: number; stroke?: number; className?: string; trackClass?: string; barClass?: string; children?: React.ReactNode; label?: string;
}) {
  const r = (size - stroke) / 2;
  return (
    <div className={className} style={{ width: size, height: size, position: "relative" }} role={label ? "img" : undefined} aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className={trackClass} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round" className={barClass}
          initial={{ pathLength: 0 }} animate={{ pathLength: Math.max(0, Math.min(1, value)) }} transition={{ duration: 0.6, ease: "easeOut" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function NotaCounter({ nota }: { nota: number }) {
  return <Counter to={nota} decimals={1} format={(n) => formatNota(n)} />;
}

const BRAND = ["#5B3DF5", "#C6F432", "#14141A", "#EEEAFE"];
export function fireConfetti() {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void confetti({ particleCount: 110, spread: 75, origin: { y: 0.6 }, colors: BRAND, disableForReducedMotion: true });
}
