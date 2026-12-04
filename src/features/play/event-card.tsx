// EventCard (Stage 6 board): proposed = orange fill + dashed outline; confirmed = white; fixed = grey;
// pressure as a 4px left edge (SD-01, keyed by the legend). Drag to a round, or select and use the Round menu.
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PRESSURES } from "@/model/pressures";
import type { GameEvent } from "@/model/types";
import type { EventProblem } from "@/rules/matrix-issues";

interface EventCardProps {
  event: GameEvent;
  problems: EventProblem[];
  selected: boolean;
  onSelect: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

export function EventCard({ event: e, problems, selected, onSelect, onDragStart, onDragEnd }: EventCardProps) {
  const error = problems.some((p) => p.severity === "error");
  const tag = e.locked
    ? { label: "Fixed", variant: "subtle" as const }
    : error
      ? { label: "Conflict", variant: "danger" as const }
      : problems.length
        ? { label: "Check", variant: "warning" as const }
        : e.status === "proposed"
          ? { label: "Proposed", variant: "warning" as const }
          : null;
  return (
    <button
      type="button"
      id={`event-${e.id}`}
      draggable={!e.locked}
      onDragStart={(ev) => {
        ev.dataTransfer.setData("text/plain", e.id);
        ev.dataTransfer.effectAllowed = "move";
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex w-full flex-col items-start gap-1 rounded-sm border-l-4 px-2 py-1.5 text-left text-xs font-semibold leading-4 text-fg",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        e.locked
          ? "cursor-pointer border border-l-4 border-border-strong border-l-fg-subtle bg-bg-muted"
          : e.status === "proposed"
            ? cn("cursor-grab bg-proposed outline-1 -outline-offset-1 outline-dashed outline-warning", PRESSURES[e.pressure].edge)
            : cn("cursor-grab border border-l-4 border-border-strong bg-surface", PRESSURES[e.pressure].edge),
        selected && "ring-2 ring-accent ring-offset-1 ring-offset-surface",
      )}
    >
      {tag && <Badge variant={tag.variant}>{tag.label}</Badge>}
      <span>{e.title}</span>
      <span className="sr-only">
        {`, ${PRESSURES[e.pressure].label}`}
        {e.locked ? "" : ", drag to another round or select to move"}
      </span>
    </button>
  );
}
