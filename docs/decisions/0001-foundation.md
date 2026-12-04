# 0001 · Foundation choices not fixed by the spec

Date: 4 December 2026 · Status: proposed (confirm in the first pull request)

## Context
The spec settles the stack (Vite, React, TypeScript, Tailwind v4, Base UI, Zustand, localStorage, static air-gapped build) but leaves routing, versions and audit scope open.

## Decisions
1. **Routing: React Router with hash routing** (`/#/g/:id/play`). The static build then opens from a file share or `file://` with no server rewrites. Route paths match spec §1.
2. **Versions pinned to PRIZM's lockfile** for everything PRIZM components touch: `@base-ui-components/react 1.0.0-rc.0`, `lucide-react 0.460.0`, `tailwind-merge 2.6.1`, `class-variance-authority 0.7.1`, `tailwindcss 4.3.0`, React 19.2.6. Copied components then behave exactly as on the PRIZM docs site.
3. **Tokens: Enterprise light only.** `baseline.css` and `enterprise-light.css` copied unchanged; the `@theme` mapping and base layer copied from PRIZM `app/globals.css`, without C3, RC3, glass or docs-site rules.
4. **Air-gap audit scans `src`, `public`, `index.html` and the built `dist`.** Error-message documentation URLs inside bundled libraries (React Router, Base UI) are allow-listed by exact prefix in `scripts/audit-airgap.ts`; anything else fails.
5. **Stepper: 8 entries over 7 stored `StageId`s.** Stages 1 and 2 share `frame` (`?step=need|objectives`). Stage 4's three pages share one stepper entry. Objectives opens once a training need exists.
6. **Open items** = every `Field` or `Tracked` item with status `proposed` or `unresolved`, counted by a deterministic walker (`src/rules/open-items.ts`). Labels come from `src/model/labels.ts`, never from raw field paths.
7. **Undo** sits in the header beside the save state and reverts the last change only. Navigation is not an undoable change.
8. **Rail defaults per page** follow the flow board: Design record on Stages 1–2 and 4 · 2; Game pack on 3 and 7; collapsed on 4 · 1, 4 · 3, 5 and 6; no rail on 8. Open items in the header links to Review.

## Consequences
Hash URLs look slightly less clean; worth it for air-gapped delivery. Raising the Base UI version later means re-checking every copied PRIZM component.
