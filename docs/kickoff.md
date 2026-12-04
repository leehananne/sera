# Sera · Claude Code kickoff

Answers to the four setup questions, plus the context needed to start the repo. Shared with a second contributor, so everything a new session needs is written down here or linked.

## Sources

| Source | Where | Use |
|---|---|---|
| Build spec | `docs/sera-build-spec.md` (copy of `claude/sera-build-spec.md` in the Sera project on claude.ai) | Screens, shared components, data model, AI calls, rules, seed, build order. **Primary reference.** |
| Build whiteboard | https://claude.ai/artifact/F9PNdsBriSo7r8tr9ur64w#page-build | One flow board, ten working screens (Play mode runs them), notes per screen (entry/exit, states, AI vs instructor, data read/written, open questions), spec board |
| Screen options deck | https://claude.ai/artifact/G7BduKZRdHTWpT9mYDjs2G (PPT export in `docs/deck/`) | Why each screen was picked; trade-off tables per stage |
| PRIZM 4.0 | local clone, next to this repo | Tokens, components, `PRIZM.md`, `llms.txt`, `llms/<slug>.md` |

> The claude.ai links are private to the owner unless shared. Claude Code cannot open them; the spec and the deck in `docs/` are the copies sessions should read. Share the whiteboard with the second contributor separately.

---

## 1. What are we building?

**Sera** is a guided wargame-design tool for experienced military instructors with no wargaming background. It takes an instructor from a blank game to a ready-to-run **game pack** in eight stages, with Sera proposing and the instructor deciding.

**v1 scope: the design tool only**, from a new game through handover.

| Stage | Screen(s) | What the instructor settles |
|---|---|---|
| 1–2 | Training need and objectives | What participants should get better at; objectives with evidence (Keep/Remove) |
| 3 | Participants and session | Profile, services, count, time, facilitators, delivery; facilitator guide fills as answers arrive |
| 4 | Setting and actors · Decisions · Events and pressures | Scene map (write, draw or both), one decision per round, events placed in rounds |
| 5 | Roles | Group arrangement, card sort ("Not sorted yet" on top), authority and information links, relationship grid |
| 6 | How play works | Synchronisation matrix: rounds × groups, events moved between rounds, conflicts, unplaced items, details strip |
| 7 | Consequences | Who rules, conditions tracked, what each choice leads to, procedure for unexpected decisions |
| 8 | Review and handover · Rehearse one round | Eight pack items with thin spots; objective trace; before-session checklist; one rehearsed round with fixes |

**Out of scope for v1:** play-time screens (rationale cards) and the debrief. Stage 6 keeps the "how players explain decisions" setting so the pack can describe it.

**Settled decisions** (detail in the spec):

