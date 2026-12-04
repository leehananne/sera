// Stepper: 8 stages — done, current, upcoming, needs review. Short labels from the v0.2 boards.
// Built here because no PRIZM component covers it. Checked: Breadcrumb (location trail,
// no done or review states), Tabs (view switching; PRIZM caps at 7), Navigation Menu
// (site flyouts), Progress (single bar, no named stages).
import { cn } from "@/lib/utils";
import { DIRECT_FRAME } from "@/model/nav";
import { STEPPER_STAGES, type StepperStage } from "@/model/stages";
import type { Game, StageId } from "@/model/types";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

type StepState = "done" | "current" | "upcoming";

interface StepperProps {
  game: Game;
  /** Stepper numbers (1–8) on screen: one, or 1 and 2 on the Direct page. */
  current: number[];
  needsReview: Set<StageId>;
}

function stepState(game: Game, s: StepperStage, current: number[]): StepState {
  if (current.includes(s.number)) return "current";
  const visited = game.progress.visited.includes(s.stageId);
  // Objectives open once a training need exists.
  if (s.number === 2 && visited && !game.frame.trainingNeed.value.trim() && !game.progress.visited.includes("setup")) {
    return "upcoming";
  }
  return visited ? "done" : "upcoming";
}

export function Stepper({ game, current, needsReview }: StepperProps) {
  return (
    <nav aria-label="Stages" className="border-b border-border bg-surface px-8">
      <ol className="flex items-stretch gap-2 overflow-x-auto">
        {STEPPER_STAGES.map((s) => {
          const state = stepState(game, s, current);
          const review = needsReview.has(s.stageId) && state !== "upcoming";
          const marker = (
            <span
              aria-hidden
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                state === "current" && "border-accent bg-surface text-accent",
                state === "done" && "border-fg bg-fg text-bg",
                state === "upcoming" && "border-border-strong bg-surface text-fg-muted",
                // Amber: to check (v0.2 §2). Red is kept for errors.
                review && "border-warning bg-surface text-warning",
              )}
            >
              {review ? "!" : state === "done" ? <Check className="h-3.5 w-3.5" /> : s.number}
            </span>
          );
          const label = (
            <span
              className={cn(
                "whitespace-nowrap text-sm",
                state === "current" ? "font-semibold text-fg" : "text-fg-muted",
              )}
            >
              {s.label}
            </span>
          );
          const srState = review
            ? ", needs review"
            : state === "done"
              ? ", visited"
              : state === "upcoming"
                ? ", not yet open"
                : "";
          const inner = (
            <>
              {marker}
              {label}
              <span className="sr-only">{srState}</span>
            </>
          );
          return (
            <li key={s.number} className="flex">
              {state === "upcoming" ? (
                <span className="flex h-12 items-center gap-2 px-2">{inner}</span>
              ) : (
                <Link
                  to={`/g/${game.id}/${s.stageId === "frame" && game.mode === "direct" ? DIRECT_FRAME.path : s.path}`}
                  aria-current={state === "current" ? "step" : undefined}
                  className={cn(
                    "flex h-12 items-center gap-2 rounded-sm px-2 transition-colors hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-accent",
                  )}
                >
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
