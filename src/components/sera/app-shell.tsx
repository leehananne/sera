// AppShell: Header, Stepper, main canvas, Rail, FooterNav (spec §2). One shell for every stage.
import { DIRECT_FRAME, type NavPage, resolvePage } from "@/model/nav";
import type { GameMode } from "@/model/types";
import { blockers } from "@/rules/blockers";
import { confirmOnContinue, proposedOnScreen } from "@/rules/confirm-on-continue";
import { footerTasks } from "@/rules/footer-tasks";
import { openItems, stagesNeedingReview } from "@/rules/open-items";
import { useGame, useSera } from "@/store/store";
import { useUi } from "@/store/ui";
import { useEffect, useMemo } from "react";
import { Navigate, Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import { FooterNav } from "./footer-nav";
import { Header } from "./header";
import { Rail } from "./rail";
import { Stepper } from "./stepper";

export function AppShell() {
  const { id } = useParams();
  const game = useGame(id);
  const location = useLocation();
  const navigate = useNavigate();
  const completeStage = useSera((s) => s.completeStage);
  const update = useSera((s) => s.update);
  const goToStage = useSera((s) => s.goToStage);
  const setMode = useSera((s) => s.setMode);
  const { setRail, setRailTab } = useUi();

  const subPath = location.pathname.replace(`/g/${id}/`, "").replace(/\/$/, "");
  const { page, prev, next } = resolvePage(subPath, location.search);

  // Entering a page: record the stage and apply the page's rail defaults.
  useEffect(() => {
    if (!game) return;
    goToStage(game.id, page.stageId);
    setRail(!page.wide);
    if (page.railTab) setRailTab(page.railTab);
  }, [game?.id, page.path]); // eslint-disable-line react-hooks/exhaustive-deps

  const open = useMemo(() => (game ? openItems(game) : []), [game]);
  const review = useMemo(() => (game ? stagesNeedingReview(game) : new Set<never>()), [game]);

  if (!game) return <Navigate to="/games" replace />;

  const blocked = blockers(game, page.stageId);

  const go = (p: NavPage) => navigate(`/g/${game.id}/${p.path}`);

  // Guided · Direct. Direct is drawn for Stages 1–2 only; elsewhere the Guided screen is shown.
  const directAvailable = page.stageId === "frame";
  const view: GameMode = page === DIRECT_FRAME ? "direct" : "guided";
  const onModeChange = (mode: GameMode) => {
    setMode(game.id, mode);
    if (directAvailable) navigate(`/g/${game.id}/${mode === "direct" ? DIRECT_FRAME.path : "frame?step=need"}`);
  };

  // Continue confirms the page's Proposed answers, never generated items (docs/decisions/0004).
  const toConfirm = proposedOnScreen(game, page);
  const onContinue = next
    ? () => {
        const confirm = (d: typeof game) => void confirmOnContinue(d, page);
        if (next.stageId !== page.stageId) completeStage(game.id, page.stageId, confirm);
        else if (toConfirm > 0) update(game.id, "Continue", confirm);
        go(next);
      }
    : undefined;

  return (
    <div className="flex h-screen flex-col bg-bg text-fg">
      <Header
        game={game}
        openCount={open.length}
        view={view}
        directAvailable={directAvailable}
        onModeChange={onModeChange}
      />
      <Stepper game={game} current={page === DIRECT_FRAME ? [1, 2] : [page.stepper]} needsReview={review} />
      <div className="flex min-h-0 flex-1">
        <main className="min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </main>
        {!page.noRail && <Rail game={game} open={open} />}
      </div>
      <FooterNav
        onBack={prev ? () => go(prev) : undefined}
        onContinue={onContinue}
        continueLabel={next?.continueLabel}
        confirmCount={toConfirm}
        blockers={blocked}
        tasks={footerTasks(game, page)}
      />
    </div>
  );
}
