// Trial 1 run 2: Gulf crisis, 2–6 August 1990. Spec §6.
// Every invention carries provenance.kind = 'invented'. Seed text is shown in the UI:
// British English, plain language, no topic codes, no pronouns.

import { confirmed, now, proposed, unresolved } from "@/model/field";
import type { Field, Game, Provenance } from "@/model/types";

const sourced = (citation: string): Provenance => ({ kind: "sourced", citation });
const invented: Provenance = { kind: "invented" };
const derived = <T>(value: T, reason?: string): Field<T> => ({
  value,
  status: "confirmed",
  source: "derived",
  reason,
  updatedAt: now(),
});

export const GULF_1990_ID = "gulf-1990";

export function createGulf1990(): Game {
  return {
    id: GULF_1990_ID,
    version: 1,
    updatedAt: now(),
    name: confirmed("Coalition Response Decision Game"),
    progress: {
      current: "play",
      visited: ["frame", "setup", "scenario", "roles", "play"],
    },

    frame: {
      trainingNeed: confirmed(
        "Mid-career officers need practice coordinating a multinational response while information is incomplete and the political picture keeps shifting.",
      ),
      startingAreas: confirmed(["Coalition coordination", "Decisions under uncertainty"]),
      objectives: [
        {
          id: "obj-coordinate",
          status: "confirmed",
          source: "ai",
          title: "Coordinate",
          text: "Coordinate a response across services and partner nations before acting.",
          evidence: "Each group's decision form names the partners consulted and the agreed sequence.",
          kept: true,
        },
        {
          id: "obj-adapt",
          status: "confirmed",
          source: "ai",
          title: "Adapt",
          text: "Adapt a plan when a report turns out to be wrong or late.",
          evidence: "Round 2 submissions show a revised plan after the border report is corrected.",
          kept: true,
        },
        {
          id: "obj-wider",
          status: "proposed",
          source: "ai",
          title: "Consider wider consequences",
          text: "Weigh diplomatic, legal and humanitarian effects alongside military options.",
          evidence: "Rationale for the Round 3 decision cites at least one non-military effect.",
          kept: true,
        },
      ],
      debriefMinutes: derived(60, "20 minutes per kept objective"),
    },

    setup: {
      profile: confirmed("Mid-career officers from operations, intelligence and logistics"),
      services: confirmed(["Air", "Land", "Sea", "Digital"]),
      participantCount: confirmed(16),
      sessionMinutes: confirmed(390),
      facilitators: proposed(2, "ai", "16 participants in person: one facilitator per two groups is usual."),
      delivery: confirmed("in-person"),
      constraints: confirmed("One room with breakout space; no classified material."),
    },

    scenario: {
      kind: confirmed("historical"),
      window: confirmed({ from: "1990-08-02", to: "1990-08-06" }),
      narrative: confirmed(
        "On 2 August 1990 @[ent-iraq-rg] crosses into Kuwait. @[ent-kuwait] is overwhelmed within hours. @[ent-saudi] faces a possible threat to the border. A partner @[ent-naval] is the nearest maritime force.",
      ),
      facts: [
        {
          id: "fact-invasion",
          status: "confirmed",
          source: "ai",
          text: "Iraqi forces invade Kuwait on 2 August 1990.",
          provenance: sourced("UN Security Council Resolution 660 (1990)"),
        },
        {
          id: "fact-660",
          status: "confirmed",
          source: "ai",
          text: "Resolution 660 condemns the invasion and demands immediate withdrawal (2 August 1990).",
          provenance: sourced("UN Security Council Resolution 660 (1990)"),
        },
        {
          id: "fact-661",
          status: "confirmed",
          source: "ai",
          text: "Resolution 661 imposes comprehensive sanctions on Iraq (6 August 1990).",
          provenance: sourced("UN Security Council Resolution 661 (1990)"),
        },
      ],
      entities: [
        {
          id: "ent-iraq-rg",
          status: "confirmed",
          source: "ai",
          name: "Republican Guard armoured division",
          short: "RG Armd Div",
          affiliation: "hostile",
          kind: "armour",
          echelon: "division",
          x: 0.42,
          y: 0.3,
          confidence: "confirmed",
          provenance: sourced("UN Security Council Resolution 660 (1990)"),
          visibleTo: "all",
        },
        {
          id: "ent-kuwait",
          status: "confirmed",
          source: "ai",
          name: "Kuwaiti armed forces",
          short: "KAF",
          affiliation: "friend",
          kind: "mechanised",
          echelon: "brigade",
          x: 0.55,
          y: 0.45,
          confidence: "confirmed",
          provenance: invented,
          visibleTo: "all",
        },
        {
          id: "ent-saudi",
          status: "confirmed",
          source: "user",
          name: "Saudi border authorities",
          short: "Saudi border",
          affiliation: "neutral",
          kind: "actor",
          x: 0.6,
          y: 0.7,
          confidence: "confirmed",
          provenance: invented,
          visibleTo: "all",
        },
        {
          id: "ent-naval",
          status: "proposed",
          source: "ai",
          name: "Partner naval task group",
          short: "Naval TG",
          affiliation: "friend",
          kind: "naval",
          x: 0.82,
          y: 0.55,
          confidence: "reported",
          provenance: invented,
          visibleTo: "grp-info",
        },
      ],
      decisions: [
        {
          id: "dec-r1",
          status: "confirmed",
          source: "user",
          roundId: "blk-r1",
          text: "Initial coalition response",
          objectiveId: "obj-coordinate",
        },
        {
          id: "dec-r2",
          status: "confirmed",
          source: "user",
          roundId: "blk-r2",
          text: "Reassess after the border report",
          objectiveId: "obj-adapt",
        },
        {
          id: "dec-r3",
          status: "confirmed",
          source: "user",
          roundId: "blk-r3",
          text: "Final recommendation and triggers",
          objectiveId: "obj-wider",
        },
      ],
      pressures: confirmed([
        "stakeholder",
        "uncertain-information",
        "limited-resources",
        "competing-priorities",
        "time",
      ]),
      // Titles, rounds and statuses match the Stage 6 board (docs/screens/Build-06-Play.png).
      events: [
        {
          id: "evt-mandate",
          status: "confirmed",
          source: "ai",
          title: "Partner message: support depends on a UN mandate",
          pressure: "stakeholder",
          roundId: "blk-r1",
          audience: "all",
          provenance: invented,
        },
        {
          id: "evt-border",
          status: "proposed",
          source: "ai",
          title: "Report: armour moving toward the Saudi border",
          pressure: "uncertain-information",
          roundId: "blk-r2",
          audience: "grp-info",
          provenance: invented,
        },
        {
          // Same round as the trigger on purpose: shows the matrix conflict.
          id: "evt-border-followup",
          status: "proposed",
          source: "ai",
          title: "Border report confirmed or denied",
          pressure: "uncertain-information",
          roundId: "blk-r2",
          audience: "all",
          provenance: invented,
          after: "evt-border",
        },
        {
          id: "evt-evacuation",
          status: "proposed",
          source: "ai",
          title: "Foreign nationals in Kuwait ask for evacuation",
          pressure: "competing-priorities",
          roundId: "blk-r3",
          audience: "all",
          provenance: invented,
        },
        {
          id: "evt-661",
          status: "confirmed",
          source: "ai",
          title: "Resolution 661 adopted: sanctions on Iraq",
          pressure: "fixed",
          roundId: "blk-r3",
          audience: "all",
          provenance: sourced("UN Security Council Resolution 661 (1990)"),
          locked: true,
        },
        {
          id: "evt-shipping",
          status: "proposed",
          source: "ai",
          title: "Shipping cover suspended; lift and fuel limited",
          pressure: "limited-resources",
          roundId: null,
          audience: "all",
          provenance: invented,
          entityId: "ent-naval",
        },
      ],
    },

    roles: {
      arrangement: confirmed("distinct"),
      groups: [
        { id: "grp-coord", status: "confirmed", source: "ai", name: "Coalition Coordination", size: 6, owns: "Coalition position and partner messages", chair: true },
        { id: "grp-mil", status: "confirmed", source: "ai", name: "Military Options", size: 5, owns: "Force posture and movement" },
        { id: "grp-info", status: "confirmed", source: "ai", name: "Information and Logistics", size: 5, owns: "Reports, assessments and sustainment" },
      ],
      placements: {
        "card-partner-liaison": "grp-coord",
        "card-legal-adviser": "grp-coord",
        "card-land-planner": "grp-mil",
        "card-air-planner": "grp-mil",
        "card-intel-analyst": "grp-info",
        "card-logistics-officer": "grp-info",
        "card-press-officer": "unsorted",
      },
      links: [
        { id: "lnk-auth", status: "confirmed", source: "ai", from: "grp-coord", to: "grp-mil", kind: "authority", value: "Approves force movement" },
        { id: "lnk-info", status: "confirmed", source: "ai", from: "grp-info", to: "grp-coord", kind: "information", value: "Assessed reports each round" },
        { id: "lnk-sub", status: "proposed", source: "ai", from: "grp-mil", to: "grp-coord", kind: "submission", value: "Options paper before decision" },
      ],
      relationships: [
        { id: "rel-1", status: "confirmed", source: "ai", a: "grp-coord", b: "grp-mil", value: "allied" },
        { id: "rel-2", status: "confirmed", source: "ai", a: "grp-coord", b: "grp-info", value: "close" },
        { id: "rel-3", status: "unresolved", source: "user", a: "grp-mil", b: "grp-info", value: "unknown" },
      ],
    },

    play: {
      // Matches the Stage 6 board: 45 + 60 + 15 + 60 + 45 + 60 + 15 + 90 = 390 minutes.
      blocks: [
        { id: "blk-brief", kind: "brief", label: "Brief", minutes: confirmed(45) },
        { id: "blk-r1", kind: "round", label: "Round 1", minutes: confirmed(60) },
        { id: "blk-break1", kind: "break", label: "Break", minutes: confirmed(15) },
        { id: "blk-r2", kind: "round", label: "Round 2", minutes: confirmed(60) },
        { id: "blk-lunch", kind: "break", label: "Lunch", minutes: confirmed(45) },
        { id: "blk-r3", kind: "round", label: "Round 3", minutes: confirmed(60) },
        { id: "blk-synth", kind: "synthesis", label: "Synthesis", minutes: confirmed(15) },
        { id: "blk-debrief", kind: "debrief", label: "Debrief · close", minutes: confirmed(90) },
      ],
      details: {
        formats: confirmed(["Shared update", "Group-only items", "The scene map"]),
        submission: confirmed([
          "Recommendation and outcome",
          "Coordination needed",
          "Assumptions",
          "Constraint or risk",
          "Stakeholder reactions",
          "Reconsideration trigger",
        ]),
        order: confirmed("Groups draft in parallel; the chair reconciles and submits"),
        end: confirmed("After Round 3; no win condition"),
        explain: proposed("fields", "ai", "Written in the six fields; rationale cards not used in this game."),
        rhythm: proposed([10, 25, 10, 15], "ai", "Update, assess, submit, integrate. Not asked yet."),
      },
    },

    consequences: {
      whoRules: confirmed("facilitators"),
      method: proposed("Facilitators agree a ruling against the branch table, then read the round update.", "ai"),
      uncertainty: unresolved("", "Decide before the session whether dice settle close calls."),
      conditions: [
        { id: "cond-cohesion", status: "proposed", source: "ai", name: "Coalition cohesion", levels: ["Fractured", "Strained", "Holding", "Strong"], start: 2, movedBy: ["evt-mandate", "evt-evacuation"] },
        { id: "cond-escalation", status: "proposed", source: "ai", name: "Risk of escalation", levels: ["Low", "Rising", "High"], start: 0, movedBy: ["evt-border"] },
      ],
      branches: [
        { id: "br-1", status: "proposed", source: "ai", eventId: "evt-border", ifChoice: "Forces repositioned on the unconfirmed report", then: "Iraqi media present the move as provocation.", effect: { conditionId: "cond-escalation", direction: "up" } },
        { id: "br-2", status: "proposed", source: "ai", eventId: "evt-border", ifChoice: "Report verified before acting", then: "Correction arrives in time; partners note the restraint.", effect: { conditionId: "cond-cohesion", direction: "up" } },
      ],
      procedure: proposed(
        [
          { who: "Lead facilitator", step: "Read submissions", detail: "Collect each group's decision form." },
          { who: "Both facilitators", step: "Rule", detail: "Match each choice to the branch table; agree any unexpected decision." },
          { who: "Lead facilitator", step: "Update", detail: "Move condition markers and read the round update." },
        ],
        "ai",
      ),
    },

    review: {
      beforeSession: [
        { id: "bs-uncertainty", text: "Decide whether dice settle close calls.", done: false, stage: "consequences" },
        { id: "bs-relationship", text: "Set the relationship between Military Options and Information and Logistics.", done: false, stage: "roles" },
        { id: "bs-room", text: "Book a breakout room for each group.", done: false },
      ],
    },

    pack: [],
    log: [],
  };
}
