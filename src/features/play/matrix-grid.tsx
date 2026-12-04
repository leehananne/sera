// MatrixGrid (Stage 6 board): blocks as columns; rows for decision points, events and pressures,
// one lane per group, and Facilitators. Built in Sera (SD-07): PRIZM Table is a data table
// (rows of records, no drop targets or column tools). A native table keeps row and column headers
// for assistive tech; the List view is the keyboard and screen-reader path for moving events.
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ROUND_MAX, ROUND_MIN, ROUND_STEP } from "@/model/play-edits";
import type { Block, Game } from "@/model/types";
import type { MatrixReport } from "@/rules/matrix-issues";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { EventCard } from "./event-card";

const FIXED_WIDTH: Record<string, string> = { brief: "w-20", break: "w-[88px]", synthesis: "w-[104px]", debrief: "w-24" };

interface MatrixGridProps {
  game: Game;
  report: MatrixReport;
  selectedId: string | null;
  draggingId: string | null;
  onSelect: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDrop: (eventId: string, roundId: string) => void;
  onAdjust: (blockId: string, delta: number) => void;
}

export function MatrixGrid(p: MatrixGridProps) {
  const { game, report } = p;
  const blocks = game.play.blocks;
  const planned = blocks.reduce((s, b) => s + b.minutes.value, 0);
  const isRound = (b: Block) => b.kind === "round";
  const cellBg = (b: Block) => (isRound(b) ? "bg-surface" : "bg-bg-subtle");
  const lanes = [
    ...game.roles.groups.map((g) => ({ id: g.id, label: g.name, sub: "player group" })),
    { id: "facilitators", label: "Facilitators", sub: "control" },
  ];
  const laneText = (lane: string, blockId: string) =>
    game.play.lanes.value.find((c) => c.lane === lane && c.blockId === blockId)?.text;

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full min-w-[1020px] table-fixed border-collapse text-sm">
        <caption className="sr-only">Rounds and events across the session</caption>
        <colgroup>
          <col className="w-[136px]" />
          {blocks.map((b) => (
            <col key={b.id} className={isRound(b) ? undefined : FIXED_WIDTH[b.kind]} />
          ))}
        </colgroup>
        <thead>
          <tr>
            <td className="border-b border-border px-3 py-2 align-bottom text-xs text-fg-muted">{planned}-min plan</td>
            {blocks.map((b) => (
              <th key={b.id} scope="col" className={cn("border-b border-l border-border px-2 py-2 text-left align-top font-semibold", isRound(b) ? "bg-surface" : "bg-bg-muted")}>
                {isRound(b) ? <RoundHeader block={b} game={game} onAdjust={p.onAdjust} /> : (
                  <>
                    <span className="block text-sm break-words">{b.label}</span>
                    <span className="block text-xs font-normal text-fg-muted">{b.minutes.value} min</span>
                  </>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <RowHead label="Decision points" sub="linked to an objective" />
            {blocks.map((b) => {
              const d = game.scenario.decisions.find((x) => x.roundId === b.id);
              const obj = d?.objectiveId && game.frame.objectives.find((o) => o.id === d.objectiveId);
              return (
                <td key={b.id} className={cn("border-l border-t border-border p-2 align-top", cellBg(b))}>
                  {d && (
                    <div className="flex flex-col gap-1">
                      <span className="rounded-sm bg-fg px-2 py-1 text-xs font-semibold leading-4 text-bg">{d.text}</span>
                      {obj && <span className="px-2 text-xs text-fg-muted">Tests: {obj.title}</span>}
                    </div>
                  )}
                </td>
              );
            })}
          </tr>
          <tr>
            <RowHead label="Events and pressures" sub="drop on a round" />
            {blocks.map((b) => (
              <DropCell key={b.id} active={isRound(b)} dragging={!!p.draggingId} onDrop={(id) => p.onDrop(id, b.id)}>
                {game.scenario.events
                  .filter((e) => e.roundId === b.id)
                  .map((e) => (
                    <EventCard
                      key={e.id}
                      event={e}
                      problems={report.byEvent[e.id] ?? []}
                      selected={p.selectedId === e.id}
                      onSelect={() => p.onSelect(e.id)}
                      onDragStart={() => p.onDragStart(e.id)}
                      onDragEnd={p.onDragEnd}
                    />
                  ))}
              </DropCell>
            ))}
          </tr>
          {lanes.map((l) => (
            <tr key={l.id}>
              <RowHead label={l.label} sub={l.sub} />
              {blocks.map((b) => {
                const t = laneText(l.id, b.id);
                const dark = l.id === "facilitators" && !isRound(b);
                return (
                  <td key={b.id} className={cn("border-l border-t border-border p-2 align-top", cellBg(b))}>
                    {t && (
                      <span className={cn("block rounded-sm px-2 py-1 text-xs leading-4", dark ? "bg-fg text-bg" : "border border-border bg-surface text-fg")}>
                        {t}
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RowHead({ label, sub }: { label: string; sub: string }) {
  return (
    <th scope="row" className="border-t border-border px-3 py-2 text-left align-top">
      <span className="block text-sm font-semibold">{label}</span>
      <span className="block text-xs font-normal text-fg-muted">{sub}</span>
    </th>
  );
}

function RoundHeader({ block: b, game, onAdjust }: { block: Block; game: Game; onAdjust: (id: string, d: number) => void }) {
  const load = game.scenario.events.filter((e) => e.roundId === b.id && !e.locked).length;
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm">{b.label}</span>
      <div className="flex items-center gap-1" role="group" aria-label={`${b.label} length`}>
        <Button variant="outline" size="icon" aria-label={`Shorten ${b.label} by ${ROUND_STEP} minutes`} disabled={b.minutes.value <= ROUND_MIN} onClick={() => onAdjust(b.id, -ROUND_STEP)}>
          <Minus className="h-3.5 w-3.5" />
        </Button>
        <span className="min-w-14 text-center text-xs font-normal" aria-live="polite">{b.minutes.value} min</span>
        <Button variant="outline" size="icon" aria-label={`Lengthen ${b.label} by ${ROUND_STEP} minutes`} disabled={b.minutes.value >= ROUND_MAX} onClick={() => onAdjust(b.id, ROUND_STEP)}>
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
      <span className={cn("text-xs font-semibold", load === 0 || load > 2 ? "text-warning" : "text-fg-muted")}>
        {load} {load === 1 ? "event" : "events"}
      </span>
    </div>
  );
}

function DropCell({ active, dragging, onDrop, children }: { active: boolean; dragging: boolean; onDrop: (eventId: string) => void; children: React.ReactNode }) {
  const [over, setOver] = useState(false);
  return (
    <td
      className={cn(
        "h-28 border-l border-t border-border p-2 align-top",
        active ? "bg-surface" : "bg-bg-subtle",
        dragging && active && "outline-2 -outline-offset-4 outline-dashed outline-accent",
        dragging && !active && "opacity-50",
        over && "bg-selected",
      )}
      onDragOver={active ? (e) => { e.preventDefault(); setOver(true); } : undefined}
      onDragLeave={() => setOver(false)}
      onDrop={active ? (e) => { e.preventDefault(); setOver(false); const id = e.dataTransfer.getData("text/plain"); if (id) onDrop(id); } : undefined}
    >
      <div className="flex flex-col gap-1.5">{children}</div>
    </td>
  );
}
