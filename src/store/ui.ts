import type { RailTab } from "@/model/nav";
import { create } from "zustand";

interface UiState {
  railOpen: boolean;
  railTab: RailTab;
  openRail: (tab?: RailTab) => void;
  setRail: (open: boolean) => void;
  setRailTab: (tab: RailTab) => void;
}

/** Shell UI state. Not persisted. */
export const useUi = create<UiState>()((set) => ({
  railOpen: true,
  railTab: "record",
  openRail: (tab) => set((s) => ({ railOpen: true, railTab: tab ?? s.railTab })),
  setRail: (railOpen) => set({ railOpen }),
  setRailTab: (railTab) => set({ railTab }),
}));
