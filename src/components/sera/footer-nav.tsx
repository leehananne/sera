// FooterNav (spec v0.2 §2): TaskChips · Back · Continue, bottom right, aligned to the content's right edge.
// Footer text only for a blocker or a count; never a "Next: …" description.
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { Blocker } from "@/rules/blockers";
import { TaskChip, type TaskTone } from "./task-chip";

export interface FooterTask {
  tone: TaskTone;
  label: string;
  /** Anchor id of the area holding the work. */
  target?: string;
}

interface FooterNavProps {
  onBack?: () => void;
  onContinue?: () => void;
  continueLabel?: string;
  /** Proposed answers on this page that Continue will confirm (decision 0004). Shown so confirming is never silent. */
  confirmCount?: number;
  blockers: Blocker[];
  tasks?: FooterTask[];
}

export function FooterNav({ onBack, onContinue, continueLabel, confirmCount = 0, blockers, tasks = [] }: FooterNavProps) {
  const blocked = blockers.length > 0;
  const describedBy = blocked
    ? blockers.map((_, i) => `continue-blocked-${i}`).join(" ")
    : confirmCount > 0
      ? "continue-confirms"
      : undefined;
  return (
    <footer className="flex flex-wrap items-center justify-end gap-3 bg-bg px-8 py-4">
      {blockers.map((b, i) => (
        <TaskChip key={b.message} id={`continue-blocked-${i}`} tone="error" target={b.target}>
          {b.message}
        </TaskChip>
      ))}
      {tasks.map((t) => (
        <TaskChip key={t.label} tone={t.tone} target={t.target}>
          {t.label}
        </TaskChip>
      ))}
      {!blocked && onContinue && confirmCount > 0 && (
        <Text as="span" id="continue-confirms" size="sm" variant="muted">
          {`Continue confirms ${confirmCount} proposed ${confirmCount === 1 ? "answer" : "answers"}`}
        </Text>
      )}
      {onBack && (
        <Button variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
      )}
      {onContinue && continueLabel && (
        <Button size="lg" onClick={onContinue} disabled={blocked} aria-describedby={describedBy}>
          {continueLabel}
        </Button>
      )}
    </footer>
  );
}
