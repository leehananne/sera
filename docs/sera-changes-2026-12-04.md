# Sera · changes from the 4 December review

Hand this file to Claude Code together with the updated spec. It lists what changed since spec v0.1 and where, so a session can update the repo without re-reading the whole canvas.

**Do first**

1. Replace `docs/sera-build-spec.md` with the new `claude/sera-build-spec.md` (now **v0.2**). It is still the source of truth; this file only summarises the diff.
2. Apply the `CLAUDE.md` edits in section 7.
3. Then work through sections 1–6 in build order. Anything already built that conflicts with these changes should be brought in line.

---

## 1. Flow and routes

| Change | Detail |
|---|---|
| New **Start** screen, `/new` | Route picker before Stage 1: **Guided**, **Direct**, **From a document**, **From a past game** (with a past-games list and Duplicate). Writes `game.mode` and `game.source`. Guided is preselected. |
| **Guided vs Direct** | Main screens are the Guided route. Header gets a `ModeSwitch` (Guided · Direct). Direct is drawn for Stages 1–2 only; elsewhere show it as unavailable. |
| Stages 1–2 · **Direct** | `/g/:id/frame?mode=direct`: need + objectives table edited in place, "Draft from the need" on request, checks panel, Jump to a stage. |
| Stages 1–2 · **From a document** | `/g/:id/frame/import`: source document on the left with highlights; extracted need and objectives on the right, each citing its paragraph; gaps flagged with Fix ↗; later-stage material (for example an inject) kept for Events and pressures. New AI call `extractFromDocument`. |
| Stage 4 · **Decisions** rebuilt | "One round at a time" replaces the B + D screen (see 4). |
| Stage 8 · **Rehearse** rebuilt | Dry run with real pack previews (see 4). |

## 2. UI conventions (apply everywhere)

- **Fix ↗** is the one label for any action that fixes a problem, whether it opens another screen or an edit box in place. Amber = to check, red = to unblock. No "View <stage> →", no "Continue anyway", no explanatory copy around it.
- **Accept** is a neutral toggle styled like Edit. Selected state shows "✓ Accepted" in the accent colour (tint + border); selecting again returns the item to Proposed. **Remove every "Accept all"** and never default fixes or proposals to accepted. Old labels "Looks right", "Mark as proposed" and "Keep" (for proposals) become Accept.
- **Proposed by Sera**: item cards (objective, event, rule) use an orange fill + dashed orange outline until accepted; accepted cards are white with a solid border; fixed items are grey. In tables, a Proposed badge in a Status column does the same job.
- **Undone tasks** (unsorted cards, unplaced events, unfinished rounds) use the same orange fill + dashed outline on the task area **and** on the footer `TaskChip` that links to it (`#bin-tray`, `#tray`, `#issues`, `#details`, `#trace`). Errors use red.
- **Status vs choice**: a tinted badge only on content Sera or an earlier stage filled in, always with Accept and Edit. No badge on a choice made directly on the screen. Plain ticks/rings for system-reported state (`CheckList`), never clickable.
- **Pills with a border are always clickable.** Read-only context is plain muted text.
- **Outline buttons** (Back, Accept, Edit and other secondary buttons): 1px line `color-mix(in srgb, var(--color-fg-subtle) 70%, var(--color-border-strong))`, about 3:1, instead of PRIZM's `--color-border` (about 1.1:1). Deliberate deviation for WCAG 1.4.11; keep it in one place (a `--sera-button-line` variable) so it can become a PRIZM token later.
- **Footer**: TaskChips · Back · Continue, bottom right, aligned to the content's right edge. No "Next: …" text, no stage label above the heading, no ellipses in headings or column headers.
- **Tables over tiles** when items share attributes. A column header is not repeated in cells ("Round" header, "2" in the cell).
- **Generated vs looked up**: only text Sera writes carries Proposed; values pulled from earlier stages are plain text with their source named.
- Pressure colour on event cards is a 4px left edge, keyed by the pressure legend on the same screen. No unexplained colour squares.

