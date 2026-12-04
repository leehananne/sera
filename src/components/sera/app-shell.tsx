// AppShell: Header, Stepper, main canvas, Rail, FooterNav (spec §2). One shell for every stage.
import { NAV_PAGES, pageIndexFor } from "@/model/nav";
import { blockers } from "@/rules/blockers";
import { confirmOnContinue, proposedOnScreen } from "@/rules/confirm-on-continue";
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
  const { setRail, setRailTab } = useUi();

  const subPath = location.pathname.replace(`/g/${id}/`, "").replace(/\/$/, "");
  const index = pageIndexFor(subPath, location.search);
  const page = NAV_PAGES[index];

  // Entering a page: record the stage and apply the page's rail defaults.
  useEffect(() => {
    if (!game) return;
    goToStage(game.id, page.stageId);
    setRail(!page.wide);
    if (page.railTab) setRailTab(page.railTab);
  }, [game?.id, index]); // eslint-disable-line react-hooks/exhaustive-deps

  const open = useMemo(() => (game ? openItems(game) : []), [game]);
  const review = useMemo(() => (game ? stagesNeedingReview(game) : new Set<never>()), [game]);

  if (!game) return <Navigate to="/games" replace />;

  const prev = NAV_PAGES[index - 1];
  const next = NAV_PAGES[index + 1];
  const blocked = blockers(game, page.stageId);

  const go = (p: (typeof NAV_PAGES)[number]) => navigate(`/g/${game.id}/${p.path}`);
  // Continue confirms what is on screen (docs/decisions/0003-continue-confirms.md).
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
      <Header game={game} openCount={open.length} />
      <Stepper game={game} current={page.stepper} needsReview={review} />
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
      />
    </div>
  );
}
