import { useSyncExternalStore } from "react";
import { LUCIA, type Competencias } from "@/data/personas";
import type { Plan } from "./pricing";
import { notaRubrica, subirAprendizaje } from "./pricing";

export type Rol = "estudiante" | "empresa";
export type Idea = { titulo: string; descripcion: string };
export type Entrega = {
  id: string; retoId: string; ideas: Idea[]; dato: string; adjunto?: string; fecha: string;
  enviadoEn: number; estado: "correccion" | "evaluada"; version: number; puntos?: number[]; feedback?: string[]; notaAnterior?: number;
};
export type Evaluacion = { puntos: number[]; feedback: string[]; segundos: number };
export type Estudiante = { nombre: string; email: string; universidad: string; curso: string; areas: string[] };
export type EmpresaUser = { empresa: string; nombre: string; cargo: string; email: string; sector: string; tamano: string };
export type State = {
  rol: Rol; estudiante: Estudiante | null; empresa: EmpresaUser | null;
  entregas: Entrega[]; competencias: Competencias; evaluaciones: Record<string, Evaluacion>;
  alta: { plan: Plan; candidatoId?: string; fecha: string } | null;
};

const KEY = "firstproof-demo-v1";
const ev = (retoId: string, fecha: string, puntos: number[], feedback: string[]): Entrega => ({
  id: `seed-${retoId}`, retoId, fecha, enviadoEn: 0, estado: "evaluada", version: 1, puntos, feedback, dato: "Dato propio aportado en la entrega.",
  ideas: [{ titulo: "Idea 1", descripcion: "" }, { titulo: "Idea 2", descripcion: "" }, { titulo: "Idea 3", descripcion: "" }],
});
export const SEED: State = {
  rol: "estudiante", estudiante: null, empresa: null, evaluaciones: {}, alta: null,
  competencias: LUCIA.competencias,
  entregas: [
    ev("kumo-onboarding", "2026-11-24", [5, 4, 4, 5], ["La guía por fases es la mejor idea: la vamos a probar.", "El dato de las 9 entrevistas da mucha credibilidad.", "Para la próxima, estima el coste de cada mejora."]),
    ev("atlas-retrasos", "2026-11-21", [4, 4, 4, 3], ["Los tres indicadores son útiles para tráfico.", "El gráfico por franja horaria es muy claro.", "Falta decir cuál mirar primero cada mañana."]),
    ev("arce-jovenes", "2026-11-15", [5, 5, 4, 4], ["La idea del recordatorio por cumpleaños es original y barata.", "Conoces bien al público joven.", "Prioriza con un primer paso concreto."]),
  ],
};

let state: State = SEED;
let hydrated = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* sin almacenamiento */ }
}
export function setState(update: (s: State) => State) {
  state = update(state);
  persist();
  emit();
}
export function hydrateStore() {
  if (hydrated) return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...SEED, ...(JSON.parse(raw) as Partial<State>) };
  } catch { /* datos corruptos: se usan los de ejemplo */ }
  emit();
}
export const isHydrated = () => hydrated;
export function resetDemo() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith("firstproof-")).forEach((k) => localStorage.removeItem(k));
  } catch { /* nada */ }
  state = SEED;
  persist();
  emit();
}
export function useStore(): State {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => state, () => SEED);
}
export function useHydrated(): boolean {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => hydrated, () => false);
}

export const CORRECCION_MS = 8000;

/** Simulated AI + company grade, coherent with how complete the submission is. */
export function simularNota(e: Entrega): { puntos: number[]; feedback: string[] } {
  const largo = e.ideas.reduce((s, i) => s + i.descripcion.length, 0);
  const base = largo > 600 ? 4 : largo > 360 ? 3 : 3;
  const extra = e.version > 1 ? 1 : 0;
  const puntos = [base + (e.ideas[0]?.titulo.length ?? 0) % 2, base, Math.min(5, base + (e.dato.length > 80 ? 1 : 0)), base].map((p) => Math.min(5, p + extra));
  return {
    puntos,
    feedback: [
      e.version > 1 ? "Se nota que has incorporado el feedback de la primera versión." : "Las ideas responden bien al problema planteado.",
      e.dato.length > 80 ? "Tu dato propio respalda las ideas con solidez." : "El dato propio es correcto, pero podría ser más concreto.",
      "Para la siguiente, indica el primer paso y el coste de cada idea.",
    ],
  };
}

/** Called on an interval: grades submissions that have waited CORRECCION_MS. */
export function tickCorrecciones(now = Date.now()) {
  const due = state.entregas.some((e) => e.estado === "correccion" && now - e.enviadoEn >= CORRECCION_MS);
  if (!due) return false;
  setState((s) => ({
    ...s,
    entregas: s.entregas.map((e) => (e.estado === "correccion" && now - e.enviadoEn >= CORRECCION_MS ? { ...e, estado: "evaluada", ...simularNota(e) } : e)),
  }));
  return true;
}

export function enviarVersion2(id: string) {
  setState((s) => ({
    ...s,
    competencias: { ...s.competencias, aprendizaje: subirAprendizaje(s.competencias.aprendizaje) },
    entregas: s.entregas.map((e) => (e.id === id ? { ...e, ...(e.puntos ? { notaAnterior: notaRubrica(e.puntos) } : {}), version: e.version + 1, estado: "correccion", enviadoEn: Date.now(), fecha: hoyISO() } : e)),
  }));
}

export const notaEntrega = (e: Entrega) => (e.puntos ? notaRubrica(e.puntos) : undefined);
export const newId = (p: string) => `${p}${Date.now().toString(36)}`;
export const hoyISO = () => new Date().toISOString().slice(0, 10);
