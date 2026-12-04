// Footer TaskChips per page (spec v0.2 §2): undone work and things to check, each linked to its anchor.
// Errors that block Continue are separate (blockers.ts). Deterministic; not AI.

import type { NavPage } from "@/model/nav";
import type { Game } from "@/model/types";
import { matrixReport } from "./matrix-issues";

export interface Task {
  tone: "todo" | "error";
  label: string;
  target: string;
}

export function footerTasks(game: Game, page: NavPage): Task[] {
  if (page.path !== "play" || game.play.blocks.length === 0) return [];
  const r = matrixReport(game);
  const out: Task[] = [];
  const toCheck = r.issues.filter((i) => i.id !== "over-time"); // over time is a blocker chip of its own
  if (toCheck.length)
    out.push({
      tone: toCheck.some((i) => i.severity === "error") ? "error" : "todo",
      label: `${toCheck.length} to check`,
      target: "issues",
    });
  const notPlaced = r.unplaced.length + r.gaps.length;
  if (notPlaced) out.push({ tone: "todo", label: `${notPlaced} not placed`, target: "tray" });
  return out;
}
