// Plain-language labels for open items in the rail. UI copy: no codes, no pronouns.
import type { OpenItem } from "@/rules/open-items";
import type { Game, StageId } from "./types";

export const STAGE_LABELS: Record<StageId, string> = {
  frame: "Training need and objectives",
  setup: "Participants and session",
  scenario: "Scenario",
  roles: "Roles",
  play: "How play works",
  consequences: "Consequences",
  review: "Review and handover",
};

const FIELD_LABELS: Record<string, string> = {
  "frame.trainingNeed": "Training need",
  "frame.startingAreas": "Starting areas",
  "frame.debriefMinutes": "Debrief time",
  "setup.profile": "Participant profile",
  "setup.services": "Services",
  "setup.participantCount": "Number of participants",
  "setup.sessionMinutes": "Session time",
  "setup.facilitators": "Facilitators",
  "setup.delivery": "Delivery",
  "setup.constraints": "Constraints",
  "scenario.kind": "Scenario type",
  "scenario.window": "Time window",
  "scenario.narrative": "Scene narrative",
  "scenario.pressures": "Pressures",
  "roles.arrangement": "Group arrangement",
  "play.details.formats": "Decision formats",
  "play.details.submission": "Submission",
  "play.details.order": "Submission order",
  "play.details.end": "How a round ends",
  "play.details.explain": "How players explain decisions",
  "play.details.rhythm": "Round rhythm",
  "consequences.whoRules": "Who rules on consequences",
  "consequences.method": "Ruling method",
  "consequences.uncertainty": "Handling uncertainty",
  "consequences.procedure": "Procedure for unexpected decisions",
};

const LIST_LABELS: Record<string, string> = {
  objectives: "Objective",
  facts: "Fact",
  entities: "Actor or unit",
  decisions: "Decision",
  events: "Event",
  groups: "Group",
  links: "Link",
  relationships: "Relationship",
  conditions: "Condition",
  branches: "Consequence",
  blocks: "Block",
  trace: "Debrief question",
};

/** e.g. "scenario.events[evt-shipping]" → "Event: Shipping cover suspended in the northern Gulf". */
export function describeOpenItem(game: Game, item: OpenItem): string {
  if (FIELD_LABELS[item.path]) return FIELD_LABELS[item.path];
  const m = item.path.match(/\.(\w+)\[([^\]]+)\](?:\.(\w+))?$/);
  if (m) {
    const [, list, id, sub] = m;
    const parent = item.path.slice(0, item.path.indexOf(`.${list}[`));
    const owner = parent
      .split(".")
      .reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], game) as
      | Record<string, unknown>
      | undefined;
    const entries = owner?.[list] as Record<string, unknown>[] | undefined;
    const entry = entries?.find((e) => e.id === id);
    const group = (gid: unknown) => game.roles.groups.find((g) => g.id === gid)?.name ?? String(gid);
    const objective = (oid: unknown) => game.frame.objectives.find((o) => o.id === oid)?.title;
    const name = (entry?.title ??
      entry?.name ??
      entry?.label ??
      entry?.text ??
      entry?.ifChoice ??
      (list === "links" && entry ? `${group(entry.from)} to ${group(entry.to)}` : undefined) ??
      (list === "relationships" && entry ? `${group(entry.a)} and ${group(entry.b)}` : undefined) ??
      (list === "trace" && entry ? objective(entry.objectiveId) : undefined)) as
      | string
      | undefined;
    const kind = LIST_LABELS[list] ?? "Item";
    const subLabel = sub === "minutes" ? " time" : "";
    return name ? `${kind}${subLabel}: ${name}` : kind;
  }
  const last = item.path.split(".").pop() ?? item.path;
  return last.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}
