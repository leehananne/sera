// Left column of the Stage 6 board: Not placed yet (#tray) and Pressures in this game.
import { taskToneClass } from "@/components/sera/task-chip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { PRESSURES } from "@/model/pressures";
import type { Game, Pressure } from "@/model/types";
import type { MatrixReport } from "@/rules/matrix-issues";
import { useState } from "react";
import { PressureSwatch } from "./pressure-swatch";

interface TrayProps {
  report: MatrixReport;
  selectedId: string | null;
  dragging: boolean;
  onSelect: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDrop: (eventId: string) => void;
  onAdd: (p: Pressure) => void;
}

export function UnplacedTray({ report, selectedId, dragging, onSelect, onDragStart, onDragEnd, onDrop, onAdd }: TrayProps) {
  const n = report.unplaced.length + report.gaps.length;
  const [over, setOver] = useState(false);
  return (
    <section
      id="tray"
      aria-labelledby="tray-title"
      className={cn(
        "flex flex-col gap-2 rounded-lg border px-4 py-3",
        // Undone task area: same style as the footer chip that links here (v0.2 §2).
        n ? taskToneClass.todo : "border-border bg-surface",
        "text-fg",
        dragging && "outline-2 -outline-offset-4 outline-dashed outline-accent",
        over && "bg-selected",
      )}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const id = e.dataTransfer.getData("text/plain"); if (id) onDrop(id); }}
    >
      <div className="flex items-center justify-between">
        <h2 id="tray-title" className="text-sm font-semibold">
          Not placed yet
        </h2>
        <span className={cn("text-xs", n ? "font-semibold text-warning" : "text-fg-muted")}>{n ? `${n} to place` : "All placed"}</span>
      </div>
      {report.unplaced.map((e) => (
        <button
          key={e.id}
          type="button"
          draggable={!e.locked}
          onDragStart={(ev) => { ev.dataTransfer.setData("text/plain", e.id); onDragStart(e.id); }}
          onDragEnd={onDragEnd}
          onClick={() => onSelect(e.id)}
          aria-pressed={selectedId === e.id}
          className={cn(
            "flex items-center gap-2 rounded-md border bg-surface px-2 py-2 text-left text-xs text-fg",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            selectedId === e.id ? "border-accent" : "border-border-strong",
          )}
        >
          <PressureSwatch pressure={e.pressure} />
          <span className="flex-1">
            {e.title}
            <span className="sr-only">{`, ${PRESSURES[e.pressure].label}`}</span>
          </span>
          {e.status === "proposed" && <Badge variant="warning">Proposed</Badge>}
        </button>
      ))}
      {report.gaps.map((p) => (
        <div key={p} className="flex items-center gap-2 rounded-md border border-dashed border-border-strong bg-surface px-2 py-2 text-xs text-fg">
          <PressureSwatch pressure={p} />
          <span className="flex-1">{PRESSURES[p].label} · no event</span>
          <Button variant="outline" size="sm" onClick={() => onAdd(p)} aria-label={`Add an event for ${PRESSURES[p].label.toLowerCase()}`}>
            Add
          </Button>
        </div>
      ))}
      <Text size="sm" variant="muted" className="text-xs">
        Drop an event here to take the event out of a round.
      </Text>
    </section>
  );
}

export function PressureLegend({ game, onOpenBuilder }: { game: Game; onOpenBuilder: () => void }) {
  const keys: (Pressure | "fixed")[] = [...game.scenario.pressures.value];
  if (game.scenario.events.some((e) => e.pressure === "fixed")) keys.push("fixed");
  return (
    <Card>
      <CardHeader className="p-4 pb-2">
        <h2 className="text-sm font-semibold">Pressures in this game</h2>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 p-4 pt-0">
        {keys.length === 0 && (
          <Text size="sm" variant="muted">
            No pressures chosen yet.
          </Text>
        )}
        <ul className="flex flex-col gap-1.5">
          {keys.map((k) => {
            const n = game.scenario.events.filter((e) => e.pressure === k && e.roundId !== null).length;
            return (
              <li key={k} className="flex items-center gap-2 text-sm">
                <PressureSwatch pressure={k} />
                <span className="flex-1">{PRESSURES[k].label}</span>
                <span className="text-xs text-fg-muted">{n ? `${n} placed` : "none placed"}</span>
              </li>
            );
          })}
        </ul>
        <Button variant="link" size="sm" className="self-start px-0" onClick={onOpenBuilder}>
          Add events from the game builder
        </Button>
      </CardContent>
    </Card>
  );
}
