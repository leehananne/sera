// IssueBar (#issues, Stage 6 board): "N to check · M conflict" and one chip per issue.
// A chip with an event selects that event; an issue with no event is plain text (bordered pills are clickable).
import { taskToneClass } from "@/components/sera/task-chip";
import { cn } from "@/lib/utils";
import type { MatrixIssue } from "@/rules/matrix-issues";

export function IssueBar({ issues, onOpen }: { issues: MatrixIssue[]; onOpen: (eventId: string) => void }) {
  const errors = issues.filter((i) => i.severity === "error").length;
  return (
    <section id="issues" aria-labelledby="issues-title" className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
      <h2 id="issues-title" className="text-sm font-semibold">
        {issues.length === 0
          ? "Nothing to check"
          : `${issues.length} to check${errors ? ` · ${errors} ${errors === 1 ? "conflict" : "conflicts"}` : ""}`}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {issues.map((i) => {
          const tone = i.severity === "error" ? "error" : "todo";
          return (
            <li key={i.id}>
              {i.eventId ? (
                <button
                  type="button"
                  onClick={() => onOpen(i.eventId!)}
                  className={cn(
                    "inline-flex min-h-8 items-center gap-2 rounded-md border px-3 py-1 text-left text-xs font-medium",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    taskToneClass[tone],
                    "border-solid",
                  )}
                >
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-current" />
                  {i.text}
                  <span className="sr-only">{i.severity === "error" ? " (conflict): select the event" : ": select the event"}</span>
                </button>
              ) : (
                <span className={cn("inline-flex items-center gap-2 text-xs font-medium", tone === "error" ? "text-danger" : "text-warning")}>
                  <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-current" />
                  {i.text}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
