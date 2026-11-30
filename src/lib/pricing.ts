export const COMISION = 0.2;
export const FEE_CONTRATACION = 600;
export const NOTA_ALTA = 4.0;

export type Plan = "gratis" | "encargos" | "contratacion";

/** What the company pays for a paid encargo. The student always receives the full importe. */
export function costeEncargo(importe: number) {
  const comision = Math.round(importe * COMISION * 100) / 100;
  return { importe, comision, total: importe + comision };
}

/** Rubric grade on a 1-5 scale: mean of the criteria, one decimal. */
export function notaRubrica(puntos: number[]): number {
  if (puntos.length === 0) return 0;
  return Math.round((puntos.reduce((s, p) => s + p, 0) / puntos.length) * 10) / 10;
}

/** Each version 2 raises Aprendizaje by 0.2, capped at 5. */
export function subirAprendizaje(valor: number): number {
  return Math.min(5, Math.round((valor + 0.2) * 10) / 10);
}
