import { RUBRICA } from "@/data/rubrica";
import { cn } from "@/lib/utils";

export function RubricaTabla() {
  return (
    <div className="mt-5 space-y-6">
      {RUBRICA.map((c) => (
        <div key={c.id}>
          <p className="text-sm font-semibold">{c.nombre}</p>
          <ol className="mt-2 grid grid-cols-5 gap-1" aria-label={`Escala de ${c.nombre}`}>
            {c.niveles.map((n, i) => (
              <li key={i} className="min-w-0">
                <div className="h-2 rounded-full bg-primary" style={{ opacity: 0.2 + i * 0.2 }} aria-hidden />
                <p className="mt-1.5 text-xs font-semibold">{i + 1}</p>
                <p className="hidden text-xs leading-snug text-muted-foreground sm:block">{n}</p>
                <p className="sr-only sm:hidden">{n}</p>
              </li>
            ))}
          </ol>
          <p className="mt-1 text-xs text-muted-foreground sm:hidden">1: {c.niveles[0]} · 5: {c.niveles[4]}</p>
        </div>
      ))}
    </div>
  );
}

export function PuntosSelector({ criterio, valor, onChange }: { criterio: (typeof RUBRICA)[number]; valor: number; onChange: (v: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{criterio.nombre}</legend>
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((v) => (
          <label key={v} className={cn("grid min-h-11 cursor-pointer place-items-center rounded-lg border text-sm font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-primary", valor === v ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted")}>
            <input type="radio" className="sr-only" name={criterio.id} value={v} checked={valor === v} onChange={() => onChange(v)} />{v}
          </label>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground" aria-live="polite">{valor}: {criterio.niveles[valor - 1]}</p>
    </fieldset>
  );
}
