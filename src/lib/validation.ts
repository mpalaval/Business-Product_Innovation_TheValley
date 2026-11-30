export const emailValido = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());
/** University e-mails usually end in .es or .edu; others only get a warning. */
export const emailUniversitario = (e: string) => /\.(es|edu)$/i.test(e.trim());

/** Spanish CIF: organisation letter, 7 digits, control digit or letter, with checksum. */
export function cifValido(raw: string): boolean {
  const cif = raw.toUpperCase().replace(/[\s-]/g, "");
  const m = /^([ABCDEFGHJNPQRSUVW])(\d{7})([0-9A-J])$/.exec(cif);
  if (!m) return false;
  const [, letra = "", nums = "", control = ""] = m;
  let suma = 0;
  for (let i = 0; i < 7; i++) {
    const d = Number(nums[i]);
    if (i % 2 === 0) { const x = d * 2; suma += Math.floor(x / 10) + (x % 10); } else suma += d;
  }
  const dig = (10 - (suma % 10)) % 10;
  const letraCtrl = "JABCDEFGHI"[dig] ?? "";
  if ("PQRSNW".includes(letra)) return control === letraCtrl;
  if ("ABEH".includes(letra)) return control === String(dig);
  return control === String(dig) || control === letraCtrl;
}

export const soloDigitos = (s: string) => s.replace(/\D/g, "");
export const formatTarjeta = (s: string) => soloDigitos(s).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
export const formatCaducidad = (s: string) => {
  const d = soloDigitos(s).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
export function caducidadValida(v: string, hoy = new Date()): boolean {
  const m = /^(\d{2})\/(\d{2})$/.exec(v);
  if (!m) return false;
  const mes = Number(m[1]), anio = 2000 + Number(m[2]);
  if (mes < 1 || mes > 12) return false;
  return anio > hoy.getFullYear() || (anio === hoy.getFullYear() && mes >= hoy.getMonth() + 1);
}
