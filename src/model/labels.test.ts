import { openItems } from "@/rules/open-items";
import { createGulf1990 } from "@/seed/gulf-1990";
import { describe, expect, it } from "vitest";
import { describeOpenItem } from "./labels";

const PRONOUNS = /\b(i|me|my|mine|you|your|yours|we|us|our|ours|he|him|his|she|her|hers|it|its|they|them|their|theirs)\b/i;

describe("open item labels", () => {
  const g = createGulf1990();
  const labels = openItems(g).map((i) => describeOpenItem(g, i));

  it("names every open item in plain language", () => {
    expect(labels).toContain("Facilitators");
    expect(labels).toContain("Link: Military Options to Coalition Coordination");
    expect(labels).toContain("Relationship: Military Options and Information and Logistics");
    expect(labels).toContain("Debrief question: Coordinate");
    for (const l of labels) expect(l).not.toMatch(/\w\.\w|\[|\]/);
  });

  it("uses no pronouns or topic codes", () => {
    for (const l of labels) {
      expect(l).not.toMatch(PRONOUNS);
      expect(l).not.toMatch(/\b[OR]\d\b/);
    }
  });
});

describe("seed copy", () => {
  it("gulf seed text has no pronouns", () => {
    const strings: string[] = [];
    JSON.stringify(createGulf1990(), (k, v) => {
      if (typeof v === "string" && !/^(id|.*Id|updatedAt|from|to|a|b|roundId|after|audience|visibleTo|source|status|kind)$/.test(k)) strings.push(v);
      return v;
    });
    const hits = strings.filter((s) => PRONOUNS.test(s.replace(/@\[[^\]]+\]/g, "")));
    expect(hits).toEqual([]);
  });
});
