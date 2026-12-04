// Pressure categories: labels and colour classes. Colours are Sera-only tokens
// (src/styles/sera-categories.css, logged as SD-01 in docs/design-system-deviations.md).
// Colour never carries the pressure alone: always render `label` in text too (WCAG 1.4.1).
import type { Pressure } from "./types";

export interface PressureStyle {
  label: string;
  /** Tailwind classes: fill, border (legend swatch). Literal strings so Tailwind can see them. */
  className: string;
  /** Event cards (spec v0.2): a 4px left edge only. */
  edge: string;
}

export const PRESSURES: Record<Pressure | "fixed", PressureStyle> = {
  stakeholder: { label: "Stakeholder disagreement", className: "bg-pressure-stakeholder border-pressure-stakeholder-edge", edge: "border-l-pressure-stakeholder-edge" },
  "uncertain-information": { label: "Uncertain information", className: "bg-pressure-uncertain border-pressure-uncertain-edge", edge: "border-l-pressure-uncertain-edge" },
  "limited-resources": { label: "Limited resources", className: "bg-pressure-resources border-pressure-resources-edge", edge: "border-l-pressure-resources-edge" },
  "competing-priorities": { label: "Competing priorities", className: "bg-pressure-priorities border-pressure-priorities-edge", edge: "border-l-pressure-priorities-edge" },
  time: { label: "Time pressure", className: "bg-pressure-time border-pressure-time-edge", edge: "border-l-pressure-time-edge" },
  // Fixed historical updates are neutral: existing PRIZM semantic tokens, no new colour.
  fixed: { label: "Fixed historical update", className: "bg-bg-muted border-fg-subtle", edge: "border-l-fg-subtle" },
};
