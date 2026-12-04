// Continue is blocked only by errors (spec §4): empty training need, rounds over the session time.
// Proposed and Unresolved never block. Deterministic; not AI.

import type { Game, StageId } from "@/model/types";
import { minutesOver } from "./time-budget";

export interface Blocker {
  stage: StageId;
  /** Short plain-language reason, shown as a red footer chip beside the disabled Continue. No pronouns. */
  message: string;
  /** Anchor id where the problem is fixed. */
  target?: string;
}

export function blockers(game: Game, stage: StageId): Blocker[] {
  const out: Blocker[] = [];
  if (stage === "frame" && !game.frame.trainingNeed.value.trim()) {
    out.push({ stage, message: "Training need missing", target: "training-need" });
  }
  if (stage === "play") {
    const over = minutesOver(game);
    if (over > 0) {
      out.push({ stage, message: `Over session time by ${over} min`, target: "issues" });
    }
  }
  return out;
}
