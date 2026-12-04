// Upgrades games saved by an earlier build. Pure: unit-tested in store.test.ts.
// v1 → v2 (spec v0.2): game.mode and game.source; play details hold lists;
// review.trace; rehearsal reshaped (old rehearsals are dropped: none were ever written).
// v2 → v3 (Stage 6): play.lanes. Every step is idempotent, so one function covers both.

import type { Game, RhythmPhase } from "@/model/types";

const RHYTHM_PHASES = ["update", "assess", "submit", "integrate"];
const EXPLAIN_LABELS: Record<string, string> = {
  fields: "Written in the submission fields",
  "rationale-cards": "Rationale cards",
};

type Loose = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

const toList = (v: unknown): string[] =>
  Array.isArray(v) ? (v as string[]) : typeof v === "string" && v ? [v] : [];

export const STORE_VERSION = 3;

export function migrateGame(raw: Loose): Game {
  const g = structuredClone(raw);
  g.mode ??= "guided";
  g.source ??= { kind: "blank" };

  g.play.lanes ??= { value: [], status: "empty", source: "default", updatedAt: new Date().toISOString() };
  const d = g.play?.details;
  if (d) {
    d.order.value = toList(d.order.value);
    d.end.value = toList(d.end.value);
    d.explain.value = toList(d.explain.value).map((v) => EXPLAIN_LABELS[v] ?? v);
    const r = d.rhythm.value as unknown[];
    if (r.length && typeof r[0] === "number") {
      d.rhythm.value = (r as number[]).map<RhythmPhase>((minutes, i) => ({
        phase: RHYTHM_PHASES[i] ?? `phase ${i + 1}`,
        minutes,
      }));
    }
  }

  g.review ??= { beforeSession: [] };
  g.review.trace ??= [];
  if (g.review.rehearsal && !("phase" in g.review.rehearsal)) delete g.review.rehearsal;
  return g as Game;
}

export function migrateState(persisted: unknown, fromVersion: number): unknown {
  if (fromVersion >= STORE_VERSION || !persisted || typeof persisted !== "object") return persisted;
  const s = persisted as Loose;
  const games: Loose = {};
  for (const [id, g] of Object.entries(s.games ?? {})) games[id] = migrateGame(g as Loose);
  const versions: Loose = {};
  for (const [id, list] of Object.entries(s.versions ?? {}))
    versions[id] = (list as Loose[]).map((v) => ({ ...v, game: migrateGame(v.game) }));
  return { ...s, games, versions };
}
