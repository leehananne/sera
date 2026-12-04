// Matrix issues (spec v0.2 §5, Stage 6). Deterministic; not AI. Copy has no pronouns.
//   error:   over the session time (also blocks Continue, see blockers.ts)
//   error:   follow-up event in the same round as, or before, its trigger (conflict)
//   warning: more than two events in a round
//   warning: a round with no pressure
//   warning: a reported item shared with everyone
//   warning: every round turns on a partner message
// Not placed: events with no round, and chosen pressures with no event.
// Fixed historical updates are not counted in a round's load or pressure.

import type { Block, Game, GameEvent, Pressure } from "@/model/types";
import { minutesOver } from "./time-budget";

export type Severity = "error" | "warning";

export interface MatrixIssue {
  id: string;
  severity: Severity;
  /** Short label for the issue bar. */
  text: string;
  /** Event to select when the issue is opened. */
  eventId?: string;
}

export interface EventProblem {
  severity: Severity;
  /** Sentence shown in the event inspector. */
  text: string;
}

export interface MatrixReport {
  issues: MatrixIssue[];
  byEvent: Record<string, EventProblem[]>;
  unplaced: GameEvent[];
  /** Chosen pressures with no event at all. */
  gaps: Pressure[];
  rounds: Block[];
}

export const rounds = (game: Game) => game.play.blocks.filter((b) => b.kind === "round");

export function matrixReport(game: Game): MatrixReport {
  const issues: MatrixIssue[] = [];
  const byEvent: Record<string, EventProblem[]> = {};
  const add = (eventId: string, p: EventProblem) => (byEvent[eventId] ??= []).push(p);
  const rs = rounds(game);
  const order = (roundId: string | null) => rs.findIndex((r) => r.id === roundId);
  const events = game.scenario.events;
  const placed = (e: GameEvent) => e.roundId !== null && order(e.roundId) >= 0;

  const over = minutesOver(game);
  if (over > 0) issues.push({ id: "over-time", severity: "error", text: `Over the session by ${over} min` });

  for (const e of events) {
    if (e.after && placed(e)) {
      const trigger = events.find((t) => t.id === e.after);
      if (trigger && (!placed(trigger) || order(e.roundId) <= order(trigger.roundId))) {
        add(e.id, {
          severity: "error",
          text: "Placed in the same round as, or before, the event being followed up. Move to a later round.",
        });
        issues.push({ id: `conflict-${e.id}`, severity: "error", text: `${e.title} · before the trigger`, eventId: e.id });
      }
    }
    if (e.confidence === "reported" && e.audience === "all" && placed(e)) {
      add(e.id, {
        severity: "warning",
        text: "Unconfirmed report shared with everyone: no group has to pass the report on.",
      });
      issues.push({ id: `reported-${e.id}`, severity: "warning", text: `${e.title} · shared with everyone`, eventId: e.id });
    }
  }

  for (const r of rs) {
    const load = events.filter((e) => e.roundId === r.id && !e.locked);
    if (load.length > 2) {
      const text = `${r.label} carries ${load.length} events in ${r.minutes.value} min. Move one or lengthen the round.`;
      for (const e of load) add(e.id, { severity: "warning", text });
      issues.push({
        id: `load-${r.id}`,
        severity: "warning",
        text: `${r.label}: ${load.length} events in ${r.minutes.value} min`,
        eventId: load[load.length - 1].id,
      });
    }
    if (load.length === 0) issues.push({ id: `empty-${r.id}`, severity: "warning", text: `${r.label} has no pressure` });
  }

  const partnerRounds = rs.filter((r) => events.some((e) => e.roundId === r.id && /partner/i.test(e.title)));
  if (rs.length > 1 && partnerRounds.length === rs.length) {
    const first = events.find((e) => placed(e) && /partner/i.test(e.title));
    issues.push({ id: "partner", severity: "warning", text: "Every round turns on a partner message", eventId: first?.id });
  }

  const unplaced = events.filter((e) => !placed(e));
  const gaps = game.scenario.pressures.value.filter((p) => !events.some((e) => e.pressure === p));
  return { issues, byEvent, unplaced, gaps, rounds: rs };
}
