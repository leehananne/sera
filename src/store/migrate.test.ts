import { createGulf1990 } from "@/seed/gulf-1990";
import { describe, expect, it } from "vitest";
import { migrateGame, migrateState } from "./migrate";

// A game as the v1 build saved it (spec v0.1 shapes).
function v1Game() {
  const g = structuredClone(createGulf1990()) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  delete g.mode;
  delete g.source;
  delete g.review.trace;
  delete g.play.lanes;
  g.play.details.order.value = "Groups draft in parallel";
  g.play.details.end.value = "After Round 3";
  g.play.details.explain.value = "fields";
  g.play.details.rhythm.value = [10, 25, 10, 15];
  g.review.rehearsal = { roundId: "blk-r2", fixes: [] };
  return g;
}

describe("migrate v1 → v2", () => {
  it("upgrades a v1 game to spec v0.2 shapes", () => {
    const g = migrateGame(v1Game());
    expect(g.mode).toBe("guided");
    expect(g.source).toEqual({ kind: "blank" });
    expect(g.play.details.order.value).toEqual(["Groups draft in parallel"]);
    expect(g.play.details.end.value).toEqual(["After Round 3"]);
    expect(g.play.details.explain.value).toEqual(["Written in the submission fields"]);
    expect(g.play.details.rhythm.value).toEqual([
      { phase: "update", minutes: 10 },
      { phase: "assess", minutes: 25 },
      { phase: "submit", minutes: 10 },
      { phase: "integrate", minutes: 15 },
    ]);
    expect(g.review.trace).toEqual([]);
    expect(g.play.lanes).toMatchObject({ value: [], status: "empty" });
    expect(g.review.rehearsal).toBeUndefined();
  });

  it("leaves a current game unchanged", () => {
    const g = createGulf1990();
    expect(migrateGame(g)).toEqual(g);
  });

  it("migrates games and stored versions, from v1 or v2", () => {
    const state = { games: { a: v1Game() }, versions: { a: [{ version: 1, stage: "frame", at: "", game: v1Game() }] } };
    const out = migrateState(state, 1) as typeof state;
    expect(out.games.a.mode).toBe("guided");
    expect(out.versions.a[0].game.mode).toBe("guided");
    expect(migrateState(state, 3)).toBe(state);
    const v2 = { games: { a: { ...createGulf1990(), play: { ...createGulf1990().play, lanes: undefined } } } };
    expect((migrateState(v2, 2) as typeof v2).games.a.play.lanes).toMatchObject({ value: [] });
  });
});
