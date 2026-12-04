// Routes from spec §1. Hash routing so the static build runs from a file share, air-gapped.
import { AppShell } from "@/components/sera/app-shell";
import { GamesList } from "@/features/games/games-list";
import { StagePlaceholder } from "@/features/stage/stage-placeholder";
import { Navigate, createHashRouter, useSearchParams } from "react-router-dom";

function FramePage() {
  const [params] = useSearchParams();
  return params.get("step") === "objectives" ? (
    <StagePlaceholder stage="Stage 2" title="Objectives" buildStep={3} />
  ) : (
    <StagePlaceholder stage="Stage 1" title="Training need" buildStep={3} />
  );
}

export const router = createHashRouter([
  { path: "/", element: <Navigate to="/games" replace /> },
  { path: "/games", element: <GamesList /> },
  {
    path: "/g/:id",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="frame?step=need" replace /> },
      { path: "frame", element: <FramePage /> },
      { path: "setup", element: <StagePlaceholder stage="Stage 3" title="Participants and session" buildStep={3} /> },
      { path: "scenario/scene", element: <StagePlaceholder stage="Stage 4" title="Setting and actors" buildStep={4} /> },
      { path: "scenario/decisions", element: <StagePlaceholder stage="Stage 4" title="Decisions" buildStep={4} /> },
      { path: "scenario/events", element: <StagePlaceholder stage="Stage 4" title="Events and pressures" buildStep={4} /> },
      { path: "roles", element: <StagePlaceholder stage="Stage 5" title="Roles" buildStep={5} /> },
      { path: "play", element: <StagePlaceholder stage="Stage 6" title="How play works" buildStep={2} /> },
      { path: "consequences", element: <StagePlaceholder stage="Stage 7" title="Consequences" buildStep={6} /> },
      { path: "review", element: <StagePlaceholder stage="Stage 8" title="Review and handover" buildStep={7} /> },
      { path: "review/rehearse/:round", element: <StagePlaceholder stage="Stage 8" title="Rehearse one round" buildStep={7} /> },
    ],
  },
  { path: "*", element: <Navigate to="/games" replace /> },
]);
