import { beforeEach, describe, expect, it } from "vitest";

// Minimal in-memory localStorage for the persist middleware.
const mem = new Map<string, string>();
globalThis.localStorage = {
  getItem: (k) => mem.get(k) ?? null,
  setItem: (k, v) => void mem.set(k, v),
  removeItem: (k) => void mem.delete(k),
  clear: () => mem.clear(),
  key: (i) => [...mem.keys()][i] ?? null,
  get length() {
    return mem.size;
  },
} as Storage;

const { useSera, STORAGE_KEY } = await import("./store");
const { GULF_1990_ID } = await import("@/seed/gulf-1990");

beforeEach(() => useSera.getState().resetToSeed("gulf"));

describe("store", () => {
  it("starts with the gulf seed", () => {
    expect(Object.keys(useSera.getState().games)).toEqual([GULF_1990_ID]);
  });

  it("autosaves every change to localStorage", () => {
    useSera.getState().update(GULF_1990_ID, "Rename", (d) => {
      d.name.value = "Renamed";
    });
    expect(mem.get(STORAGE_KEY)).toContain("Renamed");
  });

  it("undo restores the last change only", () => {
    const s = useSera.getState();
    s.update(GULF_1990_ID, "A", (d) => void (d.setup.participantCount.value = 18));
    s.update(GULF_1990_ID, "B", (d) => void (d.setup.participantCount.value = 20));
    useSera.getState().undoLast();
    expect(useSera.getState().games[GULF_1990_ID].setup.participantCount.value).toBe(18);
    expect(useSera.getState().undo).toBeNull();
  });

  it("stores a version only the first time a stage completes", () => {
    const id = useSera.getState().createGame("New");
    useSera.getState().completeStage(id, "frame");
    useSera.getState().completeStage(id, "frame");
    const st = useSera.getState();
    expect(st.versions[id]).toHaveLength(1);
    expect(st.games[id].version).toBe(1);
    expect(st.games[id].progress.current).toBe("setup");
    expect(st.games[id].progress.visited).toEqual(["frame", "setup"]);
  });

  it("Continue's confirmations and the stage move undo together", async () => {
    const { confirmOnContinue } = await import("@/rules/confirm-on-continue");
    const { NAV_PAGES } = await import("@/model/nav");
    const setupPage = NAV_PAGES.find((p) => p.path === "setup")!;
    useSera.getState().completeStage(GULF_1990_ID, "setup", (d) => void confirmOnContinue(d, setupPage));
    expect(useSera.getState().games[GULF_1990_ID].setup.facilitators.status).toBe("confirmed");
    useSera.getState().undoLast();
    expect(useSera.getState().games[GULF_1990_ID].setup.facilitators.status).toBe("proposed");
  });

  it("duplicates a game under a new id, answers back to Proposed", () => {
    const id = useSera.getState().duplicateGame(GULF_1990_ID)!;
    expect(id).not.toBe(GULF_1990_ID);
    const copy = useSera.getState().games[id];
    const src = useSera.getState().games[GULF_1990_ID];
    expect(copy.name.value).toMatch(/\(copy\)$/);
    expect(copy.name.status).toBe("confirmed");
    expect(copy.mode).toBe("direct");
    expect(copy.source).toEqual({ kind: "duplicate", gameId: GULF_1990_ID });
    expect(copy.progress).toEqual({ current: "frame", visited: ["frame"] });
    expect(copy.frame.trainingNeed.status).toBe("proposed");
    expect(copy.frame.trainingNeed.reason).toMatch(/^Carried over from /);
    expect(copy.frame.objectives.every((o) => o.status === "proposed")).toBe(true);
    expect(copy.play.blocks.every((b) => b.minutes.status === "proposed")).toBe(true);
    expect(copy.setup.participantCount.status).toBe("unresolved"); // unresolved stays
    expect(copy.log).toEqual([]);
    expect(src.frame.trainingNeed.status).toBe("confirmed"); // source untouched
  });

  it("switches the way of working, undoably", () => {
    useSera.getState().setMode(GULF_1990_ID, "direct");
    expect(useSera.getState().games[GULF_1990_ID].mode).toBe("direct");
    useSera.getState().undoLast();
    expect(useSera.getState().games[GULF_1990_ID].mode).toBe("guided");
  });

  it("creates a game with a route", () => {
    const id = useSera.getState().createGame("Test", "direct", { kind: "document", fileName: "tna.docx" });
    const g = useSera.getState().games[id];
    expect(g.mode).toBe("direct");
    expect(g.source).toEqual({ kind: "document", fileName: "tna.docx" });
  });

  it("empty seed starts with no games", () => {
    useSera.getState().resetToSeed("empty");
    expect(useSera.getState().games).toEqual({});
  });
});
