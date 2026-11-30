export type Criterio = { id: string; nombre: string; niveles: [string, string, string, string, string] };

export const RUBRICA: Criterio[] = [
  { id: "originalidad", nombre: "Originalidad", niveles: ["Repite ideas obvias", "Alguna idea poco habitual", "Ideas razonables con un giro propio", "Ideas frescas y bien enfocadas", "Ideas sorprendentes que la empresa no había considerado"] },
  { id: "viabilidad", nombre: "Viabilidad", niveles: ["No se puede aplicar", "Exige recursos que no hay", "Aplicable con esfuerzo", "Aplicable con los recursos actuales", "Se puede probar mañana con coste mínimo"] },
  { id: "cliente", nombre: "Conocimiento del cliente", niveles: ["No habla del cliente", "Supone sin datos", "Usa algún dato general", "Apoya cada idea en datos del cliente", "Aporta un dato propio que cambia la mirada"] },
  { id: "priorizacion", nombre: "Priorización", niveles: ["Sin orden", "Orden sin justificar", "Orden con un criterio", "Orden con criterio claro e impacto", "Orden con impacto, coste y primer paso"] },
];
