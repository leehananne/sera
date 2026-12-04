// DetailsTable (#details, spec v0.2 §2): Category · Set to (one tag per value) · Source · Status · Accept / Edit.
// Edit is one value per line; Save confirms (instructor action). PRIZM Table, Textarea, Field, Button.
import { AcceptToggle } from "@/components/sera/accept-toggle";
import { StatusChip } from "@/components/sera/status-chip";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { formatRhythm, parseRhythm } from "@/model/play-edits";
import type { Field as F, Game, RhythmPhase, Source } from "@/model/types";
import { useState } from "react";

type Key = keyof Game["play"]["details"];

const ROWS: { key: Key; label: string; origin: string }[] = [
  { key: "formats", label: "Information formats", origin: "Scenario" },
  { key: "submission", label: "What players submit", origin: "Objectives" },
  { key: "order", label: "Submission order", origin: "Roles" },
  { key: "end", label: "End condition", origin: "Objectives" },
  { key: "explain", label: "How players explain decisions", origin: "Roles" },
  { key: "rhythm", label: "Round rhythm", origin: "How play works" },
];

/** Generated vs looked up (v0.2 §2): name the source plainly. */
const sourceLabel = (s: Source, origin: string) =>
  s === "ai" ? "Suggested by Sera" : s === "default" ? "Default" : s === "user" ? "Set by hand" : s === "example" ? "Example" : origin;

const lines = (f: F<string[]> | F<RhythmPhase[]>): string[] =>
  (f.value as unknown[]).map((v) => (typeof v === "string" ? v : formatRhythm(v as RhythmPhase)));

interface DetailsTableProps {
  game: Game;
  onAccept: (key: Key) => void;
  onSave: (key: Key, values: string[] | RhythmPhase[]) => void;
}

export function DetailsTable({ game, onAccept, onSave }: DetailsTableProps) {
  const [editing, setEditing] = useState<Key | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const d = game.play.details;
  const open = ROWS.filter((r) => d[r.key].status === "proposed").length;

  const save = (key: Key) => {
    const vals = draft.split("\n").map((x) => x.trim()).filter(Boolean);
    if (key === "rhythm") {
      const parsed = vals.map(parseRhythm);
      if (parsed.some((x) => x === null)) {
        setError("Each line reads as minutes, then the phase, for example 10 min update.");
        return;
      }
      onSave(key, parsed as RhythmPhase[]);
    } else onSave(key, vals);
    setEditing(null);
    setError(null);
  };

  return (
    <section id="details" aria-labelledby="details-title" className="rounded-lg border border-border bg-surface p-5">
      <div className="mb-2 flex items-baseline gap-3">
        <h2 id="details-title" className="text-base font-semibold">
          Details
        </h2>
        <span className="text-sm text-fg-muted">{open ? `${open} to check` : "All accepted"}</span>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[22%]">Category</TableHead>
            <TableHead>Set to</TableHead>
            <TableHead className="w-[16%]">Source</TableHead>
            <TableHead className="w-[11%]">Status</TableHead>
            <TableHead className="w-[20%]">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((r) => {
            const f = d[r.key] as F<string[]> | F<RhythmPhase[]>;
            const isEditing = editing === r.key;
            const reviewable = f.status === "proposed" || f.status === "confirmed";
            return (
              <TableRow key={r.key}>
                <TableCell className="align-top font-semibold">{r.label}</TableCell>
                <TableCell className="align-top">
                  {isEditing ? (
                    <Field invalid={!!error} className="flex flex-col gap-2">
                      <Textarea
                        autoFocus
                        aria-label={`${r.label}, one value per line`}
                        aria-invalid={!!error}
                        aria-describedby={error ? "details-edit-error" : undefined}
                        rows={Math.max(3, lines(f).length + 1)}
                        value={draft}
                        onChange={(e) => setDraft(e.currentTarget.value)}
                      />
                      {error && (
                        <FieldError match id="details-edit-error">
                          {error}
                        </FieldError>
                      )}
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => { setEditing(null); setError(null); }}>
                          Cancel
                        </Button>
                        <Button size="sm" onClick={() => save(r.key)}>
                          Save
                        </Button>
                      </div>
                    </Field>
                  ) : lines(f).length ? (
                    <ul className="flex flex-wrap gap-1.5">
                      {lines(f).map((v) => (
                        <li key={v} className="rounded-sm bg-bg-muted px-2 py-0.5 text-sm">
                          {v}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-sm text-fg-subtle">Not yet set</span>
                  )}
                </TableCell>
                <TableCell className="align-top text-sm text-fg-muted">{sourceLabel(f.source, r.origin)}</TableCell>
                <TableCell className="align-top">
                  <StatusChip status={f.status} />
                </TableCell>
                <TableCell className="align-top">
                  {!isEditing && (
                    <div className="flex justify-end gap-2">
                      {reviewable && <AcceptToggle accepted={f.status === "confirmed"} onToggle={() => onAccept(r.key)} itemLabel={r.label} />}
                      <Button variant="outline" size="sm" aria-label={`Edit: ${r.label}`} onClick={() => { setEditing(r.key); setDraft(lines(f).join("\n")); setError(null); }}>
                        Edit
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </section>
  );
}
