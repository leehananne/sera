// Stepper: 8 stages — done, current, upcoming, needs review.
// Built here because no PRIZM component covers it. Checked: Breadcrumb (location trail,
// no done or review states), Tabs (view switching; PRIZM caps at 7), Navigation Menu
// (site flyouts), Progress (single bar, no named stages).
import { cn } from "@/lib/utils";
import { STEPPER_STAGES, type StepperStage } from "@/model/stages";
import type { Game, StageId } from "@/model/types";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

type StepState = "done" | "current" | "upcoming";

interface StepperProps {
  game: Game;
  /** Stepper number (1–8) for the page on screen. */
  current: number;
  needsReview: Set<StageId>;
}

function stepState(game: Game, s: StepperStage, current: number): StepState {
  if (s.number === current) return "current";
  const visited = game.progress.visited.includes(s.stageId);
  // Objectives open once a training need exists.
  if (s.number === 2 && visited && !game.frame.trainingNeed.value.trim() && !game.progress.visited.includes("setup")) {
    return "upcoming";
  }
  return visited ? "done" : "upcoming";
}

export function Stepper({ game, current, needsReview }: StepperProps) {
  return (
    <nav aria-label="Stages" className="border-b border-border bg-surface px-6">
      <ol className="flex items-stretch gap-1 overflow-x-auto">
        {STEPPER_STAGES.map((s) => {
          const state = stepState(game, s, current);
          const review = needsReview.has(s.stageId) && state !== "upcoming";
          const marker = (
            <span
              aria-hidden
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                state === "current" && "border-accent bg-accent text-accent-fg",
                state === "done" && "border-border-strong bg-surface text-fg",
                state === "upcoming" && "border-border bg-bg-muted text-fg-subtle",
                review && "border-danger text-danger",
              )}
            >
              {review ? "!" : state === "done" ? <Check className="h-3.5 w-3.5" /> : s.number}
            </span>
          );
          const label = (
            <span
              className={cn(
                "whitespace-nowrap text-sm",
                state === "current" ? "font-semibold text-fg" : state === "done" ? "text-fg-muted" : "text-fg-subtle",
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
                <span className="flex h-12 items-center gap-2 px-3">{inner}</span>
              ) : (
                <Link
                  to={`/g/${game.id}/${s.path}`}
                  aria-current={state === "current" ? "step" : undefined}
                  className={cn(
                    "flex h-12 items-center gap-2 border-b-2 px-3 transition-colors hover:bg-bg-muted",
                    state === "current" ? "border-accent" : "border-transparent",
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
