# Sera · rules for Claude Code

## Product
Sera: guided wargame-design tool for military instructors. v1 = design tool, blank game to handover pack.
Read docs/sera-build-spec.md (v0.2) before any change; docs/sera-changes-2026-12-04.md lists what changed from v0.1. It is the source of truth for screens, data model, AI calls and rules.
Before building a screen, read its notes and PNG in docs/screens/ (entry, exit, states, reads, writes, open questions). Deck text: docs/deck/deck-text.md.

## PRIZM
- Zone: Enterprise. Mode: light. Pack: none. No liquid glass.
- `<html data-zone="enterprise" data-mode="light">`
- PRIZM clone at ../prizm is read-only reference. Copy components and tokens into src/; never import from ../prizm.
- Reuse before building: search PRIZM by function (llms.txt, lib/components-api.ts) first. If a component fits, use it as-is (props and variants only). If nothing fits, stop and say which components were checked and why they don't fit. Then build it in src/components/sera/.
- Planned PRIZM components (Number Input, Toggle Group, Date Picker, Tree, Accordion, Scroll Area) don't exist yet. Don't present them as PRIZM.
- Semantic tokens only (bg-surface, text-fg-muted, border-border, bg-accent). No raw Tailwind colours, no hex in components. Missing token = raise it, don't invent it.
- Any departure from PRIZM (new token, Sera-built component, override) gets an entry in docs/design-system-deviations.md in the same PR. Pressure colours: bg-pressure-* / border-pressure-*-edge (SD-01), always with the pressure name in text.
- Errors and blocked states: PRIZM Alert variant="danger" (block) or FieldError (under a field); Badge/Button variant="danger" for chips and destructive actions. Never a raw red.
- Accent is for actions and focus only. Status uses status hues with a label: Confirmed = success, Proposed = warning, Error / Needs a choice = danger, Sourced = info, Not yet set / Unresolved = outline.
- Type: Inter and JetBrains Mono only, Tailwind default scale. Spacing on the 4px grid. Controls 36px; primary page actions 44px.
- Icons: lucide-react, stroke-width 1.5.
- Air-gap: no external URLs (no Google Fonts, CDNs, remote images, analytics). Fonts in public/fonts/.

## Copy
- British English in UI text; code identifiers stay American.
- Plain-language labels. No topic codes (no "O1", "R2").
- No pronouns anywhere in the UI: labels, buttons, prompts, help text. Help bar = "Show examples · Recommend one · Rephrase".
- Buttons name the action ("Continue to roles", "Fix ↗").
- No "Accept all", no "Next: …" text, no ellipses in headings or column headers, no stage label above the h1.

## Product conventions
- Every answer is a Field<T> with status: empty | proposed | confirmed | unresolved, plus source and reason.
- Only an instructor action confirms. AI output always lands as Proposed with a reason.
- All AI goes through the SeraAI interface (src/ai/). Default VITE_AI_MODE=canned. Never call a model from a component.
- Deterministic checks (topic check, matrix conflicts, time budget, ripple) live in src/rules/ with unit tests. They are not AI.
- Continue confirms the Proposed answers (Fields) on the page being left, never generated items (src/rules/confirm-on-continue.ts, docs/decisions/0004), with the count shown in the footer first. Continue is blocked only by errors (empty training need, rounds over session time). A new screen must add its Fields to SCREENS in that file.
- Accept is a neutral toggle ("✓ Accepted" when selected). Nothing generated is accepted by default.
- Any action that fixes a problem is labelled "Fix ↗" (amber to check, red to unblock).
- Proposed item cards: orange fill + dashed orange outline. Undone tasks and their footer chips: same style. Errors: red.
- Outline buttons use var(--sera-button-line) (fg-subtle 70% + border-strong), not --color-border.
- game.mode is guided | direct; the header shows a Guided · Direct switch.
- Seeds: src/seed/gulf-1990.ts (Trial 1 run 2) and src/seed/empty.ts. Every screen must work with both.

## Workflow
- Build order: model + store → AppShell → Start screen → Stage 6 matrix → Stages 1–3 → Stage 4 → 5 → 7 → 8 → ripple review table.
- One branch per stage or shared component; small PRs.
- If a decision changes, update docs/sera-build-spec.md in the same PR.
