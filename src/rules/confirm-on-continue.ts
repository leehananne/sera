// Continue confirms what is on screen (settled 4 December 2026, docs/decisions/0003).
// Deterministic; not AI. Continue is an instructor action, so it may confirm.
//   - Proposed → Confirmed for every answer shown on the page being left.
//   - Unresolved stays Unresolved (a deliberate "decide later").
//   - Empty stays empty. Removed objectives and events not placed in a round stay as they are.
//   - changedUpstream is cleared on what it confirms.

import { now } from "@/model/field";
import type { NavPage } from "@/model/nav";
import type { Game } from "@/model/types";

type Node = Record<string, unknown>;
const isObj = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
const isField = (v: Node) => "value" in v && "status" in v && "updatedAt" in v;
const isTracked = (v: Node) => typeof v.id === "string" && "status" in v && "source" in v;

/** What a page shows. Paths are into the Game. Items failing `include` are skipped. */
interface ScreenPart {
  get: (g: Game) => unknown;
  include?: (item: Node) => boolean;
}

const placed = (e: Node) => e.roundId !== null && e.roundId !== undefined;
const kept = (o: Node) => o.kept !== false;

const SCREENS: Record<string, ScreenPart[]> = {
  "frame?step=need": [{ get: (g) => g.frame.trainingNeed }, { get: (g) => g.frame.startingAreas }],
  "frame?step=objectives": [{ get: (g) => g.frame.objectives, include: kept }, { get: (g) => g.frame.debriefMinutes }],
  setup: [{ get: (g) => g.setup }],
  "scenario/scene": [
    { get: (g) => g.scenario.kind },
    { get: (g) => g.scenario.window },
    { get: (g) => g.scenario.narrative },
    { get: (g) => g.scenario.facts },
    { get: (g) => g.scenario.entities },
  ],
  "scenario/decisions": [{ get: (g) => g.scenario.decisions }],
  "scenario/events": [{ get: (g) => g.scenario.pressures }, { get: (g) => g.scenario.events, include: placed }],
  roles: [{ get: (g) => g.roles }],
  play: [{ get: (g) => g.play }, { get: (g) => g.scenario.events, include: placed }],
  consequences: [{ get: (g) => g.consequences }],
  review: [],
};

/** Visit every Proposed Field or Tracked item a page shows. */
function eachProposed(game: Game, page: NavPage, visit: (n: Node) => void) {
  const walk = (node: unknown, include?: (n: Node) => boolean) => {
    if (Array.isArray(node)) {
      for (const item of node) if (!include || (isObj(item) && include(item))) walk(item);
      return;
    }
    if (!isObj(node)) return;
    if (isField(node) || isTracked(node)) {
      if (node.status === "proposed") visit(node);
      if (isField(node)) return; // a Field's value is the answer itself
    }
    for (const v of Object.values(node)) walk(v);
  };
  for (const part of SCREENS[page.path] ?? []) walk(part.get(game), part.include);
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
  eachProposed(draft, page, (node) => {
    node.status = "confirmed";
    node.changedUpstream = undefined;
    if ("updatedAt" in node) node.updatedAt = at;
    n++;
  });
  // Research analytics only; never shown to instructors.
  if (n > 0) draft.log.push({ at, kind: "confirm-on-continue", path: page.path, detail: String(n) });
  return n;
}
