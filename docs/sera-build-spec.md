# Sera · build spec v0.1

Working draft, 3 December 2026. Source: the Build page on the canvas "Wargame design tool — stage × inspo map" (screens, notes per screen, flow board).

**Settled for this build**

- Stack: Vite + React + TypeScript, one client-side store (Zustand or `useReducer` + context), autosave to `localStorage`, static build that runs air-gapped.
- Look: PRIZM 4.0 Enterprise light, as CSS variables (`--color-*`, `--radius-*`, `--shadow-*`, `--font-sans`). Inter is self-hosted, not loaded from Google Fonts.
- AI: canned proposals behind one typed interface (`SeraAI`). A model-backed version can replace it later without screen changes.
- Scope: the design tool from a blank game through handover. Play-time screens (rationale cards) and the debrief are out. Stage 6 keeps the "how players explain decisions" setting so the pack can describe it.
- Seed: Trial 1 run 2, Gulf crisis 2–6 August 1990, 16 participants, 2 facilitators, three linked rounds, full day (390 min).
- Copy: plain-language labels, no topic codes, and no pronouns anywhere in the UI (labels, buttons, prompts, help text). Wording taken from the Trial 1 doc is reworded where it uses pronouns: the help bar reads "Show examples · Recommend one · Rephrase".

## 1. Screens

| Route | Screen | From the canvas | Notes |
|---|---|---|---|
| `/games` | Games list | not drawn | New game, resume, duplicate |
| `/g/:id/frame` | Stages 1–2 · Training need and objectives | Build-01-Frame (Frame E) | Two steps on one route: `?step=need` and `?step=objectives` |
| `/g/:id/setup` | Stage 3 · Participants and session | Build-03-Setup | Rail opens on the Game pack tab |
| `/g/:id/scenario/scene` | Stage 4 · Setting and actors | Build-04a-Scene | Write · Draw · Both |
| `/g/:id/scenario/decisions` | Stage 4 · Decisions | Build-04b-Decisions (B + D) | One decision per round |
| `/g/:id/scenario/events` | Stage 4 · Events and pressures | Build-04c-Builder | Catalogue plus rounds row |
| `/g/:id/roles` | Stage 5 · Roles | Build-05-Roles | Arrange · Write |
| `/g/:id/play` | Stage 6 · How play works | Build-06-Play (redrawn) | Matrix · List |
| `/g/:id/consequences` | Stage 7 · Consequences | Build-07-Consequences (new) | |
| `/g/:id/review` | Stage 8 · Review and handover | Build-08a-Review (new) | Export and share |
| `/g/:id/review/rehearse/:round` | Stage 8 · Rehearse one round | Build-08b-Rehearse (new) | Five steps |

## 2. Shared components

- **AppShell**: `Header` (game name, save state, Open items count, Game pack button), `Stepper` (8 stages: done, current, upcoming, needs review), `Rail` (tabs: Design record, Game pack; can collapse to a tab on wide-canvas screens), `FooterNav` (Back, Continue, reason when blocked).
- **Status**: `StatusChip` (Not yet set, Proposed, Confirmed, Unresolved, Needs a choice), `ChangedUpstreamBanner`, `ReviewTable` (accept, edit or reject each changed field).
- **Input**: `HelpBar` (Show examples · Recommend one · Rephrase), `TypeAhead`, `ExampleCards` (Use this, Adapt this), `OutcomeChoice` (option cards labelled by outcome), `NumberStepper`, `ChipSelect` (single and multi, with a cap), `SegmentedControl`, `ModeToggle`.
- **Scenario**: `MapCanvas` with `Symbol` (APP-6 frames, echelon, dashed when reported), `MentionText` (names linked to entities), `ItemInspector`, `ComponentCatalogue`, `RoundsRow`.
- **Roles**: `ArrangementPicker` (diagrams), `SortBins` (drag and menu, "Not sorted yet" on top), `LinkDiagram` (clickable link labels), `RelationshipGrid`.
- **Play**: `SyncMatrix` (`MatrixGrid`, `EventCard`, `UnplacedTray`, `EventInspector`, `IssueBar`, `RoundHeader` with −/+ and load), `DetailsStrip`, `ListView`.
- **Consequences and review**: `ConditionRow`, `BranchTable`, `ProcedureSteps`, `PackCard`, `TraceTable`, `Checklist`, `RehearsalStepper`, `FixCard`.

