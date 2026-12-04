# Sera · build spec v0.2

Working draft, 3 December 2026; v0.2 on 4 December 2026 after a screen-by-screen review (changes listed in `docs/sera-changes-2026-12-04.md`). Source: the Build page on the canvas "Wargame design tool — stage × inspo map" (screens, notes per screen, flow board).

**Settled for this build**

- Stack: Vite + React + TypeScript, one client-side store (Zustand or `useReducer` + context), autosave to `localStorage`, static build that runs air-gapped.
- Look: PRIZM 4.0 Enterprise light, as CSS variables (`--color-*`, `--radius-*`, `--shadow-*`, `--font-sans`). Inter is self-hosted, not loaded from Google Fonts.
- AI: canned proposals behind one typed interface (`SeraAI`). A model-backed version can replace it later without screen changes.
- Scope: the design tool from a blank game through handover. Play-time screens (rationale cards) and the debrief are out. Stage 6 keeps the "how players explain decisions" setting so the pack can describe it.
- Seed: Trial 1 run 2, Gulf crisis 2–6 August 1990, 16 participants, 2 facilitators, three linked rounds, full day (390 min).
- Copy: plain-language labels, no topic codes, and no pronouns anywhere in the UI (labels, buttons, prompts, help text). Wording taken from the Trial 1 doc is reworded where it uses pronouns: the help bar reads "Show examples · Recommend one · Rephrase". Professional tone; no ellipses in headings or column headers; no explanatory copy where a label or a Fix button does the job.
- Two ways of working: **Guided** (one question per screen, help on request; the main Build columns) and **Direct** (each stage on one editable page; drawn for Stages 1–2). Picked on the Start screen, switchable from the header.

## 1. Screens

| Route | Screen | From the canvas | Notes |
|---|---|---|---|
| `/games` | Games list | not drawn | New game, resume, duplicate |
| `/new` | Start · how to begin | Build-00-Start | Route picker: Guided, Direct, From a document, From a past game. Sets `game.mode` and `game.source`; mode can be switched from the header (Guided · Direct). The main Build columns are the Guided route; Direct and From a document are drawn for Stages 1–2 as alternatives |
| `/g/:id/frame` | Stages 1–2 · Training need and objectives (Guided) | Build-01-Frame (Frame E) | Two steps on one route: `?step=need` and `?step=objectives`. Objective cards: Proposed style, Accept toggle, Remove |
| `/g/:id/frame?mode=direct` | Stages 1–2 · Direct | Build-01-Alt-Direct | Need plus an objectives table edited in place; "Draft from the need" on request; checks panel; Jump to a stage |
| `/g/:id/frame/import` | Stages 1–2 · From a document | Build-01-Alt-Import | Document on the left, extracted need and objectives on the right, each citing its paragraph; gaps flagged with Fix ↗; material for later stages kept |
| `/g/:id/setup` | Stage 3 · Participants and session | Build-03-Setup | Rail opens on the Game pack tab |
| `/g/:id/scenario/scene` | Stage 4 · Setting and actors | Build-04a-Scene | Write · Draw · Both |
| `/g/:id/scenario/decisions` | Stage 4 · Decisions | Build-04b-Decisions (one round at a time) | One decision per round; "what the groups know" from the scene; four rule-based wording checks, never blocking; examples on request |
| `/g/:id/scenario/events` | Stage 4 · Events and pressures | Build-04c-Builder | Catalogue plus rounds row (three round cards, full width). Proposed events: Proposed style with Accept toggle and a round select |
| `/g/:id/roles` | Stage 5 · Roles | Build-05-Roles | Arrange · Write. "Not sorted yet" tray on top; read-only link diagram plus a Links list with selects; relationship grid with selects |
| `/g/:id/play` | Stage 6 · How play works | Build-06-Play (redrawn) | Matrix · List. Details table (`#details`) directly under the matrix; issue bar (`#issues`) and Not placed tray (`#tray`) are link targets |
| `/g/:id/consequences` | Stage 7 · Consequences | Build-07-Consequences (new) | Rulings as three sibling rows (Who rules · Method · Uncertainty); conditions with a Start level per condition; branch table with Accept toggle, Edit, Fix ↗ |
| `/g/:id/review` | Stage 8 · Review and handover | Build-08a-Review (new) | Game pack as a table; Objectives through the game (debrief questions Proposed with Accept and Edit); Open in the design and Before the session in the side panel. Export and share |
| `/g/:id/review/rehearse/:round` | Stage 8 · Rehearse one round | Build-08b-Rehearse (rebuilt) | Dry run with real pack previews. Phases follow the round rhythm: Update 10 · Assess 25 · Submit 10 · Integrate 15 · Fixes. Side panel: Facilitator guide (01), State tracker (06), Found so far |

