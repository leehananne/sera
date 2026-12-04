// FixLink (spec v0.2 §2): "Fix ↗", the one label for any action that fixes a problem,
// whether it opens another screen or an edit box in place. Amber to check, red to unblock.
// PRIZM Button (outline, sm) in the TaskChip tones (SD-06). The arrow is hidden from screen readers;
// `itemLabel` names what gets fixed.
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { type TaskTone, taskToneClass } from "./task-chip";

interface FixLinkProps {
  tone: TaskTone;
  onFix: () => void;
  itemLabel: string;
}

export function FixLink({ tone, onFix, itemLabel }: FixLinkProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onFix}
      aria-label={`Fix: ${itemLabel}`}
      className={cn("border-solid", taskToneClass[tone], "bg-surface")}
    >
      Fix
      <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
    </Button>
  );
}
