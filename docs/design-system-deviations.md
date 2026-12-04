# Design system deviations · for the design team and PRIZM maintainers

Sera is built on PRIZM 4.0, Enterprise light. This file lists every place Sera departs from PRIZM, and every PRIZM issue found while building. **Any new departure gets an entry here in the same pull request.** Each entry says what changed, why PRIZM could not cover it, and what would let Sera return to stock PRIZM.

| ID | Departure | Status | Ask of PRIZM |
|---|---|---|---|
| SD-01 | Pressure category colours | In use (Sera-only tokens) | A categorical colour scale |
| SD-02 | Stepper component built in Sera | In use | Consider a Stepper primitive |
| SD-03 | `Alert` given `className="w-auto"` in the footer | In use (layout only) | None; noted for completeness |
| SD-04 | APP-6 affiliation colours for the scene map | Not yet decided (Stage 4) | Likely part of the same scale as SD-01 |

---

## SD-01 · Pressure category colours

**Where:** Stage 6 synchronisation matrix (event cards, "Not placed yet" tray, legend), Stage 4 events builder.
**Files:** `src/styles/sera-categories.css`, `src/styles/globals.css` (`@theme` mapping), `src/model/pressures.ts`.

### Why PRIZM could not cover it
Events are coloured by one of five pressures so an instructor can see at a glance when each kind of pressure lands across the rounds (review of the drafts found the colour made the matrix clearer). PRIZM 4.0 has no categorical colours. Its only hues are status hues (`danger`, `warning`, `success`, `info`), which carry meaning: reusing them for categories would make a stakeholder event read as an error. The reference C3 system checked (ORMR UX 2.0, `tokens.json`) also has no pressure or category tokens; it has a 15-hue primitive palette and a documented category construction (`Label hue`), but its values belong to a different system (Open Sans, different ramps) and are not used here.

### What Sera does
Five Sera-only tokens, each built **only from PRIZM baseline steps**, using ORMR's category construction: a tint fill, a border from a dark step of the same hue, and one shared ink (`text-fg`). The sixth category, "Fixed historical update", uses existing PRIZM semantic tokens (`bg-bg-muted`, `border-fg-subtle`) and adds nothing.

| Pressure | Utility classes | Fill (from PRIZM baseline) | Border | Text contrast | Border vs white |
|---|---|---|---|---|---|
| Stakeholder disagreement | `bg-pressure-stakeholder` `border-pressure-stakeholder-edge` | red-500 at 40% with white | red-700 | 10.8:1 | 6.4:1 |
| Uncertain information | `bg-pressure-uncertain` `border-pressure-uncertain-edge` | amber-500 at 45% with white | amber-700 | 12.9:1 | 5.1:1 |
| Limited resources | `bg-pressure-resources` `border-pressure-resources-edge` | green-500 at 35% with white | green-700 | 13.7:1 | 4.9:1 |
| Competing priorities | `bg-pressure-priorities` `border-pressure-priorities-edge` | cyan-200 | cyan-800 | 14.3:1 | 7.3:1 |
| Time pressure | `bg-pressure-time` `border-pressure-time-edge` | blue-200 | blue-700 | 12.5:1 | 6.8:1 |
| Fixed historical update | `bg-bg-muted` `border-fg-subtle` | PRIZM semantic | PRIZM semantic | 16.3:1 | 4.8:1 |

Rendered comparison (whiteboard raw hex · proposed tokens · deuteranopia simulation): [`design-system/sd-01-pressure-colours.png`](design-system/sd-01-pressure-colours.png).

### Checks
- **Contrast:** text on every fill ≥ 10.8:1 (WCAG AAA); every border ≥ 4.9:1 against white (WCAG 1.4.11 needs 3:1).
- **Distinct from each other:** smallest difference between fills is ΔE 7.0 (OKLab × 100; competing priorities vs time).
- **Distinct from status:** every pressure fill is at least ΔE 7.0 from PRIZM Badge's status tints (500 step at 15%), so a pressure card does not read as a status badge. Pale tints were tried first and rejected: ΔE 2.4–3.8 from the status tints, nearly identical.
- **Colour-vision deficiency (simulated, Machado 2009):** pairs fall to ΔE 4.0 (deuteranopia) and 2.9 (protanopia). Colour is therefore **never the only carrier**: every card shows the pressure name in text, and the matrix's List view gives the same information without colour (WCAG 1.4.1).

### Risks the design team should know
1. Red, amber and green fills share hues with `danger`, `warning` and `success`. The stronger tint, dark border and dark ink separate them, but status chips must stay PRIZM `Badge` (text label) next to these cards.
2. Time pressure uses the blue hue, which is Enterprise's accent. Selection on the matrix must use the accent outline only, never a blue fill.
3. Light mode only. The tokens are not defined for Enterprise dark or C3.

### What would retire SD-01
A PRIZM categorical scale, e.g. `--prizm-color-category-1` … `-8` with fill, edge and ink for each, defined in all four themes, documented as "no state meaning". Sera would then map pressures to category slots and delete `sera-categories.css`. The same scale would likely cover SD-04.

---

## SD-02 · Stepper built in Sera

**File:** `src/components/sera/stepper.tsx`. Eight stages with done, current, upcoming (not a link) and needs-review ("!") states.
**PRIZM components checked:** Breadcrumb (location trail, no done or review states), Tabs (view switching; PRIZM guidance caps tabs at 7), Navigation Menu (site flyouts), Progress (one bar, no named stages). None fit.
**Styling:** semantic tokens only. **Ask:** a PRIZM Stepper primitive; ORMR UX 2.0 ships one (`ProgressStepper`) with completed, active, incomplete and pending states, which could be a reference.

## SD-03 · Alert width in the footer

**File:** `src/components/sera/footer-nav.tsx`. The blocked-Continue reason uses `Alert variant="danger"`, PRIZM's documented component for blocked states. Alert is full-width by default; `className="w-auto"` lets it sit beside the Continue button. Layout only; no colour or styling override.

## SD-04 · APP-6 affiliation colours (open)

The Stage 4 scene map shows units in NATO APP-6 frames: friend, hostile, neutral, unknown. These need fills that PRIZM does not have. To be decided when Stage 4 is built, with the open question on what a dashed outline means. Will follow SD-01's construction unless a PRIZM scale exists by then.

---

## PRIZM issues found (for maintainers)

Found while copying components; the PRIZM clone is read-only to Sera, so none were changed.

| Where | Issue |
|---|---|
| `lib/components-api.ts` vs `components/ui/text.tsx` | API documents `Text tone="fg \| muted \| subtle \| accent \| danger"` and `size="base"`; the source has `variant="default \| muted \| subtle"` and `size="md"`. Code written from the API docs will not type-check. |
| `llms/empty-state.md` vs `components/ui/empty-state.tsx` | Docs list sub-components (`EmptyStateIcon`, `EmptyStateTitle`, …); the source exports one component with `icon`, `title`, `description`, `action` props. |
| `components/ui/badge.tsx`, `components/ui/alert.tsx` | Status variants use raw oklch arbitrary values (e.g. `bg-[oklch(63.7%_0.237_25.33_/_0.15)]`) instead of tokens, against PRIZM's own rule. Correct in light mode; will not follow a theme change. |
| `components/ui/link.tsx` | Imports `next/link`. Consumers on Vite or another router must modify it when copying. |
