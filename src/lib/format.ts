const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];

/** 1.234,56 € — always groups thousands, unlike es-ES default. */
export function formatEuros(value: number, decimals = 2): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [int = "0", dec] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0 ? "-" : ""}${grouped}${dec ? `,${dec}` : ""} €`;
}
/** «12 dic.» */
export function formatShortDate(iso: string | Date): string {
  const d = typeof iso === "string" ? new Date(iso.length === 10 ? `${iso}T12:00:00` : iso) : iso;
  return `${d.getDate()} ${MONTHS[d.getMonth()] ?? ""}.`;
}
export const formatNota = (n: number) => n.toFixed(1).replace(".", ",");
export function formatDuracion(seg: number): string {
  const m = Math.floor(seg / 60), s = Math.round(seg % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
