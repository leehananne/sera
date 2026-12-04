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

describe("Continue confirms what is on screen", () => {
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
    confirmOnContinue(g, page("consequences"));
    expect(g.consequences.uncertainty.status).toBe("unresolved");
    expect(g.consequences.method.status).toBe("confirmed");
    expect(g.consequences.branches.every((b) => b.status === "confirmed")).toBe(true);
  });

  it("does not confirm events that are not placed in a round", () => {
    const g = createGulf1990();
    confirmOnContinue(g, page("scenario/events"));
    const byId = Object.fromEntries(g.scenario.events.map((e) => [e.id, e.status]));
    expect(byId["evt-evacuation"]).toBe("confirmed");
    expect(byId["evt-shipping"]).toBe("proposed");
  });

  it("does not confirm removed objectives", () => {
    const g = createGulf1990();
    g.frame.objectives[2].kept = false;
    confirmOnContinue(g, page("frame?step=objectives"));
    expect(g.frame.objectives[2].status).toBe("proposed");
  });

  it("clears changed-upstream on what it confirms", () => {
    const g = createGulf1990();
    g.roles.groups[0] = { ...g.roles.groups[0], status: "proposed", changedUpstream: "setup" };
    confirmOnContinue(g, page("roles"));
    expect(g.roles.groups[0].changedUpstream).toBeUndefined();
  });

  it("logs a research event only when something was confirmed", () => {
    const g = createGulf1990();
    confirmOnContinue(g, page("setup"));
    confirmOnContinue(g, page("setup"));
    expect(g.log).toHaveLength(1);
    expect(g.log[0]).toMatchObject({ kind: "confirm-on-continue", path: "setup", detail: "1" });
  });

  it("walking the whole flow leaves only Unresolved and unplaced items open", () => {
    const g = createGulf1990();
    for (const p of NAV_PAGES) confirmOnContinue(g, p);
    const left = openItems(g).map((i) => `${i.status} ${i.path}`);
    expect(left.sort()).toEqual(
      ["proposed scenario.events[evt-shipping]", "unresolved consequences.uncertainty", "unresolved roles.relationships[rel-3]"].sort(),
    );
  });

  it("empty seed: nothing to confirm on any page", () => {
    const g = createEmptyGame("e");
    for (const p of NAV_PAGES) expect(confirmOnContinue(g, p)).toBe(0);
  });
});
