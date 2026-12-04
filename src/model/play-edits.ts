// Stage 6 edits. Pure mutators on a draft Game (call inside a store update, so each is one undoable change).
// Refusals return a plain-language message; no pronouns.

import { now } from "./field";
import { PRESSURES } from "./pressures";
import type { Field, Game, GameEvent, Pressure, RhythmPhase, Status, Tracked } from "./types";

export const ROUND_MIN = 30;
export const ROUND_MAX = 120;
export const ROUND_STEP = 5;

const isRound = (g: Game, blockId: string) => g.play.blocks.some((b) => b.id === blockId && b.kind === "round");
const label = (g: Game, blockId: string | null) => g.play.blocks.find((b) => b.id === blockId)?.label ?? "Not placed";

/** Move an event to a round, or out of the rounds (null). Returns a refusal message, or null when moved. */
export function moveEvent(g: Game, eventId: string, roundId: string | null): string | null {
  const e = g.scenario.events.find((x) => x.id === eventId);
  if (!e) return null;
  if (e.locked) return `${e.title.split(":")[0]} is a fixed historical update and stays in ${label(g, e.roundId)}.`;
  if (roundId !== null && !isRound(g, roundId)) return "Events land in a round. Brief, breaks, synthesis and debrief take no events.";
  e.roundId = roundId;
  return null;
}

/** −/+ on a round header. Instructor action: the length becomes Confirmed and set by hand. */
export function adjustRound(g: Game, blockId: string, delta: number): void {
  const b = g.play.blocks.find((x) => x.id === blockId && x.kind === "round");
  if (!b) return;
  const value = Math.min(ROUND_MAX, Math.max(ROUND_MIN, b.minutes.value + delta));
  b.minutes = { ...b.minutes, value, status: "confirmed", source: "user", updatedAt: now() };
}

/** Accept toggle: Proposed ↔ Confirmed. Source and reason are kept. Other statuses are left alone. */
export function toggleAccept(item: { status: Status; updatedAt?: string } & Partial<Tracked>): void {
  if (item.status === "proposed") item.status = "confirmed";
  else if (item.status === "confirmed") item.status = "proposed";
  else return;
  delete item.changedUpstream;
  if ("updatedAt" in item) item.updatedAt = now();
}

export function updateEvent(
  g: Game,
  eventId: string,
  patch: Partial<Pick<GameEvent, "title" | "pressure" | "audience">>,
): void {
  const e = g.scenario.events.find((x) => x.id === eventId);
  if (!e || e.locked) return;
  Object.assign(e, patch);
}

export function removeEvent(g: Game, eventId: string): void {
  g.scenario.events = g.scenario.events.filter((e) => e.id !== eventId || e.locked);
}

/** "Add" beside a chosen pressure with no event: a placeholder event, Proposed and not placed. */
export function addEventForPressure(g: Game, pressure: Pressure, id: string): void {
  g.scenario.events.push({
    id,
    status: "proposed",
    source: "default",
    title: `New event: ${PRESSURES[pressure].label.toLowerCase()}`,
    pressure,
    roundId: null,
    audience: "all",
    provenance: { kind: "invented" },
  });
}

/** Save from a Details row's edit box: one value per line. Instructor action, so Confirmed. */
export function setValues<T>(f: Field<T>, value: T): void {
  f.value = value;
  f.status = "confirmed";
  f.source = "user";
  delete f.changedUpstream;
  f.updatedAt = now();
}

export const formatRhythm = (p: RhythmPhase) => `${p.minutes} min ${p.phase}`;

/** "10 min update" → { minutes: 10, phase: "update" }. Null when the line does not read that way. */
export function parseRhythm(line: string): RhythmPhase | null {
  const m = line.trim().match(/^(\d{1,3})\s*min(?:utes?)?\s+(.+)$/i);
  return m ? { minutes: Number(m[1]), phase: m[2].trim() } : null;
}
