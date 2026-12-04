import { createEmptyGame } from "@/seed/empty";
import { createGulf1990 } from "@/seed/gulf-1990";
import { describe, expect, it } from "vitest";
import { blockers } from "./blockers";
import { openItems, openItemsByStage, stagesNeedingReview } from "./open-items";
import { minutesOver, plannedMinutes } from "./time-budget";

describe("time budget", () => {
  it("gulf seed fills the full day exactly", () => {
    const g = createGulf1990();
    expect(plannedMinutes(g)).toBe(390);
    expect(minutesOver(g)).toBe(0);
  });
  it("reports minutes over the session time", () => {
    const g = createGulf1990();
    g.play.blocks[1].minutes.value += 20;
    expect(minutesOver(g)).toBe(20);
  });
  it("empty seed has no budget to exceed", () => {
    expect(minutesOver(createEmptyGame("e"))).toBe(0);
  });
});

describe("blockers", () => {
  it("empty training need blocks the frame stage", () => {
    expect(blockers(createEmptyGame("e"), "frame")).toHaveLength(1);
    expect(blockers(createGulf1990(), "frame")).toHaveLength(0);
  });
  it("over-time rounds block the play stage", () => {
    const g = createGulf1990();
    expect(blockers(g, "play")).toHaveLength(0);
    g.setup.sessionMinutes.value = 360;
    expect(blockers(g, "play")[0]).toMatchObject({ message: "Over session time by 30 min", target: "issues" });
  });
  it("proposed and unresolved items never block", () => {
    const g = createGulf1990();
    for (const s of ["frame", "setup", "scenario", "roles", "consequences", "review"] as const) {
      expect(blockers(g, s)).toHaveLength(0);
    }
  });
});

describe("open items", () => {
  it("empty seed has none", () => {
    expect(openItems(createEmptyGame("e"))).toHaveLength(0);
  });
  it("gulf seed counts proposed and unresolved fields and items", () => {
    const g = createGulf1990();
    const items = openItems(g);
    const paths = items.map((i) => i.path);
    expect(paths).toContain("setup.facilitators");
    expect(paths).toContain("scenario.events[evt-shipping]");
    expect(paths).toContain("consequences.uncertainty");
    expect(paths).toContain("setup.participantCount"); // unresolved: confirm before the session
    expect(paths).toContain("review.trace[tr-coordinate]");
    expect(openItemsByStage(g).frame).toBe(1);
    expect(items.every((i) => i.status === "proposed" || i.status === "unresolved")).toBe(true);
  });
  it("flags stages with fields changed upstream", () => {
    const g = createGulf1990();
    expect(stagesNeedingReview(g).size).toBe(0);
    g.roles.groups[0] = { ...g.roles.groups[0], status: "proposed", changedUpstream: "setup" };
    expect([...stagesNeedingReview(g)]).toEqual(["roles"]);
  });
});
