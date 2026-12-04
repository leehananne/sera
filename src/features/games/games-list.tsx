// /games: new game, resume, duplicate (spec v0.2 §1). New game goes to Start (/new).
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, FieldControl, FieldLabel } from "@/components/ui/field";
import { Heading } from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { STAGE_LABELS } from "@/model/labels";
import { DIRECT_FRAME, NAV_PAGES } from "@/model/nav";
import type { Game } from "@/model/types";
import { openItems } from "@/rules/open-items";
import { useSera } from "@/store/store";
import { FolderOpen } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

const date = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export function GamesList() {
  const games = useSera((s) => s.games);
  const duplicateGame = useSera((s) => s.duplicateGame);
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const list = Object.values(games).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const resumePath = (g: Game) =>
    g.progress.current === "frame" && g.mode === "direct"
      ? DIRECT_FRAME.path
      : (NAV_PAGES.find((p) => p.stageId === g.progress.current)?.path ?? "frame?step=need");

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    navigate("/new", { state: { name: name.trim() } });
  };

  return (
    <div className="min-h-screen bg-bg">
      <header className="flex h-16 items-center border-b border-border bg-surface px-8">
        <span className="text-lg font-semibold text-fg">Sera</span>
      </header>
      <main className="mx-auto max-w-4xl px-8 py-10">
        <Heading as="h1" size="2xl">
          Games
        </Heading>
        <Text variant="muted" className="mt-1">
          Design a game from the training need through to a ready-to-run game pack.
        </Text>

        <form onSubmit={onCreate} className="mt-8 flex items-end gap-3">
          <Field className="flex-1">
            <FieldLabel>New game name</FieldLabel>
            <FieldControl render={<Input />} value={name} onChange={(e) => setName(e.currentTarget.value)} placeholder="For example: Gulf crisis 1990" />
          </Field>
          <Button type="submit" size="lg">
            New game
          </Button>
        </form>

        {list.length === 0 ? (
          <EmptyState
            className="mt-10 rounded-lg border border-dashed border-border"
            icon={<FolderOpen className="h-5 w-5" />}
            title="No games yet"
            description="Start a new game to begin with the training need."
          />
        ) : (
          <ul className="mt-10 flex flex-col gap-4">
            {list.map((g) => {
              const open = openItems(g).length;
              return (
                <li key={g.id}>
                  <Card>
                    <CardHeader>
                      <CardTitle>{g.name.value || "Untitled game"}</CardTitle>
                      <CardDescription>
                        {STAGE_LABELS[g.progress.current]} · Updated {date(g.updatedAt)}
                      </CardDescription>
                    </CardHeader>
                    {/* Read-only summary: plain muted text, no status badge (v0.2 §2). */}
                    <CardContent>
                      <Text as="span" size="sm" variant="muted">
                        {open > 0 ? `${open} open ${open === 1 ? "item" : "items"}` : "No open items"}
                      </Text>
                    </CardContent>
                    <CardFooter className="gap-2">
                      <Button onClick={() => navigate(`/g/${g.id}/${resumePath(g)}`)}>Resume</Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          duplicateGame(g.id);
                        }}
                      >
                        Duplicate
                      </Button>
                    </CardFooter>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
