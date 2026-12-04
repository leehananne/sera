import type { StageId } from "./types";

/** One stepper entry per instructor-facing stage (8), mapped onto the 7 stored StageIds. */
export interface StepperStage {
  number: number;
  stageId: StageId;
  label: string;
  /** Route segment under /g/:id/, including query for Stage 1–2 steps. */
  path: string;
}

export const STEPPER_STAGES: StepperStage[] = [
  { number: 1, stageId: "frame", label: "Training need", path: "frame?step=need" },
  { number: 2, stageId: "frame", label: "Objectives", path: "frame?step=objectives" },
  { number: 3, stageId: "setup", label: "Participants and session", path: "setup" },
  { number: 4, stageId: "scenario", label: "Scenario", path: "scenario/scene" },
  { number: 5, stageId: "roles", label: "Roles", path: "roles" },
  { number: 6, stageId: "play", label: "How play works", path: "play" },
  { number: 7, stageId: "consequences", label: "Consequences", path: "consequences" },
  { number: 8, stageId: "review", label: "Review and handover", path: "review" },
];

export const STAGE_ORDER: StageId[] = [
  "frame",
  "setup",
  "scenario",
  "roles",
  "play",
  "consequences",
  "review",
];

export const stageIndex = (id: StageId) => STAGE_ORDER.indexOf(id);
export const nextStage = (id: StageId): StageId | undefined => STAGE_ORDER[stageIndex(id) + 1];
export const prevStage = (id: StageId): StageId | undefined => STAGE_ORDER[stageIndex(id) - 1];
