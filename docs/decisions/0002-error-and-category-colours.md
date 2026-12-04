# 0002 · Error colour and category colours

Date: 4 December 2026 · Status: decided

## Error colour: use what PRIZM ships
PRIZM has one error hue, the semantic `danger` token (`text-danger`, `bg-danger`, `text-danger-fg`; red-700 in Enterprise light). It reaches the UI through:

| Need | PRIZM option |
|---|---|
| Blocked state or error message in a block | `Alert variant="danger"` (documented for "errors, failures, blocked states") |
| Validation under a field | `FieldError` (Base UI Field; shown when invalid, wired to `aria-describedby`) |
| Status chip | `Badge variant="danger"` (Sera: "Needs a choice", "Conflict") |
| Destructive action | `Button variant="danger"` |
| Transient failure | Toast `type: "error"` |

The footer's blocked-Continue reason now uses `Alert variant="danger"`. `className="w-auto"` is layout only (Alert is full-width by default).

Gaps in PRIZM itself, to raise with maintainers:
- `lib/components-api.ts` documents `Text tone="danger"`, but `components/ui/text.tsx` has no `tone` prop (it has `variant: default | muted | subtle`).
- Alert's and Badge's tinted variants use raw oklch arbitrary values, not tokens. Correct in light mode; they won't follow a theme change.

## Category colours: no tokens exist
The Stage 6 matrix colours events by pressure (stakeholder, uncertain information, limited resources, competing priorities, time; plus fixed). The board uses raw hex (`#E8A0A0`, `#E8B48A`, `#9CCFBF`, `#E8D28A`, `#A9BDF0`). The scene map also needs APP-6 affiliation fills. PRIZM has status hues only, and those carry meaning (success, warning, danger, info): reusing them for categories would read as status.

Options, for a decision before Stage 6 renders colour:
1. **Ask PRIZM for a categorical scale** (e.g. `--prizm-color-cat-1…6`) as a system-level addition. Cleanest; depends on the maintainers.
2. **Neutral fills plus a label and a small marker shape per pressure** using existing tokens only (`bg-surface`, `border-border-strong`, text label). Ships now; loses at-a-glance colour, which review said made the matrix clearer.
3. **Sera-local category tokens** in `src/styles/` mapped to PRIZM's baseline scales. Needs explicit sign-off: it is inventing tokens.

**Decided (4 December 2026): option 3**, Sera-only tokens built from PRIZM baseline steps, logged for the design team and maintainers as SD-01 in `docs/design-system-deviations.md`. Option 1 is the long-term ask. A C3 reference system (ORMR UX 2.0) was checked first and has no category tokens; its `Label hue` construction (tint, dark-step border, one ink) is borrowed, not its values.