## 3. Data model

Every answer is a `Field<T>`. Lists hold items that carry the same status fields.

```ts
type Status = 'empty' | 'proposed' | 'confirmed' | 'unresolved';
type Source = 'user' | 'ai' | 'example' | 'default' | 'derived';
type StageId = 'frame' | 'setup' | 'scenario' | 'roles' | 'play' | 'consequences' | 'review';

interface Field<T> {
  value: T;
  status: Status;
  source: Source;
  reason?: string;            // shown with AI proposals and suggestions
  changedUpstream?: StageId;  // set by the ripple check
  updatedAt: string;
}
interface Tracked { id: string; status: Status; source: Source; changedUpstream?: StageId }
interface Provenance { kind: 'sourced' | 'invented'; citation?: string }
type Audience = 'all' | 'facilitators' | string;   // string = group id

interface Game {
  id: string; version: number; updatedAt: string;
  name: Field<string>;
  progress: { current: StageId; visited: StageId[] };
  frame: Frame; setup: Setup; scenario: Scenario; roles: Roles;
  play: Play; consequences: Consequences; review: Review;
  pack: PackItem[];   // derived, cached, rebuilt on change
  log: LogEvent[];    // research analytics only; never shown to instructors
}

// Stages 1–2
interface Frame {
  trainingNeed: Field<string>;
  startingAreas: Field<string[]>;
  objectives: (Tracked & { title: string; text: string; evidence: string; kept: boolean })[];
  debriefMinutes: Field<number>;            // default 20 per kept objective (source 'derived'); instructor can set any value (source 'user')
}
// Stage 3
interface Setup {
  profile: Field<string>; services: Field<string[]>;
  participantCount: Field<number>;          // 'unresolved' = confirm before the session
  sessionMinutes: Field<number>; facilitators: Field<number>;
  delivery: Field<'in-person' | 'online' | 'hybrid'>; constraints: Field<string>;
}
// Stage 4
interface Scenario {
  kind: Field<'own' | 'suggested' | 'historical'>;
  window?: Field<{ from: string; to: string }>;
  narrative: Field<string>;                 // with @[entityId] mentions
  facts: (Tracked & { text: string; provenance: Provenance })[];
  entities: (Tracked & { name: string; short: string; affiliation: 'friend' | 'hostile' | 'neutral' | 'unknown';
    kind: 'infantry' | 'armour' | 'mechanised' | 'naval' | 'actor'; echelon?: string;
    x: number; y: number; confidence: 'confirmed' | 'reported'; provenance: Provenance; visibleTo: Audience })[];
  decisions: (Tracked & { roundId: string; text: string; objectiveId?: string })[];
  pressures: Field<Pressure[]>;
  events: (Tracked & { title: string; pressure: Pressure | 'fixed'; roundId: string | null;
    audience: Audience; provenance: Provenance; locked?: boolean; after?: string; entityId?: string })[];
}
type Pressure = 'stakeholder' | 'uncertain-information' | 'limited-resources' | 'competing-priorities' | 'time';
// Stage 5
interface Roles {
  arrangement: Field<'one' | 'parallel' | 'distinct' | 'opposing'>;
  groups: (Tracked & { name: string; size: number; owns: string; chair?: boolean })[];
  placements: Record<string, string | 'facilitators' | 'source' | 'unsorted'>;   // card id → group id or bin
  links: (Tracked & { from: string; to: string; kind: 'timing' | 'authority' | 'submission' | 'information'; value: string })[];
  relationships: (Tracked & { a: string; b: string; value: 'close' | 'allied' | 'neutral' | 'unknown' | 'adversary' })[];
}
// Stage 6
interface Play {
  blocks: { id: string; kind: 'brief' | 'round' | 'break' | 'synthesis' | 'debrief'; label: string; minutes: Field<number> }[];
  details: { formats: Field<string[]>; submission: Field<string[]>; order: Field<string>; end: Field<string>;
             explain: Field<'fields' | 'rationale-cards'>; rhythm: Field<number[]> };
}
// Stage 7
interface Consequences {
  whoRules: Field<'facilitators-ai-optional' | 'facilitators' | 'rules'>;
  method: Field<string>; uncertainty: Field<string>;
  conditions: (Tracked & { name: string; levels: string[]; start: number; movedBy: string[] /* event ids */ })[];
  branches: (Tracked & { eventId: string; ifChoice: string; then: string; effect?: { conditionId: string; direction: 'up' | 'down' | 'none' } })[];
  procedure: Field<{ who: string; step: string; detail: string }[]>;
}
// Stage 8
interface Review {
  beforeSession: { id: string; text: string; done: boolean; stage?: StageId }[];
  rehearsal?: { roundId: string; ruling?: string; fixes: { id: string; text: string; items: string[]; decision?: 'accepted' | 'skipped' }[] };
}
interface PackItem {
  number: '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08'; title: string; audience: string;
  builtFrom: string[];   // field paths
  status: 'ready' | 'thin' | 'needs-decision'; thin?: string; fixRoute?: string;
}
```

