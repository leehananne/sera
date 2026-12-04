// TaskChip (spec v0.2 §2): footer chip for undone work ("2 not placed") or an error ("Over session time").
// Links to the anchor where the work is; the anchor area uses the same style, so the two read as one thing.
// Built here: no PRIZM component covers a clickable status chip. Checked: Badge (a span, not interactive),
// Button (no dashed or status-tinted variant), Alert (block-level message, not a link). Logged as SD-06.
// Hash routing owns location.hash, so the anchor is scrolled to and focused in script, never via href="#…".
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type TaskTone = "todo" | "error";

export const taskToneClass: Record<TaskTone, string> = {
  todo: "border-dashed border-warning bg-proposed text-warning",
  error: "border-solid border-danger bg-danger-tint text-danger",
};

/** Scroll to and focus an element by id. Used by TaskChip and Fix ↗. */
export function goToAnchor(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

interface TaskChipProps {
  tone: TaskTone;
  /** Id of the area on the page where the work is. Without one the chip is plain status text. */
  target?: string;
  id?: string;
  children: ReactNode;
}

export function TaskChip({ tone, target, id, children }: TaskChipProps) {
  if (!target) {
    // Pills with a border are always clickable, so status without a destination has no border.
    return (
      <span id={id} className={cn("text-sm font-medium", tone === "error" ? "text-danger" : "text-warning")}>
        {children}
      </span>
    );
  }
  return (
    <button
      type="button"
      id={id}
      onClick={() => goToAnchor(target)}
      className={cn(
        "inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        taskToneClass[tone],
      )}
    >
      {children}
    </button>
  );
}
