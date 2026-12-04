import { empty, now } from "@/model/field";
import type { Game, GameMode, GameSource } from "@/model/types";

/** A blank game: every screen must render a sensible empty state from this. */
export function createEmptyGame(
  id: string,
  name = "",
  mode: GameMode = "guided",
  source: GameSource = { kind: "blank" },
): Game {
  return {
    id,
    version: 0,
    updatedAt: now(),
    name: name ? { ...empty(name), status: "confirmed", source: "user" } : empty(""),
    mode,
    source,
    progress: { current: "frame", visited: ["frame"] },
    frame: {
      trainingNeed: empty(""),
      startingAreas: empty([]),
      objectives: [],
      debriefMinutes: { ...empty(0), source: "derived" },
    },
    setup: {
      profile: empty(""),
      services: empty([]),
      participantCount: empty(0),
      sessionMinutes: empty(0),
      facilitators: empty(0),
      delivery: empty("in-person"),
      constraints: empty(""),
    },
    scenario: {
      kind: empty("own"),
      narrative: empty(""),
      facts: [],
      entities: [],
      decisions: [],
      pressures: empty([]),
      events: [],
    },
    roles: {
      arrangement: empty("one"),
      groups: [],
      placements: {},
      links: [],
      relationships: [],
    },
    play: {
      blocks: [],
      lanes: empty([]),
      details: {
        formats: empty([]),
        submission: empty([]),
        order: empty([]),
        end: empty([]),
        explain: empty([]),
        rhythm: empty([]),
      },
    },
    consequences: {
      whoRules: empty("facilitators"),
      method: empty(""),
      uncertainty: empty(""),
      conditions: [],
      branches: [],
      procedure: empty([]),
    },
    review: { beforeSession: [], trace: [] },
    pack: [],
    log: [],
  };
}
