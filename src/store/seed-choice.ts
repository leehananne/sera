import type { Game } from "@/model/types";
import { createGulf1990 } from "@/seed/gulf-1990";

export type SeedName = "gulf" | "empty";

/** Initial games when storage is empty. VITE_SEED=gulf (default) or empty. */
export function initialGames(seed: SeedName = (import.meta.env.VITE_SEED as SeedName) ?? "gulf"): Record<string, Game> {
  if (seed === "empty") return {};
  const g = createGulf1990();
  return { [g.id]: g };
}
