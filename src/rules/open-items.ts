// Open items: Proposed and Unresolved answers carried forward (spec §4).
// Deterministic; not AI.

import { isOpen } from "@/model/field";
import type { Game, StageId, Status } from "@/model/types";
import { STAGE_ORDER } from "@/model/stages";

export interface OpenItem {
  stage: StageId;
  /** Dotted path inside the stage, e.g. "setup.facilitators" or "scenario.events[evt-shipping]". */
  path: string;
  status: Extract<Status, "proposed" | "unresolved">;
  changedUpstream?: StageId;
}

type Node = Record<string, unknown>;
const isObj = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);
const isField = (v: Node) => "value" in v && "status" in v && "updatedAt" in v;
const isTracked = (v: Node) => typeof v.id === "string" && "status" in v && "source" in v;

function walk(node: unknown, path: string, stage: StageId, out: OpenItem[]) {
  if (Array.isArray(node)) {
    node.forEach((item, i) => {
      const key = isObj(item) && typeof item.id === "string" ? item.id : String(i);
      walk(item, `${path}[${key}]`, stage, out);
    });
    return;
  }
  if (!isObj(node)) return;
  if (isField(node) || isTracked(node)) {
    const status = node.status as Status;
    if (isOpen(status)) {
      out.push({
        stage,
        path,
        status: status as OpenItem["status"],
        changedUpstream: node.changedUpstream as StageId | undefined,
      });
    }
    // A Field's value is the answer itself; don't descend into it.
    if (isField(node)) return;
  }
  for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`, stage, out);
}

export function openItems(game: Game): OpenItem[] {
  const out: OpenItem[] = [];
  for (const stage of STAGE_ORDER) walk(game[stage], stage, stage, out);
  return out;
}

export function openItemsByStage(game: Game): Record<StageId, number> {
  const counts = Object.fromEntries(STAGE_ORDER.map((s) => [s, 0])) as Record<StageId, number>;
  for (const item of openItems(game)) counts[item.stage]++;
  return counts;
}

/** Stages with a field changed upstream: the stepper shows "!". */
export function stagesNeedingReview(game: Game): Set<StageId> {
  return new Set(openItems(game).filter((i) => i.changedUpstream).map((i) => i.stage));
}
