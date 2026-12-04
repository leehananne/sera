// ListView (Stage 6 notes): the keyboard and screen-reader path through the same data, not a second design.
// Each round with its decision and events; every event has a Round select to move it.
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Text } from "@/components/ui/text";
import { PRESSURES } from "@/model/pressures";
import type { Game, GameEvent } from "@/model/types";
import type { MatrixReport } from "@/rules/matrix-issues";
import { NOT_PLACED, roundOptions } from "./labels";
import { PressureSwatch } from "./pressure-swatch";

interface ListViewProps {
  game: Game;
  report: MatrixReport;
  onMove: (eventId: string, roundId: string | null) => void;
  onSelect: (eventId: string) => void;
}

export function ListView({ game, report, onMove, onSelect }: ListViewProps) {
  const rounds = roundOptions(game);
  const groups: { id: string | null; label: string; minutes?: number; decision?: string }[] = [
    ...report.rounds.map((r) => ({ id: r.id as string | null, label: r.label, minutes: r.minutes.value, decision: game.scenario.decisions.find((d) => d.roundId === r.id)?.text })),
    { id: null, label: NOT_PLACED },
  ];
  const row = (e: GameEvent) => {
    const problems = report.byEvent[e.id] ?? [];
    const current = rounds.find((r) => r.id === e.roundId)?.label ?? NOT_PLACED;
    return (
      <li key={e.id} className="flex flex-wrap items-center gap-3 border-t border-border py-3">
        <PressureSwatch pressure={e.pressure} />
        <div className="min-w-0 flex-1">
          <button type="button" className="text-left text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-accent" onClick={() => onSelect(e.id)}>
            {e.title}
          </button>
          <Text size="sm" variant="muted">
            {PRESSURES[e.pressure].label}
            {problems.map((p) => ` · ${p.text}`).join("")}
          </Text>
        </div>
        {e.locked ? <Badge variant="subtle">Fixed</Badge> : e.status === "proposed" && <Badge variant="warning">Proposed</Badge>}
        <div className="w-40">
          <Select value={current} onValueChange={(v) => onMove(e.id, rounds.find((r) => r.label === v)?.id ?? null)} disabled={e.locked}>
            <SelectTrigger aria-label={`Round for ${e.title}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {rounds.map((r) => (
                <SelectItem key={r.label} value={r.label}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </li>
    );
  };
  return (
    <div className="flex flex-col gap-4">
      {groups.map((g) => {
        const evs = game.scenario.events.filter((e) => (g.id === null ? report.unplaced.includes(e) : e.roundId === g.id));
        return (
          <section key={g.label} aria-labelledby={`list-${g.label}`} className="rounded-lg border border-border bg-surface px-5 py-4">
            <h2 id={`list-${g.label}`} className="text-base font-semibold">
              {g.label}
              {g.minutes !== undefined && <span className="font-normal text-fg-muted"> · {g.minutes} min</span>}
            </h2>
            {g.decision && (
              <Text size="sm" variant="muted">
                Decision: {g.decision}
              </Text>
            )}
            {evs.length ? <ul className="mt-2">{evs.map(row)}</ul> : <Text size="sm" variant="muted" className="mt-2">No events.</Text>}
          </section>
        );
      })}
    </div>
  );
}
