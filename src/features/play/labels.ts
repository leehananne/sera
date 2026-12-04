// Display labels for Stage 6. PRIZM SelectValue prints the raw value, so selects use these labels as values.
import { PRESSURES } from "@/model/pressures";
import type { Game, Pressure } from "@/model/types";

export const NOT_PLACED = "Not placed";
export const EVERYONE = "Everyone";
export const FACILITATORS_ONLY = "Facilitators only";

export const roundOptions = (g: Game) => [
  ...g.play.blocks.filter((b) => b.kind === "round").map((b) => ({ id: b.id as string | null, label: b.label })),
  { id: null as string | null, label: NOT_PLACED },
];

export const audienceOptions = (g: Game) => [
  { id: "all", label: EVERYONE },
  { id: "facilitators", label: FACILITATORS_ONLY },
  ...g.roles.groups.map((gr) => ({ id: gr.id, label: gr.name })),
];

export const audienceLabel = (g: Game, id: string) => audienceOptions(g).find((o) => o.id === id)?.label ?? id;

/** The game's chosen pressures, plus the event's own if it is not among them. */
export const pressureOptions = (g: Game, current?: Pressure | "fixed") => {
  const keys = new Set<Pressure>(g.scenario.pressures.value);
  if (current && current !== "fixed") keys.add(current);
  return [...keys].map((k) => ({ id: k, label: PRESSURES[k].label }));
};
