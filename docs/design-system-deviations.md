# Design system deviations · for the design team and PRIZM maintainers

Sera is built on PRIZM 4.0, Enterprise light. This file lists every place Sera departs from PRIZM, and every PRIZM issue found while building. **Any new departure gets an entry here in the same pull request.** Each entry says what changed, why PRIZM could not cover it, and what would let Sera return to stock PRIZM.

| ID | Departure | Status | Ask of PRIZM |
|---|---|---|---|
| SD-01 | Pressure category colours | In use (Sera-only tokens) | A categorical colour scale |
| SD-02 | Stepper component built in Sera | In use | Consider a Stepper primitive |
| SD-03 | `Alert` given `className="w-auto"` in the footer | Retired (spec v0.2: footer blockers are red TaskChips) | None |
| SD-04 | APP-6 affiliation colours for the scene map | Not yet decided (Stage 4) | Likely part of the same scale as SD-01 |
| SD-05 | Outline button line darkened to about 3:1 | In use (one variable, one class) | Raise `--color-border` for outline controls, or add a control-border token |
| SD-06 | Proposed / undone-task, error and selected tints; `TaskChip` built in Sera | In use | Status tint tokens (`warning-subtle`, `danger-subtle`, `accent-subtle`); a clickable status chip |
| SD-07 | Synchronisation matrix (`MatrixGrid`) built in Sera | In use (Stage 6) | A grid / board primitive with drop targets, or drag-and-drop guidance for Table |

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

### Fix (4 December): mix in OKLab, not OKLCH
The fills were first written as `color-mix(in oklch, <hue> N%, oklch(100% 0 0))`. In OKLCH the white's hue (0) is interpolated with the category hue, so the tints drifted toward pink and orange (amber at 45% rendered at hue 32, green at 35% at hue 52). The checks above assumed the hue is kept. All Sera mixes now use `in oklab`, which keeps the hue and matches the computed values and contrast figures. Worth knowing for any PRIZM tint built the same way.

### Spec v0.2 change (4 December review)
Event cards no longer use the fill. Pressure shows as a **4px left edge** (`border-l-4 border-pressure-*-edge`), keyed by a pressure legend on the same screen; the fill stays only in the legend swatch. The edge colours are the dark steps above (4.9–7.3:1 against white), so the edge alone meets WCAG 1.4.11. The pressure name stays in text on every card. No unexplained colour squares.

## SD-02 · Stepper built in Sera

**File:** `src/components/sera/stepper.tsx`. Eight stages with done, current, upcoming (not a link) and needs-review ("!") states.
**PRIZM components checked:** Breadcrumb (location trail, no done or review states), Tabs (view switching; PRIZM guidance caps tabs at 7), Navigation Menu (site flyouts), Progress (one bar, no named stages). None fit.
**Styling:** semantic tokens only. **Ask:** a PRIZM Stepper primitive; ORMR UX 2.0 ships one (`ProgressStepper`) with completed, active, incomplete and pending states, which could be a reference.

v0.2 restyle: current = accent ring with number, done = filled `fg` circle with a tick, needs review = amber "!" (to check; red is kept for errors). Short labels from the boards ("Participants", "Review & handover") so the eight stages fit at 1440 px.

## SD-03 · Alert width in the footer (retired)

Spec v0.2 replaced the blocked-Continue Alert with a red `TaskChip` (SD-06) beside the disabled Continue. No Alert override remains.

## SD-04 · APP-6 affiliation colours (open)

The Stage 4 scene map shows units in NATO APP-6 frames: friend, hostile, neutral, unknown. These need fills that PRIZM does not have. To be decided when Stage 4 is built, with the open question on what a dashed outline means. Will follow SD-01's construction unless a PRIZM scale exists by then.

## SD-05 · Outline button line

**Files:** `src/styles/sera-states.css` (`--sera-button-line`), `src/styles/globals.css` (`--color-button-line`), `src/components/ui/button.tsx` (outline variant: `border-button-line` instead of `border-border`). The only edit to a copied PRIZM component.
**Why:** PRIZM's outline variant draws its 1px line in `--color-border` (slate-200), **1.18:1** against the Enterprise light page background. Back, Accept, Edit and other secondary buttons are identified by that line alone, which fails WCAG 2.1 · 1.4.11 non-text contrast (3:1). Spec v0.2 §2 sets the line to `color-mix(in srgb, var(--color-fg-subtle) 70%, var(--color-border-strong))`: **3.07:1** on `bg`, 3.20:1 on `surface` (computed from the baseline values).
**Ask:** a token change in PRIZM (raise the outline-control border, or add a `--color-border-control`), then delete SD-05.

## SD-06 · Proposed, undone-task and error tints; TaskChip