Pack items follow the Trial 1 numbering: 01 Facilitator guide · 02 Briefing deck · 03 Player and role briefs · 04 Opening situation and scenario aids · 05 Decision forms · 06 Observation sheet and state tracker · 07 Round updates and consequence aids · 08 Debrief guide.

## 4. Status, navigation and ripple

- **Statuses**: Not yet set → Proposed (AI, default or example taken unedited) → Confirmed (instructor action: "Looks right", an edit, Accept all, or Continue). Unresolved is a deliberate "decide later" and lands on the before-session list. Needs a choice is a validation state, not stored.
- **Continue confirms what is on screen** (settled 4 December 2026, `docs/decisions/0003-continue-confirms.md`). Continue is an instructor action: every Proposed answer on the page being left becomes Confirmed (source and reason kept; changed-upstream cleared). The footer states the count before the click ("Continue confirms 3 proposed answers on this screen."); one undo reverts it; each use is logged for research. Not confirmed by Continue: Unresolved items, removed objectives, events not placed in a round. These, plus matrix conflicts and warnings, are the open items in the header count and in Review. Proposed answers on stages not yet continued through also count as open.
- Continue is blocked only by errors: empty training need, rounds over the session time.
- **Stepper** jumps to any visited stage. Upcoming stages are not links. A stage with a changed-upstream field shows "!".
- **Autosave** on every change; a version is stored when a stage is first completed; undo covers the last change.
- **Ripple**: after each change, `ripple(prev, next)` returns affected downstream fields. Confirmed fields among them go back to Proposed with `changedUpstream` set. The affected stage shows a banner and a `ReviewTable` (accept, edit or reject each field). Fields the instructor never touched are recalculated silently.

| Change | Affects | Behaviour |
|---|---|---|
| Objective removed or added | decisions' links, matrix decision row, debrief minutes, pack 06 and 08 | links flagged; debrief minutes recalculated unless set by hand |
| Participant count | facilitator suggestion, group sizes | recalculated unless set by hand |
| Session time | rounds total | over-time error at Stage 6 |
| Entity renamed or removed | narrative mentions, role cards, events | rename everywhere by id; removal flags references |
| Entity visibility | information link, group-only events, role briefs | flagged for review |
| Event moved or removed | branches, condition movers, pack 07 | dependent branches flagged |
| Groups changed | matrix lanes, submission order, briefs | lanes rebuilt; order flagged |
| Rehearsal fix accepted | source field and pack items named on the fix | field updated, status Confirmed, logged |

## 5. AI calls (canned, swappable)

`SeraAI` is an interface with two implementations: `ai/canned.ts` (returns seed-derived proposals after a 300–800 ms delay) and `ai/model.ts` (stub with the same signatures). Selected with `VITE_AI_MODE=canned | model`. Every output arrives as Proposed with `source: 'ai'` and a `reason`; nothing is confirmed by the AI. Calls run only on a user action or on entering a stage with empty fields.

