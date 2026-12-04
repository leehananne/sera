// "From a past game" (Start screen) and Duplicate on the games list.
// Board note: "Stages carried over start as Proposed, so each is reviewed again."
// Every confirmed answer and item becomes Proposed; unresolved and empty stay as they are.
// Open question in spec §8: which stages reset and which are cleared. Until settled, none are cleared.

import { now } from "./field";
import type { Game } from "./types";

function reopen(node: unknown, reason: string): void {
  if (Array.isArray(node)) {
    for (const n of node) reopen(n, reason);
    return;
  }
  if (!node || typeof node !== "object") return;
  const o = node as Record<string, unknown>;
  const isField = "value" in o && "status" in o && "updatedAt" in o;
  const isTracked = "id" in o && "status" in o && "source" in o;
  if ((isField || isTracked) && o.status === "confirmed") {
    o.status = "proposed";
    delete o.changedUpstream;
    if (isField) {
      o.reason = reason;
      o.updatedAt = now();
    }
  }
  // Field values can hold lists of plain objects (procedure steps); Tracked items have no nested Tracked.
  for (const [k, v] of Object.entries(o)) if (k !== "value" || !isField) reopen(v, reason);
}

export function carryOver(src: Game, id: string): Game {
  const g = structuredClone(src);
  const { name, log: _log, pack: _pack, ...rest } = g;
  reopen(rest, `Carried over from ${src.name.value || "a past game"}`);
  g.id = id;
  g.version = 0;
  g.updatedAt = now();
  g.name = { ...name, value: `${name.value} (copy)`, status: "confirmed", source: "user", updatedAt: now() };
  g.mode = "direct";
  g.source = { kind: "duplicate", gameId: src.id };
  g.progress = { current: "frame", visited: ["frame"] };
  g.review.beforeSession = g.review.beforeSession.map((b) => ({ ...b, done: false }));
  delete g.review.rehearsal;
  g.pack = [];
  g.log = [];
  return g;
}