**Files:** `src/styles/sera-states.css`, `src/components/sera/task-chip.tsx`.
**Why:** spec v0.2 gives one look to everything not yet done: Sera's proposed cards (objectives, events, rules), undone task areas (unsorted cards, unplaced events) and the footer chips that link to them. Errors share the shape in red. PRIZM has the status hues (`warning`, `danger`) but no tint tokens: its own Badge and Alert use raw oklch tints (see PRIZM issues below).

| Use | Classes | Fill | Edge and text | Edge vs fill | Text vs fill |
|---|---|---|---|---|---|
| Proposed by Sera, undone task, task chip | `bg-proposed border-dashed border-warning text-warning` | amber-500 at 10% with surface (`#fff6ea`) | `--color-warning` (amber-700) | 4.7:1 | 4.7:1 |
| Error chip, blocked row | `bg-danger-tint border-danger text-danger` | red-500 at 10% with surface (`#ffedeb`) | `--color-danger` (red-700) | 5.7:1 | 5.7:1 |
| Drop target under a drag (Stage 6) | `bg-selected` with a dashed `outline-accent` | accent at 10% with surface | `--color-accent` outline | as PRIZM focus | text stays `text-fg` |

Amber-600 was tried for the dashed edge to match the board's lighter orange; it gives 2.98:1 against the tint, just under 1.4.11, so the semantic `warning` token is used instead.
**TaskChip, components checked:** Badge (a `span`, not interactive), Button (no dashed or tinted variant), Alert (block message, not a link). A chip with a destination is a button that scrolls to and focuses its anchor (hash routing owns `location.hash`, so no `href="#…"`); a chip without one is plain status text with no border, because a bordered pill is always clickable (v0.2 §2).
**Ask:** `warning-subtle` / `danger-subtle` tint tokens (which would also fix Badge and Alert), and a clickable status chip.

**Selected tint (Stage 6).** `--sera-selected-bg` (`bg-selected`) marks the round cell an event will land in while it is dragged over. It is the accent at 10%, always paired with a dashed accent outline, so the target is not carried by the fill alone. The event open in the inspector uses the accent ring only (`ring-2 ring-accent`), no fill, per SD-01 risk 2.

## SD-07 · Synchronisation matrix built in Sera

**Where:** Stage 6 "Lay out the rounds" (Matrix tab). **Files:** `src/features/play/matrix-grid.tsx`, `event-card.tsx`, `side-panels.tsx` (tray drop target).
**PRIZM components checked:**
- **Table** (`components/ui/table.tsx`): a styled data table for rows of records. It has no drop targets, no per-column controls (the round header's −/+ minutes) and no column-spanning cells for the breaks and debrief. It is used as-is for the Details table on the same screen.
- **Card**: used inside the grid for each event; it is the cell content, not the grid.
- **Tabs**: used as-is for Matrix · List.
- No PRIZM grid, board, kanban or drag-and-drop primitive exists (llms.txt and `lib/components-api.ts` searched for "grid", "board", "drag", "drop", "kanban", "sortable").

**What Sera does:** a native `<table>` with semantic tokens only, PRIZM `Badge` for status and tags, PRIZM `Button` (`outline`, `icon`) for the round −/+, PRIZM `Select` in the inspector. Drag uses the HTML drag-and-drop API; the **keyboard and screen-reader path is the List view and the inspector's Round select**, which do everything a drag does (WCAG 2.5.7 Dragging Movements). Facilitator cells in non-round blocks use `bg-fg text-bg` (board style), PRIZM semantic tokens.
**Ask:** a PRIZM grid or board primitive with accessible drop targets, or drag-and-drop guidance for Table. Sera would keep the rules (`src/rules/matrix-issues.ts`) and swap the view.

---

## PRIZM issues found (for maintainers)

Found while copying components; the PRIZM clone is read-only to Sera, so none were changed.

| Where | Issue |
|---|---|
| `lib/components-api.ts` vs `components/ui/text.tsx` | API documents `Text tone="fg \| muted \| subtle \| accent \| danger"` and `size="base"`; the source has `variant="default \| muted \| subtle"` and `size="md"`. Code written from the API docs will not type-check. |
| `llms/empty-state.md` vs `components/ui/empty-state.tsx` | Docs list sub-components (`EmptyStateIcon`, `EmptyStateTitle`, …); the source exports one component with `icon`, `title`, `description`, `action` props. |
| `components/ui/badge.tsx`, `components/ui/alert.tsx` | Status variants use raw oklch arbitrary values (e.g. `bg-[oklch(63.7%_0.237_25.33_/_0.15)]`) instead of tokens, against PRIZM's own rule. Correct in light mode; will not follow a theme change. |
| `components/ui/link.tsx` | Imports `next/link`. Consumers on Vite or another router must modify it when copying. |
