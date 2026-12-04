import { addEventForPressure, adjustRound, moveEvent, parseRhythm, removeEvent, toggleAccept } from "@/model/play-edits";
import { NAV_PAGES } from "@/model/nav";
import { createEmptyGame } from "@/seed/empty";
import { createGulf1990 } from "@/seed/gulf-1990";
import { describe, expect, it } from "vitest";
import { footerTasks } from "./footer-tasks";
import { matrixReport } from "./matrix-issues";

const PRONOUNS = /\b(i|me|my|you|your|we|us|our|he|him|his|she|her|it|its|they|them|their)\b/i;
const play = NAV_PAGES.find((p) => p.path === "play")!;

describe("matrix issues", () => {
  it("gulf seed shows the board's one conflict and two not placed", () => {
    const r = matrixReport(createGulf1990());
    expect(r.issues.map((i) => `${i.severity} ${i.text}`)).toEqual(["error Border report confirmed or denied · before the trigger"]);
    expect(r.byEvent["evt-border-followup"][0].severity).toBe("error");
    expect(r.unplaced.map((e) => e.id)).toEqual(["evt-shipping"]);
    expect(r.gaps).toEqual(["time"]);
  });

  it("moving the follow-up after the trigger clears the conflict", () => {
    const g = createGulf1990();
    expect(moveEvent(g, "evt-border-followup", "blk-r3")).toBeNull();
    expect(matrixReport(g).issues.filter((i) => i.severity === "error")).toEqual([]);
  });

  it("a follow-up placed while the trigger is not placed is a conflict", () => {
    const g = createGulf1990();
    moveEvent(g, "evt-border", null);
    moveEvent(g, "evt-border-followup", "blk-r3");
    expect(matrixReport(g).issues.some((i) => i.id === "conflict-evt-border-followup")).toBe(true);
  });

  it("warns on a reported item shared with everyone", () => {
    const g = createGulf1990();
    g.scenario.events.find((e) => e.id === "evt-border")!.audience = "all";
    expect(matrixReport(g).issues.map((i) => i.text)).toContain("Report: armour moving toward the Saudi border · shared with everyone");
  });

  it("warns on more than two events in a round, and on a round with no pressure", () => {
    const g = createGulf1990();
    moveEvent(g, "evt-shipping", "blk-r2");
    moveEvent(g, "evt-mandate", "blk-r2");
    const texts = matrixReport(g).issues.map((i) => i.text);
    expect(texts).toContain("Round 2: 4 events in 60 min");
    expect(texts).toContain("Round 1 has no pressure");
  });

  it("fixed events count toward neither load nor pressure", () => {
    const g = createGulf1990();
    moveEvent(g, "evt-evacuation", "blk-r1");
    expect(matrixReport(g).issues.map((i) => i.text)).toContain("Round 3 has no pressure");
  });

  it("warns when every round turns on a partner message", () => {
    const g = createGulf1990();
    for (const r of ["blk-r2", "blk-r3"])
      g.scenario.events.push({ ...g.scenario.events[0], id: `p-${r}`, roundId: r });
    expect(matrixReport(g).issues.map((i) => i.text)).toContain("Every round turns on a partner message");
  });

  it("reports over time as an error", () => {
    const g = createGulf1990();
    adjustRound(g, "blk-r1", 10);
    expect(matrixReport(g).issues[0]).toMatchObject({ severity: "error", text: "Over the session by 10 min" });
  });

  it("copy has no pronouns", () => {
    const g = createGulf1990();
    g.scenario.events.find((e) => e.id === "evt-border")!.audience = "all";
    moveEvent(g, "evt-shipping", "blk-r2");
    adjustRound(g, "blk-r1", 10);
    const r = matrixReport(g);
    const texts = [...r.issues.map((i) => i.text), ...Object.values(r.byEvent).flat().map((p) => p.text)];
    texts.push(moveEvent(g, "evt-661", "blk-r1")!, moveEvent(g, "evt-mandate", "blk-brief")!);
    for (const t of texts) expect(t).not.toMatch(PRONOUNS);
  });

  it("empty seed: no rounds, no issues", () => {
    const r = matrixReport(createEmptyGame("e"));
    expect(r.issues).toEqual([]);
    expect(footerTasks(createEmptyGame("e"), play)).toEqual([]);
  });
});

describe("play edits", () => {
  it("refuses to move a fixed event or to drop on a non-round block", () => {
    const g = createGulf1990();
    expect(moveEvent(g, "evt-661", "blk-r1")).toMatch(/fixed historical update and stays in Round 3/);
    expect(moveEvent(g, "evt-mandate", "blk-lunch")).toMatch(/Events land in a round/);
    expect(g.scenario.events.find((e) => e.id === "evt-mandate")!.roundId).toBe("blk-r1");
  });

  it("round length moves in 5-minute steps between 30 and 120, set by hand", () => {
    const g = createGulf1990();
    adjustRound(g, "blk-r1", -5);
    const b = g.play.blocks.find((x) => x.id === "blk-r1")!;
    expect(b.minutes).toMatchObject({ value: 55, source: "user", status: "confirmed" });
    for (let i = 0; i < 20; i++) adjustRound(g, "blk-r1", -5);
    expect(b.minutes.value).toBe(30);
    adjustRound(g, "blk-brief", 5);
    expect(g.play.blocks[0].minutes.value).toBe(45); // fixed blocks unchanged
  });

  it("Accept toggles Proposed and Confirmed, and leaves Unresolved alone", () => {
    const g = createGulf1990();
    const e = g.scenario.events.find((x) => x.id === "evt-evacuation")!;
    toggleAccept(e);
    expect(e.status).toBe("confirmed");
    toggleAccept(e);
    expect(e.status).toBe("proposed");
    const u = g.consequences.uncertainty;
    toggleAccept(u);
    expect(u.status).toBe("unresolved");
  });

  it("adds a placeholder event for a pressure gap, and removes events except fixed ones", () => {
    const g = createGulf1990();
    addEventForPressure(g, "time", "evt-new");
    expect(matrixReport(g).gaps).toEqual([]);
    expect(g.scenario.events.at(-1)).toMatchObject({ title: "New event: time pressure", status: "proposed", roundId: null });
    removeEvent(g, "evt-new");
    removeEvent(g, "evt-661");
    expect(g.scenario.events.map((e) => e.id)).toContain("evt-661");
    expect(g.scenario.events.map((e) => e.id)).not.toContain("evt-new");
  });

  it("reads round rhythm lines", () => {
    expect(parseRhythm("10 min update")).toEqual({ minutes: 10, phase: "update" });
    expect(parseRhythm(" 25 minutes assess ")).toEqual({ minutes: 25, phase: "assess" });
    expect(parseRhythm("update for ten")).toBeNull();
  });
});

describe("footer tasks on How play works", () => {
  it("gulf seed: one to check (red, a conflict) and two not placed", () => {
    expect(footerTasks(createGulf1990(), play)).toEqual([
      { tone: "error", label: "1 to check", target: "issues" },
      { tone: "todo", label: "2 not placed", target: "tray" },
    ]);
  });
});
