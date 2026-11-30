<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- No backend: app state lives in `src/lib/store.ts` (useSyncExternalStore + localStorage, hydrated once in __root useEffect). Why: class prototype with no Cloud/auth/payments.
- Business rules (fees, rubric grade, Aprendizaje bump) live in `src/lib/pricing.ts`, form rules (CIF, card, email) in `src/lib/validation.ts`; tests in `src/test/pricing.test.ts`. Why: single source for prices and checks.
- Sample companies are real brands with logos stored as project assets in `src/assets/logos` plus an `AvisoMarcas` disclaimer on retos and evaluation; people stay fictional with generated photos in `src/assets/personas`. Why: user request, avoid implied endorsement.
- Sample data (retos, rubric, candidates, universities) lives in `src/data/`. Why: coherent demo data across screens; footer «Reiniciar demo» restores it.
- Submission grading is simulated: `tickCorrecciones` in __root runs every second and grades after 8 s. Why: demo needs a visible state change without a backend.
- Money and dates go through `src/lib/format.ts`. Why: es-ES Intl does not group 4-digit numbers.
- Shared UI primitives (buttons, cards, badges) in `src/components/app/ui.tsx`; lime `verified` token only for verified badges and high grades.
- Motion helpers (Counter, Ring, confetti) in `src/components/app/motion.tsx`; credential card in `credencial.tsx`. Animate only transform/opacity, 150-600 ms, respect reduced motion. Why: visual direction v2.
- Area colours come from `AREA_STYLE` in `ui.tsx` (tokens `--area-*`). Why: one map keeps text contrast per area consistent.
