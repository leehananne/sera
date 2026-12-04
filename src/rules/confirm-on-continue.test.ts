import { NAV_PAGES } from "@/model/nav";
import { createEmptyGame } from "@/seed/empty";
import { createGulf1990 } from "@/seed/gulf-1990";
import { describe, expect, it } from "vitest";
import { confirmOnContinue, proposedOnScreen } from "./confirm-on-continue";
import { openItems } from "./open-items";

const page = (path: string) => {
  const p = NAV_PAGES.find((x) => x.path === path);
  if (!p) throw new Error(path);
  return p;
};

describe("Continue confirms the screen's answers, never generated items", () => {
  it("every nav page has a screen definition", () => {
    const g = createGulf1990();
    for (const p of NAV_PAGES) expect(() => proposedOnScreen(g, p)).not.toThrow();
  });

  it("confirms only the page being left", () => {
    const g = createGulf1990();
    expect(proposedOnScreen(g, page("setup"))).toBe(1);
    expect(confirmOnContinue(g, page("setup"))).toBe(1);
    expect(g.setup.facilitators.status).toBe("confirmed");
    expect(g.setup.facilitators.source).toBe("ai"); // provenance kept
    expect(g.consequences.method.status).toBe("proposed"); // another stage, untouched
  });

  it("leaves Unresolved alone", () => {
    const g = createGulf1990();
    confirmOnContinue(g, page("setup"));
    confirmOnContinue(g, page("consequences"));
    expect(g.setup.participantCount.status).toBe("unresolved");
    expect(g.consequences.uncertainty.status).toBe("unresolved");
    expect(g.consequences.method.status).toBe("confirmed");
  });

  it("never confirms generated items: each needs Accept", () => {
    const g = createGulf1990();
    for (const p of NAV_PAGES) confirmOnContinue(g, p);
    expect(g.frame.objectives.find((o) => o.id === "obj-wider")?.status).toBe("proposed");
    expect(g.scenario.events.find((e) => e.id === "evt-evacuation")?.status).toBe("proposed");
    expect(g.consequences.branches.every((b) => b.status === "proposed")).toBe(true);
    expect(g.consequences.conditions.every((c) => c.status === "proposed")).toBe(true);
    expect(g.review.trace.every((t) => t.status === "proposed")).toBe(true);
    expect(g.roles.links.find((l) => l.id === "lnk-sub")?.status).toBe("proposed");
  });

  it("confirms the play details and block minutes on How play works", () => {
    const g = createGulf1990();
    expect(proposedOnScreen(g, page("play"))).toBe(2);
    confirmOnContinue(g, page("play"));
    expect(g.play.details.explain.status).toBe("confirmed");
    expect(g.play.details.rhythm.status).toBe("confirmed");
  });

  it("clears changed-upstream on what it confirms", () => {
    const g = createGulf1990();
    g.roles.arrangement = { ...g.roles.arrangement, status: "proposed", changedUpstream: "setup" };
    confirmOnContinue(g, page("roles"));
    expect(g.roles.arrangement.status).toBe("confirmed");
    expect(g.roles.arrangement.changedUpstream).toBeUndefined();
  });

  it("logs a research event only when something was confirmed", () => {
    const g = createGulf1990();
    confirmOnContinue(g, page("setup"));
    confirmOnContinue(g, page("setup"));
    expect(g.log).toHaveLength(1);
    expect(g.log[0]).toMatchObject({ kind: "confirm-on-continue", path: "setup", detail: "1" });
  });

  it("walking the whole flow leaves every generated item and Unresolved answer open", () => {
    const g = createGulf1990();
    for (const p of NAV_PAGES) confirmOnContinue(g, p);
    const left = openItems(g);
    expect(left.filter((i) => i.status === "unresolved").map((i) => i.path).sort()).toEqual(
      ["consequences.uncertainty", "roles.relationships[rel-3]", "setup.participantCount"].sort(),
    );
    // Every remaining Proposed item is a list item (a generated card or row), not an answer.
    expect(left.filter((i) => i.status === "proposed").every((i) => i.path.endsWith("]"))).toBe(true);
  });

  it("empty seed: nothing to confirm on any page", () => {
    const g = createEmptyGame("e");
    for (const p of NAV_PAGES) expect(confirmOnContinue(g, p)).toBe(0);
  });
});