| Call | Input | Output | Used on |
|---|---|---|---|
| `matchNeed` | typed text, starting areas | up to 3 `{id, title, summary}` | Stage 1 type-ahead |
| `examples` | question id, game | example cards | every help bar |
| `recommend` | question id, game | `{optionId, reason}` | "Recommend one" |
| `rephrase` | text, question id | text | "Rephrase" |
| `proposeObjectives` | training need | objectives with evidence | Stage 2 |
| `suggestFacilitators` | count, delivery | `{value, reason}` | Stage 3 |
| `proposeOutline` | session minutes, rounds | blocks with minutes | Stage 3 preview, Stage 6 |
| `lookupFacts` | event, window | facts with citations (no citation, no fact) | Stage 4 scene |
| `extractEntities` | narrative | entities and mention spans | Stage 4 scene |
| `suggestDecisions` | partial text, objectives | decisions with objective ids | Stage 4 decisions |
| `proposeEvents` | pressures, decisions, entities | events with round, reason, provenance | Stage 4 builder |
| `proposeRoles` | count, profile, perspectives, decisions | arrangement, placements, links, reason | Stage 5 |
| `proposeDetails` | game | the six details with source stage | Stage 6 |
| `proposeConsequences` | events, objectives, groups | conditions, branches, procedure | Stage 7 |
| `reviewPack` | game | per item: status, thin spot, fix route | Stage 8 |
| `debriefQuestions` | objectives, placed events | one question per objective tied to a round or event | Stage 8 |
| `rehearse` | game, round id | update, sample submissions, unexpected action | Rehearse |
| `proposeFixes` | game, ruling | fixes with the pack items and fields they change | Rehearse |

Not AI: the topic check (`isDecision`), matrix issues, time budget, unsorted cards, groups with no participants, conditions with no movers, and the ripple check. These live in `rules/` and are unit-tested against the seed.

**Matrix issues** (deterministic, Stage 6): over the session time (error, blocks Continue) · follow-up event in the same round as, or before, its trigger (conflict) · more than two events in a round (warning) · a round with no pressure (warning) · a reported item sent to everyone when it was group-only (warning) · every round turns on a partner message (warning) · moving a fixed historical event (refused with a message) · a chosen pressure with no event, or an event with no round (listed under Not placed yet).

## 6. Seed data

`seed/gulf-1990.ts` builds a full `Game` matching the screens: three objectives (Coordinate, Adapt, Consider wider consequences); 16 mid-career officers from operations, intelligence and logistics; Air, Land, Sea, Digital; full day, 390 min; 2 facilitators; in person. Sourced facts: invasion on 2 August 1990, Resolution 660 (2 August), Resolution 661 (6 August). Groups: Coalition Coordination (chair), Military Options, Information and Logistics. Events: partner message on a UN mandate (Round 1), unconfirmed border report to Information and Logistics only (Round 2), its follow-up (placed in Round 2 to show the conflict), shipping cover suspended (not placed), evacuation request (Round 3), Resolution 661 (fixed, after Round 3). Every invention carries `provenance.kind = 'invented'`.

Also provide `seed/empty.ts` so every screen can be checked in its empty state.

## 7. Build order

1. Store, `Field<T>`, seed, autosave, AppShell with stepper and rail.
2. Stage 6 matrix (the riskiest interaction): drag, menu move, issues, tray, inspector, details.
3. Stages 1–3.
4. Stage 4: scene map, decisions, builder.
5. Stage 5.
6. Stage 7.
7. Stage 8 review and rehearse; pack builder; export (PDF, DOCX; briefing deck as PPTX).
8. Ripple check and `ReviewTable` across stages.

## 8. Open questions

- Order of Stage 3: kept after objectives, with the need shown read-only. The original setup screen was drawn as the entry point.
- B and D placed on the decisions question in Stage 4; Stage 1 already uses both patterns.
- Event placement editable in both the builder and the matrix (same field). Builder proposes, matrix finalises.
- Matrix issue list to agree before build; brief and breaks not editable in v1. **Debrief time is editable (settled 4 December 2026):** the default is 20 min per kept objective, the instructor can set any value, and a value set by hand is never recalculated. Exact default to adjust with users. Seed: 90 min, set by hand ("Debrief · close").
- Map is a schematic. A real basemap for historical settings, and the APP-6 dashed-outline meaning, are still open.
- Group sizes split evenly by default; instructor-set sizes later.
- Export formats and who receives a share.
- Rehearse one fixed round, or any round.