## 3. Data model diff (spec §3)

```ts
interface Game {
  // added
  mode: 'guided' | 'direct';
  source: { kind: 'blank' } | { kind: 'document'; fileName: string } | { kind: 'duplicate'; gameId: string };
}

interface Play {
  // every category can hold several values (one tag per value in the Details table)
  details: { formats: Field<string[]>; submission: Field<string[]>; order: Field<string[]>; end: Field<string[]>;
             explain: Field<string[]>; rhythm: Field<{ phase: string; minutes: number }[]> };
}

interface Review {
  // added: debrief questions per objective; empty linkedEventIds = "Not linked to an event"
  trace: (Tracked & { objectiveId: string; question: string; linkedEventIds: string[] })[];
  // rehearsal reshaped
  rehearsal?: {
    roundId: string;
    phase: 'update' | 'assess' | 'submit' | 'integrate' | 'fixes';
    ruling?: 'proposal' | 'accept' | 'room';
    findings: { id: string; text: string; phase: string; severity: 'warning' | 'error'; fixRoute?: string }[];
    fixes: { id: string; text: string; detail: string; items: string[]; accepted: boolean }[]; // none accepted by default
  };
}
```

## 4. Screen by screen

**Stages 1–2 · Training need and objectives (Guided)**
- Hint text: "A difficulty seen in past exercises, or a capability to develop." (dropped "Rough notes are fine").
- Objective cards: Proposed style until accepted; "Looks right" → Accept toggle; Remove stays.
- Footers full width, Back labelled "Back".

**Stage 4 · Setting and actors**: "Next:" text removed; footer standardised.

**Stage 4 · Decisions (rebuilt: one round at a time)**
- Left: Decisions by round rail (Round 1–3, each showing its objective or "Not yet set"; Previous/Next round).
- Centre: "Round N · what the groups know" card (from scene and earlier rounds, `decisionContext`), the question "What must the groups choose in Round N?", a textarea, a Tests segmented control (Coordinate · Adapt · Wider consequences), live `CheckList`, Show examples (two per round, `decisionExamples`, closed by default).
- Right: Objectives covered (tick + round), "A good decision point" guide.
- Footer: TaskChip "N rounds to finish" jumps to the first unfinished round. Done = text + objective. Wording checks are guidance only (rules in spec §5).
- AI: `suggestDecisions` replaced by `decisionContext` and `decisionExamples`.

**Stage 4 · Events and pressures**
- "Groups and actors" chip row removed.
- "Rounds" label column removed; three round cards full width, headings 14px bold.
- Proposed events: Proposed style, Accept toggle (was "Keep"), round select. Pressure colour squares removed.

**Stage 5 · Roles**
- "Not sorted yet" tray on top; footer TaskChip "N not sorted" → `#bin-tray`.
- Link diagram read-only (grey tags, blue when the row is hovered); new Links list (From → To with a full-size select).
- Relationship grid cells are selects; group sizes shown as "N participants"; instruction hints and the service/function note removed.

**Stage 6 · How play works**
- Subtitle: "Move each event to the round where it should be."
- Matrix event cards: proposed = orange fill + dashed outline; confirmed = white; fixed = grey; pressure as a 4px left edge.
- Break and Lunch columns 88px (cells only break between words).
- **Details** moved directly under the matrix and rebuilt as `DetailsTable`: Category · Set to (one tag per value) · Source · Status · Accept toggle / Edit (one value per line). Anchor `#details`.
- Footer TaskChips: "N to check" → `#issues`, "N not placed" → `#tray`.

**Stage 7 · Consequences**
- Changed-upstream banner → Fix ↗.
- Rulings: three sibling rows (Who rules · Method · Uncertainty). Method locks to "Rules only" when rules decide. No status badges on direct choices.
- Conditions tracked: Condition · Start (select) · In play R1–R3 · Changed by (muted text). Unplaced movers → Fix ↗ to `#tray`. Removed "Facilitators only · no scores".
- Branch table: Round (number only, tinted column, 60px) · Event · Players' choice · Result in the next update · Condition · Status · actions. Fixed column widths. Actions in one row: Accept toggle, Edit (textarea with Cancel/Save), or Fix ↗ on a blocked row. "After Round 3" row now listed under 3 with the timing in its result text. "Accept all" removed.
- Unexpected decisions: Proposed badge with Accept toggle and Edit.

