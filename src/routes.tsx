// Routes from spec §1. Hash routing so the static build runs from a file share, air-gapped.
import { AppShell } from "@/components/sera/app-shell";
import { GamesList } from "@/features/games/games-list";
import { StartScreen } from "@/features/start/start-screen";
import { StagePlaceholder } from "@/features/stage/stage-placeholder";
import { Navigate, createHashRouter, useSearchParams } from "react-router-dom";

// Headings and leads from the v0.2 Build boards (docs/screens/). Board leads that used pronouns are reworded.
function FramePage() {
  const [params] = useSearchParams();
  if (params.get("mode") === "direct")
    return (
      <StagePlaceholder
        title="Training need and objectives"
        lead="Stages 1 and 2 on one page. Every cell is editable in place."
        buildStep={3}
      />
    );
  return params.get("step") === "objectives" ? (
    <StagePlaceholder title="Objectives" buildStep={3} />
  ) : (
    <StagePlaceholder
      title="What should participants get better at?"
      lead="A difficulty seen in past exercises, or a capability to develop."
      buildStep={3}
    />
  );
}

export const router = createHashRouter([
  { path: "/", element: <Navigate to="/games" replace /> },
  { path: "/games", element: <GamesList /> },
  { path: "/new", element: <StartScreen /> },
  {
    path: "/g/:id",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="frame?step=need" replace /> },
      { path: "frame", element: <FramePage /> },
      {
        path: "frame/import",
        element: (
          <StagePlaceholder
            title="Training need and objectives, from a document"
            lead="Each extracted item links to the paragraph of origin. Select an item to see its source."
            buildStep={3}
          />
        ),
      },
      { path: "setup", element: <StagePlaceholder title="Who is playing, for how long, and where" lead="The facilitator guide on the right fills in with each answer." buildStep={3} /> },
      { path: "scenario/scene", element: <StagePlaceholder title="Set the scene" lead="Where the events take place, who is involved, where each side stands and who knows what. Write, draw, or both." buildStep={4} /> },
      { path: "scenario/decisions", element: <StagePlaceholder title="What must the groups choose in each round?" buildStep={4} /> },
      { path: "scenario/events", element: <StagePlaceholder title="Events and pressures" buildStep={4} /> },
      { path: "roles", element: <StagePlaceholder title="Who plays what, and who talks to whom" lead="Pick an arrangement, sort participants and perspectives, then set the links between groups." buildStep={5} /> },
      { path: "play", element: <StagePlaceholder title="Lay out the rounds" lead="Move each event to the round where it should be." buildStep={2} /> },
      { path: "consequences", element: <StagePlaceholder title="How outcomes are decided" lead="Who rules, what the game keeps track of, and what each choice leads to in the next update." buildStep={6} /> },
      { path: "review", element: <StagePlaceholder title="Check the game pack, then rehearse" lead="Each item shows its sources and any gaps." buildStep={7} /> },
      { path: "review/rehearse/:round", element: <StagePlaceholder title="Rehearse one round" buildStep={7} /> },
    ],
  },
  { path: "*", element: <Navigate to="/games" replace /> },
]);