## 2. Shared components

- **AppShell**: `Header` (game name, save state, `ModeSwitch` Guided · Direct, Open items count, Game pack button), `Stepper` (8 stages: done, current, upcoming, needs review), `Rail` (tabs: Design record, Game pack; can collapse to a tab on wide-canvas screens), `FooterNav` (bottom right, aligned to the content's right edge: `TaskChip`s · Back · Continue).
- **Start**: `RouteCard` (Guided, Direct, From a document, From a past game), `PastGamesList` (Duplicate).
- **Status**: `StatusChip` (Not yet set, Proposed, Confirmed, Unresolved, Needs a choice), `AcceptToggle` (neutral; selected shows "✓ Accepted"), `TaskChip` (orange dashed for undone work such as "2 not placed", red for errors; links to the anchor where the work is), `CheckList` (plain ticks and rings, system-reported), `IssueNote` (dashed box with a short label and a Fix ↗), `FixLink` ("Fix ↗", the one label for any action that fixes a problem, whether it opens another screen or an edit box in place; amber to check, red to unblock; replaces the changed-upstream banner), `ReviewTable` (accept, edit or reject each changed field).
- **Input**: `HelpBar` (Show examples · Recommend one · Rephrase), `TypeAhead`, `ExampleCards` (Use this, Adapt this), `OutcomeChoice` (option cards labelled by outcome), `NumberStepper`, `ChipSelect` (single and multi, with a cap), `SegmentedControl`, `ModeToggle`, `InlineTable` (Direct mode: cells edited in place), `DocumentExtract` (source pane with highlights, extracted cards citing paragraphs).
- **Scenario**: `MapCanvas` with `Symbol` (APP-6 frames, echelon, dashed when reported), `MentionText` (names linked to entities), `ItemInspector`, `ComponentCatalogue`, `RoundsRow`, `RoundFocus` (Decisions: rounds rail, "what the groups know" card, one question, live `CheckList`, Objectives covered).
- **Roles**: `ArrangementPicker` (diagrams), `SortBins` (drag and menu, "Not sorted yet" on top), `LinkDiagram` (read-only; a link highlights when its row in `LinksList` is hovered), `LinksList` (From → To with a full-size select), `RelationshipGrid` (selects).
- **Play**: `SyncMatrix` (`MatrixGrid`, `EventCard`, `UnplacedTray`, `EventInspector`, `IssueBar`, `RoundHeader` with −/+ and load), `DetailsTable` (Category · Set to (one tag per value) · Source · Status · Accept/Edit; edit is one value per line), `ListView`.
- **Consequences and review**: `RulingRows` (Who rules · Method · Uncertainty; Method locks to "Rules only" when rules decide), `ConditionRow` (Start select, In play R1–R3, Changed by), `BranchTable` (Round number column · Event · Players' choice · Result in the next update · Condition · Status · actions), `ProcedureSteps`, `PackTable`, `TraceTable`, `Checklist`.
- **Rehearse**: `PhaseRail`, `PackPreview` (with View as tabs: Facilitator and each group), `RulingChoice`, `FacilitatorGuidePanel`, `StateTrackerPanel`, `FindingsList`, `FixesTable`.

### UI conventions (agreed in review)

- **Pill with a border** = something to click: options, toggles, tabs. A ✓ inside a pill means selected (as in Setup's services).
- **Plain label with a tick or empty ring** = state the system reports, such as Objectives covered on Decisions. Never clickable, never pill-shaped.
- **Tinted badge** = item status (Proposed, Confirmed), only on content Sera or an earlier stage filled in for review, always with Accept and Edit beside it. No badge on a choice the instructor makes directly on the screen (option cards, toggles): the selection is the state.
- **Accept** is styled like Edit (neutral, never highlighted), so generated content is not accepted by default. It is a toggle: selected shows "✓ Accepted" in the accent colour, so accepted and unaccepted rows read at a glance; selecting it again returns the item to Proposed. No "Accept all".
- **Outline buttons** (Back, Accept, Edit and other secondary actions) use a darker 1px line than PRIZM's outline variant, which uses `--color-border` (about 1.1:1 against the page background). The line is `color-mix(in srgb, var(--color-fg-subtle) 70%, var(--color-border-strong))`, about 3:1, to meet WCAG 2.1 non-text contrast (1.4.11). Raise with the PRIZM team as a token change.
- **Proposed by Sera** (or a default not yet reviewed): an item card (objective, event, rule) has an orange fill and a dashed orange outline until accepted; accepted cards are plain white with a solid border; fixed items are grey. In tables, a Proposed badge in the status column does the same job. Pressure colour on event cards is a 4px left edge, keyed by the pressure legend on the same screen; no unexplained colour squares.
- **No stage label above the heading**: the stepper and the Stage 4 sub-step chips already carry it. Each screen opens with its question.
- **Footer**: status · Back · Continue, bottom right, aligned to the content's right edge (not the nav bar). Footer text only for a blocker or a count (for example "3 not sorted", "Over session time"), never a "Next: …" description.
- **Problems solved elsewhere** show a "Fix ↗" button (amber to check, red to unblock), with no explanatory copy and no "Continue anyway". The same label is used on every screen, including fixes that open an edit box in place.
- **Undone tasks** (unsorted cards, unplaced events, unfinished rounds) use one style: orange fill with a dashed orange outline, both on the task area and on the footer chip that links to it, so the two read as the same thing.
- **Read-only context** (who moves a condition, what the groups know) is plain muted text, never a pill or button.
- **Tables over tiles** when items share the same attributes (game pack, details, fixes); numbers in a column header are not repeated in cells ("Round" header, "2" in the cell).
- **Generated vs looked up**: only text Sera writes carries Proposed; values pulled from earlier stages are plain text with their source named.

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
  mode: 'guided' | 'direct';                  // header switch; set on Start
  source: { kind: 'blank' } | { kind: 'document'; fileName: string } | { kind: 'duplicate'; gameId: string };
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
    audience: Audience; provenance: Provenance; locked?: boolean; after?: string; entityId?: string;
    confidence?: 'confirmed' | 'reported' })[];   // reported = unconfirmed; matrix warns when shared with everyone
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
  // matrix lanes: what each group (and the facilitators) does in each block; proposed with the outline, read-only on Stage 6 in v1
  lanes: Field<{ lane: string /* group id | 'facilitators' */; blockId: string; text: string }[]>;
  // every category can hold several values; shown as one tag per value
  details: { formats: Field<string[]>; submission: Field<string[]>; order: Field<string[]>; end: Field<string[]>;
             explain: Field<string[]>; rhythm: Field<{ phase: string; minutes: number }[]> };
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
  trace: (Tracked & { objectiveId: string; question: string; linkedEventIds: string[] })[];   // debrief questions; empty links = "Not linked to an event"
  rehearsal?: {
    roundId: string;
    phase: 'update' | 'assess' | 'submit' | 'integrate' | 'fixes';
    ruling?: 'proposal' | 'accept' | 'room';
    findings: { id: string; text: string; phase: string; severity: 'warning' | 'error'; fixRoute?: string }[];
    fixes: { id: string; text: string; detail: string; items: string[]; accepted: boolean }[];   // none accepted by default
  };
}
interface PackItem {
  number: '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08'; title: string; audience: string;
  builtFrom: string[];   // field paths
  status: 'ready' | 'thin' | 'needs-decision'; thin?: string; fixRoute?: string;   // thin = short label from a rule
}
```

Pack items follow the Trial 1 numbering: 01 Facilitator guide · 02 Briefing deck · 03 Player and role briefs · 04 Opening situation and scenario aids · 05 Decision forms · 06 Observation sheet and state tracker · 07 Round updates and consequence aids · 08 Debrief guide.

## 4. Status, navigation and ripple

- **Statuses**: Not yet set → Proposed (AI, default or example taken unedited) → Confirmed (instructor action). Unresolved is a deliberate "decide later" and lands on the before-session list. Needs a choice is a validation state, not stored.
- **Continue confirms the screen's answers, never generated items** (settled 4 December 2026, `docs/decisions/0004-continue-confirms-answers.md`, replacing 0003). Continue is an instructor action: each Proposed answer to the screen's own questions (a `Field` such as the training need, session time or facilitators) becomes Confirmed, with source and reason kept and changed-upstream cleared. The footer states the count before the click; one undo reverts it; each use is logged for research. Items Sera generates as cards or rows (objectives, events, branches, conditions, debrief questions, fixes) are never confirmed by Continue: each needs Accept. This keeps "nothing generated is accepted by default".
- **Continue** is allowed with Proposed or Unresolved items; they become open items in the header count and in Review. Continue is blocked only by errors: empty training need, rounds over the session time.
- **Stepper** jumps to any visited stage. Upcoming stages are not links. A stage with a changed-upstream field shows "!".
- **Autosave** on every change; a version is stored when a stage is first completed; undo covers the last change.
- **Ripple**: after each change, `ripple(prev, next)` returns affected downstream fields. Confirmed fields among them go back to Proposed with `changedUpstream` set. The affected stage shows a "Fix ↗" button back to the source, with no explanatory copy, and a `ReviewTable` (accept, edit or reject each field). Fields the instructor never touched are recalculated silently.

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
| `extractFromDocument` | uploaded file text | need, objectives and later-stage material, each with a paragraph reference; gaps listed | Stages 1–2 · From a document |
| `examples` | question id, game | example cards | every help bar |
| `recommend` | question id, game | `{optionId, reason}` | "Recommend one" |
| `rephrase` | text, question id | text | "Rephrase" |
| `proposeObjectives` | training need | objectives with evidence | Stage 2 |
| `suggestFacilitators` | count, delivery | `{value, reason}` | Stage 3 |
| `proposeOutline` | session minutes, rounds | blocks with minutes | Stage 3 preview, Stage 6 |
| `lookupFacts` | event, window | facts with citations (no citation, no fact) | Stage 4 scene |
| `extractEntities` | narrative | entities and mention spans | Stage 4 scene |
| `decisionContext` | round id, scenario, earlier rounds | "what the groups know" lines for the round | Stage 4 decisions |
| `decisionExamples` | round id, objectives, scenario | two decisions with objective ids, on request | Stage 4 decisions |
| `proposeEvents` | pressures, decisions, entities | events with round, reason, provenance | Stage 4 builder |
| `proposeRoles` | count, profile, perspectives, decisions | arrangement, placements, links, reason | Stage 5 |
| `proposeDetails` | game | the six details with source stage | Stage 6 |
| `proposeConsequences` | events, objectives, groups | conditions, branches, procedure | Stage 7 |
| `debriefQuestions` | objectives, placed events | one question per objective tied to a round or event (Proposed) | Stage 8 |
| `rehearse` | game, round id | sample submissions per group (decision form fields), one unexpected action with the rule it tests | Rehearse |
| `proposeFixes` | game, ruling | fixes with the pack items and fields they change | Rehearse |

Not AI: the topic check (`isDecision`), matrix issues, time budget, unsorted cards, groups with no participants, conditions with no movers, and the ripple check. These live in `rules/` and are unit-tested against the seed.

**Decision wording checks** (deterministic, Stage 4, guidance only): starts with "Decide" · has options a group could argue either way · rests on uncertain information · tests an objective. A round counts as done once it has text and an objective.

**Pack checks** (deterministic, Stage 8; was the `reviewPack` AI call): per item, a short label and a fix route. Examples: briefing deck has no scene map or group diagram · N settings still proposed (How play works `#details`) · a prompt or debrief question names no event in its row ("Not linked to an event") · a follow-up in the same round as its trigger (same rule as the matrix conflict, so Review, Consequences and How play works always agree).

**Direct-mode checks** (Stages 1–2): every objective has a title, a behaviour and observable evidence · nothing left proposed · debrief time fits the session.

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
- Decisions: one round at a time with live wording checks (chosen in review); the B + D version is kept as an alternative board.
- Event placement editable in both the builder and the matrix (same field). Builder proposes, matrix finalises.
- Matrix issue list to agree before build; fixed blocks (brief, breaks) not editable in v1. **Debrief time is editable (settled 4 December 2026):** the default is 20 min per kept objective, the instructor can set any value, and a value set by hand is never recalculated. Seed: 90 min, set by hand ("Debrief · close").
- Map is a schematic. A real basemap for historical settings, and the APP-6 dashed-outline meaning, are still open.
- Group sizes split evenly by default; instructor-set sizes later.
- Export formats and who receives a share.
- Rehearse one fixed round, or any round (a round picker beside the title would cover it).
- Start: remember the last route per user, or ask every time? Direct mode is drawn for Stages 1–2 only.
- Duplicating a past game: which stages reset to Proposed, and which are cleared?
- Decisions: combine the fill-in sentence alternative with the drafts? A model-backed wording check could catch topics that start with "Decide".
- Outline-button contrast: raise the darker line with the PRIZM team as a token change.
