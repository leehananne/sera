import type { StageId } from "./types";

/** Linear page order for Back / Continue. Stage 4 spans three pages; Stages 1–2 share one route.
 *  Rail defaults per page follow the flow board (docs/screens/Build-00-Flow.md, "Rail by stage"). */
export interface NavPage {
  stageId: StageId;
  /** Path under /g/:id/ */
  path: string;
  /** Stepper number this page belongs to. */
  stepper: number;
  /** Used in "Continue to …" on the page before. */
  continueLabel: string;
  /** Rail starts collapsed on wide-canvas screens. */
  wide?: boolean;
  /** Rail tab to open on entry. */
  railTab?: RailTab;
  /** No rail: the page is the pack (Stage 8). */
  noRail?: boolean;
}

export type RailTab = "record" | "pack";

export const NAV_PAGES: NavPage[] = [
  { stageId: "frame", path: "frame?step=need", stepper: 1, continueLabel: "Continue to training need" },
  { stageId: "frame", path: "frame?step=objectives", stepper: 2, continueLabel: "Continue to objectives" },
  { stageId: "setup", path: "setup", stepper: 3, continueLabel: "Continue to participants and session", railTab: "pack" },
  { stageId: "scenario", path: "scenario/scene", stepper: 4, continueLabel: "Continue to setting and actors", wide: true },
  { stageId: "scenario", path: "scenario/decisions", stepper: 4, continueLabel: "Continue to decisions" },
  { stageId: "scenario", path: "scenario/events", stepper: 4, continueLabel: "Continue to events and pressures", wide: true },
  { stageId: "roles", path: "roles", stepper: 5, continueLabel: "Continue to roles", wide: true },
  { stageId: "play", path: "play", stepper: 6, continueLabel: "Continue to how play works", wide: true },
  { stageId: "consequences", path: "consequences", stepper: 7, continueLabel: "Continue to consequences", railTab: "pack" },
  { stageId: "review", path: "review", stepper: 8, continueLabel: "Continue to review", noRail: true },
];

/** Stages 1–2 in Direct mode: need and objectives on one editable page (spec v0.2 §1). */
export const DIRECT_FRAME: NavPage = {
  stageId: "frame",
  path: "frame?mode=direct",
  stepper: 1,
  continueLabel: "Continue to training need and objectives",
};

/** Resolve the page on screen. Direct mode is its own page; Back from it has nowhere to go. */
export function resolvePage(subPath: string, search: string): { page: NavPage; prev?: NavPage; next?: NavPage } {
  if (subPath === "frame" && new URLSearchParams(search).get("mode") === "direct") {
    return { page: DIRECT_FRAME, next: NAV_PAGES[2] };
  }
  const i = pageIndexFor(subPath, search);
  return { page: NAV_PAGES[i], prev: NAV_PAGES[i - 1], next: NAV_PAGES[i + 1] };
}

/** Match a location (pathname after /g/:id/, plus search) to a page. */
export function pageIndexFor(subPath: string, search: string): number {
  const step = new URLSearchParams(search).get("step");
  if (subPath === "frame" || subPath === "frame/import") return step === "objectives" ? 1 : 0;
  // Rehearse sits under review.
  const i = NAV_PAGES.findIndex((p) => p.path === subPath);
  if (i >= 0) return i;
  return subPath.startsWith("review") ? NAV_PAGES.length - 1 : 0;
}
