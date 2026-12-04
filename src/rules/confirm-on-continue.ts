// Continue confirms the screen's answers, never generated items
// (settled 4 December 2026, docs/decisions/0004, replacing 0003). Deterministic; not AI.
//   - Proposed → Confirmed for each answer (a Field) to the page's own questions.
//   - Items Sera generates as cards or rows (every Tracked list item: objectives, events,
//     branches, debrief questions, fixes) are never confirmed here: each needs Accept.
//   - Unresolved stays Unresolved (a deliberate "decide later"); empty stays empty.
//   - changedUpstream is cleared on what it confirms.

import { now } from "@/model/field";
import type { NavPage } from "@/model/nav";
import type { Field, Game } from "@/model/types";

type Node = Record<string, unknown>;
const isObj = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
const isField = (v: Node) => "value" in v && "status" in v && "updatedAt" in v;
const isTracked = (v: Node) => typeof v.id === "string" && "status" in v && "source" in v;

/** The answers each page asks for. A part may be a single Field or a section holding Fields. */
const SCREENS: Record<string, ((g: Game) => unknown)[]> = {
  "frame?step=need": [(g) => g.frame.trainingNeed, (g) => g.frame.startingAreas],
  "frame?step=objectives": [(g) => g.frame.debriefMinutes],
  "frame?mode=direct": [(g) => g.frame.trainingNeed, (g) => g.frame.startingAreas, (g) => g.frame.debriefMinutes],
  setup: [(g) => g.setup],
  "scenario/scene": [(g) => g.scenario.kind, (g) => g.scenario.window, (g) => g.scenario.narrative],
  "scenario/decisions": [],
  "scenario/events": [(g) => g.scenario.pressures],
  roles: [(g) => g.roles.arrangement],
  // Block minutes and the six details.
  play: [(g) => g.play.blocks, (g) => g.play.details],
  consequences: [
    (g) => g.consequences.whoRules,
    (g) => g.consequences.method,
    (g) => g.consequences.uncertainty,
    (g) => g.consequences.procedure,
  ],
  review: [],
};

/** Visit every Proposed Field a page asks for. Tracked items are skipped with everything inside them. */
function eachProposed(game: Game, page: NavPage, visit: (f: Field<unknown>) => void) {
  const walk = (node: unknown) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!isObj(node)) return;
    if (isField(node)) {
      if (node.status === "proposed") visit(node as unknown as Field<unknown>);
      return; // a Field's value is the answer itself
    }
    if (isTracked(node)) return; // generated item: needs Accept
    Object.values(node).forEach(walk);
  };
  for (const get of SCREENS[page.path] ?? []) walk(get(game));
}

/** How many answers Continue would confirm on this page. */
export function proposedOnScreen(game: Game, page: NavPage): number {
  let n = 0;
  eachProposed(game, page, () => n++);
  return n;
}

/** Confirm in place (call inside a store update). Returns the number confirmed. */
export function confirmOnContinue(draft: Game, page: NavPage): number {
  let n = 0;
  const at = now();
  eachProposed(draft, page, (f) => {
    f.status = "confirmed";
    delete f.changedUpstream;
    f.updatedAt = at;
    n++;
  });
  // Research analytics only; never shown to instructors.
  if (n > 0) draft.log.push({ at, kind: "confirm-on-continue", path: page.path, detail: String(n) });
  return n;
}
