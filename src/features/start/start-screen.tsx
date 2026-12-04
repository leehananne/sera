// /new · Start: how to begin a new game (spec v0.2 §1, docs/screens/Build-00-Start.png).
// Route picker: Guided, Direct, From a document, From a past game. Writes game.mode and game.source.
// RouteCard = PRIZM Radio Group (state, arrow keys, ARIA) inside PRIZM Cards; no new component.
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { DIRECT_FRAME } from "@/model/nav";
import { useSera } from "@/store/store";
import { Check } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

type Route = "guided" | "direct" | "document" | "past";

const ROUTES: { value: Route; title: string; time: string; text: string; points: string[] }[] = [
  {
    value: "guided",
    title: "Guided",
    time: "About 2 hours",
    text: "One question per screen, with examples, a recommendation and rephrasing on request.",
    points: ["Suits a first game, or an unfamiliar format", "Sera explains each choice as the choice is made"],
  },
  {
    value: "direct",
    title: "Direct",
    time: "Own pace",
    text: "Each stage on one page, as an editable form. Sera checks the design and proposes only when asked.",
    points: ["Any stage can be opened in any order", "Checks are listed, never enforced, except for errors"],
  },
  {
    value: "document",
    title: "From a document",
    time: "Depends on the document",
    text: "Upload a training needs analysis, exercise directive or post-exercise report. Sera extracts the need and objectives, with the source of each.",
    points: ["Every extracted item points to the paragraph of origin", "Material for later stages is kept for later"],
  },
  {
    value: "past",
    title: "From a past game",
    time: "Fastest",
    text: "Duplicate a previous game and change only what differs. Stages carried over start as Proposed, so each is reviewed again.",
    points: ["Scenario, roles and rules can be kept or cleared per stage", "The pack rebuilds from the new answers"],
  },
];

const month = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export function StartScreen() {
  const games = useSera((s) => s.games);
  const createGame = useSera((s) => s.createGame);
  const duplicateGame = useSera((s) => s.duplicateGame);
  const navigate = useNavigate();
  const name = ((useLocation().state as { name?: string } | null)?.name ?? "").trim();

  const [route, setRoute] = useState<Route>("guided"); // Guided is preselected (spec v0.2 §1)
  const [pastId, setPastId] = useState<string | null>(null);
  const past = Object.values(games).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const ready = route !== "past" || pastId !== null;

  const pickPast = (id: string) => {
    setRoute("past");
    setPastId((cur) => (cur === id ? null : id));
  };

  const onContinue = () => {
    if (route === "past" && pastId) {
      const id = duplicateGame(pastId, name);
      if (id) navigate(`/g/${id}/${DIRECT_FRAME.path}`);
      return;
    }
    if (route === "document") {
      // The file is chosen on the import screen; its name is recorded there.
      const id = createGame(name, "guided", { kind: "document", fileName: "" });
      navigate(`/g/${id}/frame/import`);
      return;
    }
    const id = createGame(name, route === "direct" ? "direct" : "guided");
    navigate(`/g/${id}/${route === "direct" ? DIRECT_FRAME.path : "frame?step=need"}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <header className="flex h-16 items-center gap-4 border-b border-border bg-surface px-8">
        <Link to="/games" className="rounded-sm text-lg font-semibold focus-visible:outline-2 focus-visible:outline-accent">
          Sera<span className="sr-only">: all games</span>
        </Link>
        <Text as="span" size="sm" variant="muted">
          {name || "New game"} · Draft
        </Text>
      </header>

      <main className="flex-1 px-8 py-10">
        <Heading as="h1" size="2xl">
          Start a new game
        </Heading>
        <Text variant="muted" className="mt-2">
          Every route leads to the same eight stages. The way of working can be changed at any point from the header.
        </Text>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20rem]">
          <RadioGroup
            aria-label="How to begin"
            value={route}
            onValueChange={(v) => setRoute(v as Route)}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-2"
          >
            {ROUTES.map((r) => {
              const selected = route === r.value;
              const disabled = r.value === "past" && past.length === 0;
              return (
                <label key={r.value} htmlFor={`route-${r.value}`} className={cn("block", disabled ? "cursor-not-allowed" : "cursor-pointer")}>
                  <Card className={cn("h-full transition-colors", selected && "border-accent ring-1 ring-accent", disabled && "opacity-60")}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <RadioGroupItem
                          id={`route-${r.value}`}
                          value={r.value}
                          disabled={disabled}
                          aria-labelledby={`route-${r.value}-title`}
                          aria-describedby={`route-${r.value}-text`}
                        />
                        <CardTitle id={`route-${r.value}-title`}>{r.title}</CardTitle>
                        <Text as="span" size="sm" variant="muted" className="ml-auto">
                          {r.time}
                        </Text>
                      </div>
                      <CardDescription id={`route-${r.value}-text`} className="text-base">
                        {r.text}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="flex flex-col gap-1 text-sm text-fg">
                        {r.points.map((p) => (
                          <li key={p} className="flex gap-2">
                            <span aria-hidden className="text-fg-subtle">
                              –
                            </span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </label>
              );
            })}
          </RadioGroup>

          <Card className="self-start">
            <CardHeader className="flex-row items-center justify-between pb-3">
              <Heading as="h2" size="md">
                Past games
              </Heading>
              <Text as="span" size="sm" variant="muted">
                {past.length}
              </Text>
            </CardHeader>
            <CardContent>
              {past.length === 0 ? (
                <Text size="sm" variant="muted">
                  No past games yet.
                </Text>
              ) : (
                <ul className="flex flex-col divide-y divide-border border-t border-border">
                  {past.map((g) => {
                    const picked = route === "past" && pastId === g.id;
                    return (
                      <li key={g.id} className="flex items-start gap-3 py-3">
                        <div className="min-w-0 flex-1">
                          <Text size="sm" className="font-semibold">
                            {g.name.value || "Untitled game"}
                          </Text>
                          <Text size="sm" variant="muted">
                            {g.setup.participantCount.value ? `${g.setup.participantCount.value} participants · ` : ""}
                            {month(g.updatedAt)}
                          </Text>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          aria-pressed={picked}
                          aria-label={`Duplicate ${g.name.value || "Untitled game"}`}
                          onClick={() => pickPast(g.id)}
                          className={cn(picked && "border-accent text-accent")}
                        >
                          {picked && <Check className="h-3.5 w-3.5" />}
                          Duplicate
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="flex flex-wrap items-center justify-end gap-3 px-8 py-4">
        {route === "past" && !pastId && (
          <Text as="span" id="start-blocked" size="sm" className="font-medium text-warning">
            Pick a past game to duplicate
          </Text>
        )}
        <Button variant="outline" size="lg" onClick={() => navigate("/games")}>
          Back
        </Button>
        <Button size="lg" onClick={onContinue} disabled={!ready} aria-describedby={ready ? undefined : "start-blocked"}>
          Continue
        </Button>
      </footer>
    </div>
  );
}
