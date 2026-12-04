// EventInspector (Stage 6 board, "Selected event"): title, round, pressure, who receives it,
// provenance, problems, Accept / Remove / Done. PRIZM Card, Input, Select, Label, Button.
import { AcceptToggle } from "@/components/sera/accept-toggle";
import { StatusChip } from "@/components/sera/status-chip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { Game, GameEvent, Pressure } from "@/model/types";
import type { EventProblem } from "@/rules/matrix-issues";
import { audienceLabel, audienceOptions, pressureOptions, roundOptions } from "./labels";

interface EventInspectorProps {
  game: Game;
  event: GameEvent;
  problems: EventProblem[];
  onMove: (roundId: string | null) => void;
  onChange: (patch: Partial<Pick<GameEvent, "title" | "pressure" | "audience">>) => void;
  onAccept: () => void;
  onRemove: () => void;
  onDone: () => void;
}

function LabelledSelect({ id, label, value, options, onChange, disabled }: { id: string; label: string; value: string; options: string[]; onChange: (v: string) => void; disabled?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label id={`${id}-label`} className="text-sm">
        {label}
      </Label>
      <Select value={value} onValueChange={(v) => onChange(v as string)} disabled={disabled}>
        <SelectTrigger aria-labelledby={`${id}-label`}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function EventInspector({ game, event: e, problems, onMove, onChange, onAccept, onRemove, onDone }: EventInspectorProps) {
  const rounds = roundOptions(game);
  const pressures = pressureOptions(game, e.pressure);
  const audiences = audienceOptions(game);
  const roundLabel = rounds.find((r) => r.id === e.roundId)?.label ?? "Not placed";
  return (
    <Card className="border-accent" aria-labelledby="inspector-title">
      <CardHeader className="flex-row items-center justify-between gap-2 p-4 pb-2">
        <h2 id="inspector-title" className="text-sm font-semibold">
          Selected event
        </h2>
        {e.locked ? <Badge variant="subtle">Fixed</Badge> : <StatusChip status={e.status} />}
      </CardHeader>
      <CardContent className="flex flex-col gap-3 p-4 pt-0">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="inspector-event-title" className="text-sm">
            Title
          </Label>
          <Input id="inspector-event-title" value={e.title} disabled={e.locked} onChange={(x) => onChange({ title: x.currentTarget.value })} />
        </div>
        <LabelledSelect id="inspector-round" label="Round" value={roundLabel} options={rounds.map((r) => r.label)} onChange={(v) => onMove(rounds.find((r) => r.label === v)?.id ?? null)} disabled={e.locked} />
        {e.locked ? (
          <Text size="sm" variant="muted">
            Fixed historical update: stays in {roundLabel}.
          </Text>
        ) : (
          <>
            <LabelledSelect id="inspector-pressure" label="Pressure" value={pressures.find((p) => p.id === e.pressure)?.label ?? ""} options={pressures.map((p) => p.label)} onChange={(v) => onChange({ pressure: pressures.find((p) => p.label === v)?.id as Pressure })} />
            <LabelledSelect id="inspector-audience" label="Sent to" value={audienceLabel(game, e.audience)} options={audiences.map((a) => a.label)} onChange={(v) => onChange({ audience: audiences.find((a) => a.label === v)?.id ?? "all" })} />
          </>
        )}
        <Text size="sm" variant="muted">
          {e.provenance.kind === "sourced"
            ? `Sourced · ${e.provenance.citation ?? "citation needed"}`
            : "Exercise invention · labelled as exercise material in the pack"}
        </Text>
        {problems.map((p) => (
          <p key={p.text} className={cn("rounded-md px-2 py-2 text-xs leading-snug", p.severity === "error" ? "bg-danger-tint text-danger" : "bg-proposed text-warning")}>
            {p.text}
          </p>
        ))}
        <div className="flex flex-wrap gap-2">
          {!e.locked && (e.status === "proposed" || e.status === "confirmed") && (
            <AcceptToggle accepted={e.status === "confirmed"} onToggle={onAccept} itemLabel={e.title} />
          )}
          {!e.locked && (
            <Button variant="outline" size="sm" onClick={onRemove}>
              Remove
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={onDone}>
            Done
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