- **Stack:** Vite + React + TypeScript, Tailwind CSS v4 and Base UI (PRIZM's base), one client-side store (Zustand), autosave to `localStorage`, static build that runs air-gapped.
- **AI:** canned proposals behind one typed interface, `SeraAI` (`ai/canned.ts`, with `ai/model.ts` as a stub). Switch with `VITE_AI_MODE=canned | model`. Every AI output arrives as **Proposed** with a reason; nothing is confirmed by AI.
- **Not AI:** topic check, matrix conflicts, time budget, unsorted cards, the ripple check. These are deterministic rules in `src/rules/`, unit-tested against the seed.
- **Seed:** Trial 1 run 2: Gulf crisis 2–6 August 1990, 16 participants, 2 facilitators, three linked rounds, full day (390 min). Plus an empty seed for empty states.
- **Copy:** plain language, no topic codes (no "O1", "R2"), **no pronouns anywhere in the UI** (labels, buttons, prompts, help text), British English.

---

## 2. Which zone?

**Enterprise, light mode. No RC3 pack.**

```html
<html data-zone="enterprise" data-mode="light">
```

- Sera is an authoring tool for a broad audience under normal conditions: step flows, forms, cards, a document preview. That is PRIZM's Enterprise brief, not sustained operational monitoring.
- The existing PRIZM screens on the whiteboard were already restyled for Enterprise light.
- **RC3 does not apply:** it is for robotics and autonomy operator stations (UAV/UGV, swarms), and only inside C3.
- **No liquid glass:** it is C3-only.
- A future live-run or control tool for facilitators during play could justify C3. That tool is out of scope here and would be a separate surface.

---

## 3. Where's the project?

**Set up a new repository next to the PRIZM clone.** There is no existing app to add to.

```
workspace/
├── prizm/          ← PRIZM clone: read-only reference, never edited
└── sera/           ← this repo, shared with the second contributor
```

PRIZM is distributed by copy-paste. Components and tokens are **copied** from the clone into `sera/`, not imported from the clone's path, so the repo builds on its own and stays air-gap safe.

**Proposed structure**

```
sera/
├── CLAUDE.md                     # rules for every Claude Code session (see 4)
├── README.md                     # setup, scripts, how to run with each seed
├── docs/
│   ├── sera-build-spec.md        # copy of the spec; update it when decisions change
│   ├── kickoff.md                # this file
│   ├── deck/                     # screen options deck (PPT export)
│   └── decisions/                # short decision records, one per settled question
├── public/fonts/                 # Inter + JetBrains Mono, self-hosted
├── src/
│   ├── styles/                   # tokens copied from prizm/styles/tokens/*.css; globals
│   ├── components/
│   │   ├── ui/                   # PRIZM components, copied as-is (props and variants only)
│   │   └── sera/                 # product components: AppShell, Stepper, SyncMatrix, MapCanvas…
│   ├── features/                 # one folder per stage
│   │   ├── frame/  setup/  scenario/  roles/
│   │   └── play/  consequences/  review/
│   ├── model/                    # Field<T>, Game and per-stage types (spec §3)
│   ├── store/                    # Zustand store, autosave, undo, ripple wiring
│   ├── rules/                    # deterministic checks + tests (spec §5)
│   ├── ai/                       # SeraAI interface, canned.ts, model.ts
│   ├── seed/                     # gulf-1990.ts, empty.ts
│   └── routes.tsx                # routes from spec §1
└── tests/
```

**Working together**

- One branch per stage or shared component (`stage/06-play`, `shell/stepper`), merged by pull request.
- Shared pieces first, in the spec's build order: model and store, AppShell, then the Stage 6 matrix, then Stages 1–3. This avoids both contributors building their own shell.
- Any change to a decision updates `docs/sera-build-spec.md` in the same pull request.

---

## 4. Should there be a `CLAUDE.md`?

**Yes.** Create it now with the content below, then keep it short and current.

```markdown
# Sera · rules for Claude Code

## Product
Sera: guided wargame-design tool for military instructors. v1 = design tool, blank game to handover pack.
Read docs/sera-build-spec.md before any change. It is the source of truth for screens, data model, AI calls and rules.

## PRIZM
- Zone: Enterprise. Mode: light. Pack: none. No liquid glass.
- `<html data-zone="enterprise" data-mode="light">`
- PRIZM clone at ../prizm is read-only reference. Copy components and tokens into src/; never import from ../prizm.
- Reuse before building: search PRIZM by function (llms.txt, lib/components-api.ts) first. If a component fits, use it as-is (props and variants only). If nothing fits, stop and say which components were checked and why they don't fit. Then build it in src/components/sera/.
- Planned PRIZM components (Number Input, Toggle Group, Date Picker, Tree, Accordion, Scroll Area) don't exist yet. Don't present them as PRIZM.
- Semantic tokens only (bg-surface, text-fg-muted, border-border, bg-accent). No raw Tailwind colours, no hex in components. Missing token = raise it, don't invent it.
- Accent is for actions and focus only. Status uses status hues with a label: Confirmed = success, Proposed = warning, Error / Needs a choice = danger, Sourced = info, Not yet set / Unresolved = outline.
- Type: Inter and JetBrains Mono only, Tailwind default scale. Spacing on the 4px grid. Controls 36px; primary page actions 44px.
- Icons: lucide-react, stroke-width 1.5.
- Air-gap: no external URLs (no Google Fonts, CDNs, remote images, analytics). Fonts in public/fonts/.

## Copy
- British English in UI text; code identifiers stay American.
- Plain-language labels. No topic codes (no "O1", "R2").
- No pronouns anywhere in the UI: labels, buttons, prompts, help text. Help bar = "Show examples · Recommend one · Rephrase".
- Buttons name the action ("Continue to roles", "Accept all").

## Product conventions
- Every answer is a Field<T> with status: empty | proposed | confirmed | unresolved, plus source and reason.
- Only an instructor action confirms. AI output always lands as Proposed with a reason.
- All AI goes through the SeraAI interface (src/ai/). Default VITE_AI_MODE=canned. Never call a model from a component.
- Deterministic checks (topic check, matrix conflicts, time budget, ripple) live in src/rules/ with unit tests. They are not AI.
- Continue is blocked only by errors (empty training need, rounds over session time). Proposed and Unresolved items carry forward as open items.
- Seeds: src/seed/gulf-1990.ts (Trial 1 run 2) and src/seed/empty.ts. Every screen must work with both.

## Workflow
- Build order: model + store → AppShell → Stage 6 matrix → Stages 1–3 → Stage 4 → 5 → 7 → 8 → ripple review table.
- One branch per stage or shared component; small PRs.
- If a decision changes, update docs/sera-build-spec.md in the same PR.
```

---

## Open questions carried from the spec

- Stage 3 order: kept after objectives, with the training need shown read-only.
- B and D input patterns placed on the decisions question in Stage 4; Stage 1 already uses both.
- Event placement editable in both the builder and the matrix (same field): builder proposes, matrix finalises.
- Matrix conflict list to agree before build; brief, breaks and debrief fixed in v1.
- Scene map is a schematic; a real basemap for historical settings and the meaning of the APP-6 dashed outline are open.
- Group sizes split evenly by default.
- Export formats (PDF, DOCX, PPTX for the briefing deck) and who receives a share.
- Rehearse one fixed round, or any round.
- Categorical colours (five pressures, APP-6 fills, map) have no PRIZM tokens; a system-level decision is needed before they go into components.
