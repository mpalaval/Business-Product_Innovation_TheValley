import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { useReducedMotion } from "framer-motion";
import { COMPETENCIAS_LABEL, type Competencias } from "@/data/personas";
import { formatNota } from "@/lib/format";
import { useHydrated } from "@/lib/store";

export function CompetenciasRadar({ valores, height = 260 }: { valores: Competencias; height?: number }) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  const data = (Object.keys(COMPETENCIAS_LABEL) as (keyof Competencias)[]).map((k) => ({ k: COMPETENCIAS_LABEL[k], v: valores[k] }));
  const label = data.map((d) => `${d.k} ${formatNota(d.v)}`).join(", ");
  return (
    <div style={{ height }} role="img" aria-label={`Competencias sobre 5: ${label}`}>
      {hydrated && (
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="62%" margin={{ top: 8, right: 24, bottom: 8, left: 24 }}>
            <PolarGrid stroke="var(--color-border)" />
            <PolarAngleAxis dataKey="k" tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }} />
            <PolarRadiusAxis domain={[0, 5]} tick={false} axisLine={false} />
            <Radar dataKey="v" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.18} strokeWidth={2} isAnimationActive={!reduce} animationDuration={900} />
          </RadarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
