// Time budget (spec §4–5). Deterministic; not AI.
import type { Game } from "@/model/types";

export function plannedMinutes(game: Game): number {
  return game.play.blocks.reduce((sum, b) => sum + (b.minutes.value || 0), 0);
}

/** Minutes over the session time; 0 when within budget or no session time set yet. */
export function minutesOver(game: Game): number {
  const session = game.setup.sessionMinutes.value;
  if (!session) return 0;
  return Math.max(0, plannedMinutes(game) - session);
}
