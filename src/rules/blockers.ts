// Continue is blocked only by errors (spec §4): empty training need, rounds over the session time.
// Proposed and Unresolved never block. Deterministic; not AI.

import type { Game, StageId } from "@/model/types";
import { minutesOver } from "./time-budget";

export interface Blocker {
  stage: StageId;
  /** Plain-language reason shown beside the disabled Continue button. No pronouns. */
  message: string;
}

export function blockers(game: Game, stage: StageId): Blocker[] {
  const out: Blocker[] = [];
  if (stage === "frame" && !game.frame.trainingNeed.value.trim()) {
    out.push({ stage, message: "Add a training need to continue." });
  }
  if (stage === "play") {
    const over = minutesOver(game);
    if (over > 0) {
      out.push({ stage, message: `Rounds run ${over} min over the session time. Shorten a block to continue.` });
    }
  }
  return out;
}
