// Stage 6 · How play works (docs/screens/Build-06-Play.png, spec v0.2 §1–2, §5 Matrix issues).
// Every change goes through one store update, so each is autosaved and undoable.
import { FixLink } from "@/components/sera/fix-link";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/text";
import { addEventForPressure, adjustRound, moveEvent, removeEvent, setValues, toggleAccept, updateEvent } from "@/model/play-edits";
import type { Game, GameEvent, Pressure, RhythmPhase } from "@/model/types";
import { matrixReport } from "@/rules/matrix-issues";
import { plannedMinutes } from "@/rules/time-budget";
import { useGame, useSera } from "@/store/store";
import { CalendarClock, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DetailsTable } from "./details-table";
import { EventInspector } from "./event-inspector";
import { IssueBar } from "./issue-bar";
import { ListView } from "./list-view";
import { MatrixGrid } from "./matrix-grid";
import { PressureLegend, UnplacedTray } from "./side-panels";

const newEventId = () => `evt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export function PlayScreen() {
  const { id } = useParams();
  const game = useGame(id);
  const update = useSera((s) => s.update);
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const report = useMemo(() => (game ? matrixReport(game) : null), [game]);
  if (!game || !report) return null;

  const act = (label: string, recipe: (d: Game) => void) => update(game.id, label, recipe);
  const move = (eventId: string, roundId: string | null) => {
    let refusal: string | null = null;
    const e = game.scenario.events.find((x) => x.id === eventId);
    if (e?.roundId === roundId) return;
    act("Move event", (d) => {
      refusal = moveEvent(d, eventId, roundId);
    });
    setMessage(refusal);
    setSelectedId(eventId);
    setDragging(null);
  };
  const select = (eventId: string) => {
    setSelectedId(eventId);
    setMessage(null);
  };
  const openFromIssue = (eventId: string) => {
    select(eventId);
    document.getElementById(`event-${eventId}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    requestAnimationFrame(() => document.getElementById("inspector-event-title")?.focus({ preventScroll: true }));
  };

  if (game.play.blocks.length === 0) {
    return (
      <div className="px-8 py-8">
        <Heading as="h1" size="2xl">
          Lay out the rounds
        </Heading>
        <EmptyState
          className="mt-8 rounded-lg border border-dashed border-border"
          icon={<CalendarClock className="h-5 w-5" />}
          title="No rounds yet"
          description="Session time on Participants and session sets the rounds."
          action={<FixLink tone="todo" itemLabel="Set the session time" onFix={() => navigate(`/g/${game.id}/setup`)} />}
        />
      </div>
    );
  }

  const selected = game.scenario.events.find((e) => e.id === selectedId) ?? null;
  const session = game.setup.sessionMinutes.value;
  const planned = plannedMinutes(game);
  const time =
    !session ? { text: `${planned} min planned`, variant: "subtle" as const }
    : planned > session ? { text: `${planned} of ${session} min · over by ${planned - session}`, variant: "danger" as const }
    : planned < session ? { text: `${planned} of ${session} min · ${session - planned} min spare`, variant: "subtle" as const }
    : { text: `${planned} of ${session} min · fits the day`, variant: "success" as const };

  const dragProps = { onDragStart: (eid: string) => setDragging(eid), onDragEnd: () => setDragging(null) };

  return (
    <Tabs defaultValue="matrix" className="flex flex-col gap-4 px-8 py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Heading as="h1" size="2xl">
            Lay out the rounds
          </Heading>
          <Text variant="muted" className="mt-1">
            Move each event to the round where the event should be.
          </Text>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={time.variant} className="h-9 px-3 text-sm" aria-live="polite">
            {time.text}
          </Badge>
          <TabsList aria-label="View">
            <TabsTrigger value="matrix">Matrix</TabsTrigger>
            <TabsTrigger value="list">List</TabsTrigger>
          </TabsList>
        </div>
      </div>

      <IssueBar issues={report.issues} onOpen={openFromIssue} />

      {message && (
        <Alert variant="warning" role="status" className="flex items-start justify-between gap-3">
          <span>{message}</span>
          <Button variant="ghost" size="sm" aria-label="Dismiss" onClick={() => setMessage(null)}>
            <X className="h-4 w-4" />
          </Button>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="flex flex-col gap-4" aria-label="Event tools">
          {selected && (
            <EventInspector
              key={selected.id}
              game={game}
              event={selected}
              problems={report.byEvent[selected.id] ?? []}
              onMove={(r) => move(selected.id, r)}
              onChange={(patch: Partial<Pick<GameEvent, "title" | "pressure" | "audience">>) => act("Edit event", (d) => updateEvent(d, selected.id, patch))}
              onAccept={() => act("Accept event", (d) => { const e = d.scenario.events.find((x) => x.id === selected.id); if (e) toggleAccept(e); })}
              onRemove={() => { act("Remove event", (d) => removeEvent(d, selected.id)); setSelectedId(null); }}
              onDone={() => setSelectedId(null)}
            />
          )}
          <UnplacedTray
            report={report}
            selectedId={selectedId}
            dragging={!!dragging}
            onSelect={select}
            {...dragProps}
            onDrop={(eid) => move(eid, null)}
            onAdd={(p: Pressure) => { const nid = newEventId(); act("Add event", (d) => addEventForPressure(d, p, nid)); setSelectedId(nid); }}
          />
          <PressureLegend game={game} onOpenBuilder={() => navigate(`/g/${game.id}/scenario/events`)} />
        </aside>

        <div className="flex min-w-0 flex-col gap-6">
          <TabsContent value="matrix" className="mt-0">
            <MatrixGrid
              game={game}
              report={report}
              selectedId={selectedId}
              draggingId={dragging}
              onSelect={select}
              {...dragProps}
              onDrop={move}
              onAdjust={(bid, delta) => act("Round length", (d) => adjustRound(d, bid, delta))}
            />
          </TabsContent>
          <TabsContent value="list" className="mt-0">
            <ListView game={game} report={report} onMove={move} onSelect={select} />
          </TabsContent>
          <DetailsTable
            game={game}
            onAccept={(key) => act("Accept detail", (d) => toggleAccept(d.play.details[key]))}
            onSave={(key, values) =>
              act("Edit detail", (d) => {
                if (key === "rhythm") setValues(d.play.details.rhythm, values as RhythmPhase[]);
                else setValues(d.play.details[key], values as string[]);
              })
            }
          />
        </div>
      </div>
    </Tabs>
  );
}