**Stage 8 · Review and handover**
- Game pack tiles → `PackTable`: Pack item (number + title, audience · size) · Built from (plain text) · Status · To do (dashed note with a short label + Fix ↗).
- Pack notes are rule-based labels (spec §5 Pack checks), e.g. "No scene map or group diagram", "2 settings still proposed" → `#details`, "1 question not linked to an event" → `#trace`.
- Objectives through the game (`#trace`): Objective, Where it shows in play and Evidence are looked up (plain text); Debrief question is Sera's (Proposed + Accept toggle + Edit). Unlinked questions: orange dashed box, "Not linked to an event", Fix ↗ (opens the edit box).
- Open in the design: each item is a dashed note with Fix ↗ to the exact anchor.

**Stage 8 · Rehearse one round (rebuilt)**
- Title "Rehearse Round 2". Phases follow the round rhythm: Update 10 · Assess 25 · Submit 10 · Integrate 15 · Fixes.
- Update: preview of the 07 round update with View as tabs (Facilitator, each group) and system checks.
- Assess: Sera's unexpected action, then the ruling as three option cards; Next held until a ruling is made (TaskChip "Ruling needed").
- Submit: preview of the 05 decision form per group with sample answers; finding noted as an IssueNote.
- Integrate: preview of the 07 consequence aid for the choices made; the known matrix conflict appears with Fix ↗.
- Fixes: `FixesTable` with Proposed badge + Accept toggle; none accepted by default; footer "Apply N fixes".
- Side panel: Facilitator guide (lead and support actions for the phase), State tracker, Found so far.

## 5. Rules (deterministic, `src/rules/`, unit-test against the seed)

- **Decision wording checks**: starts with "Decide" · options a group could argue either way · rests on uncertain information · tests an objective.
- **Pack checks** (replaces the `reviewPack` AI call): deck has map and group diagram · count of Proposed details · prompt or debrief question names an event in its row · follow-up not in the same round as its trigger (shared with the matrix conflict rule).
- **Direct-mode checks**: objective has title, behaviour and evidence · nothing left proposed · debrief time fits.

## 6. AI calls diff (spec §5)

| Change | Call |
|---|---|
| Added | `extractFromDocument` (Stages 1–2 · From a document), `decisionContext`, `decisionExamples` (Decisions) |
| Removed | `suggestDecisions`, `reviewPack` (now a rule) |
| Changed | `debriefQuestions` output lands as Proposed; `rehearse` returns sample decision forms per group and one unexpected action with the rule it tests |

## 7. `CLAUDE.md` edits

- Under **Copy**, replace the example `("Continue to roles", "Accept all")` with `("Continue to roles", "Fix ↗")` and add:
  - `No "Accept all", no "Next: …" text, no ellipses in headings or column headers, no stage label above the h1.`
- Under **Product conventions**, add:
  - `Accept is a neutral toggle ("✓ Accepted" when selected). Nothing generated is accepted by default.`
  - `Any action that fixes a problem is labelled "Fix ↗" (amber to check, red to unblock).`
  - `Proposed item cards: orange fill + dashed orange outline. Undone tasks and their footer chips: same style. Errors: red.`
  - `Outline buttons use var(--sera-button-line) (fg-subtle 70% + border-strong), not --color-border.`
  - `game.mode is guided | direct; the header shows a Guided · Direct switch.`
- Under **Workflow**, put the Start screen after the AppShell in the build order.

## 8. Open questions added

- Remember the last Start route per user, or ask every time?
- Direct mode beyond Stages 1–2?
- Duplicating a past game: which stages reset to Proposed, which are cleared?
- Rehearse any round, or Round 2 only?
- Raise the outline-button line with the PRIZM team as a token.
