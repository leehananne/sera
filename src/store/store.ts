// One client-side store for all games. Spec §4: autosave on every change,
// a version is stored when a stage is first completed, undo covers the last change.

import { now } from "@/model/field";
import { nextStage } from "@/model/stages";
import type { Game, StageId } from "@/model/types";
import { createEmptyGame } from "@/seed/empty";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { type SeedName, initialGames } from "./seed-choice";

export const STORAGE_KEY = "sera:v1";

export interface StoredVersion {
  version: number;
  stage: StageId;
  at: string;
  game: Game;
}

interface UndoEntry {
  gameId: string;
  prev: Game;
  label: string;
}

export interface SeraState {
  games: Record<string, Game>;
  versions: Record<string, StoredVersion[]>;
  /** Last change only. Not persisted. */
  undo: UndoEntry | null;
  lastSavedAt: string | null;

  createGame: (name: string) => string;
  duplicateGame: (id: string) => string | undefined;
  /** Apply a change. The recipe receives a deep copy and may mutate it. */
  update: (gameId: string, label: string, recipe: (draft: Game) => void) => void;
  undoLast: () => void;
  /** Mark a stage done, store a version the first time, move to the next stage.
   *  `before` runs in the same change (e.g. Continue's confirmations), so one undo reverts both. */
  completeStage: (gameId: string, stage: StageId, before?: (draft: Game) => void) => void;
  goToStage: (gameId: string, stage: StageId) => void;
  resetToSeed: (seed: SeedName) => void;
}

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `g-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useSera = create<SeraState>()(
  persist(
    (set, get) => ({
      games: initialGames(),
      versions: {},
      undo: null,
      lastSavedAt: null,

      createGame: (name) => {
        const id = newId();
        set((s) => ({ games: { ...s.games, [id]: createEmptyGame(id, name) }, lastSavedAt: now() }));
        return id;
      },

      duplicateGame: (id) => {
        const src = get().games[id];
        if (!src) return undefined;
        const copyId = newId();
        const copy = structuredClone(src);
        copy.id = copyId;
        copy.version = 0;
        copy.updatedAt = now();
        copy.name = { ...copy.name, value: `${copy.name.value} (copy)`, updatedAt: now() };
        copy.log = [];
        set((s) => ({ games: { ...s.games, [copyId]: copy }, lastSavedAt: now() }));
        return copyId;
      },

      update: (gameId, label, recipe) => {
        const prev = get().games[gameId];
        if (!prev) return;
        const draft = structuredClone(prev);
        recipe(draft);
        draft.updatedAt = now();
        set((s) => ({
          games: { ...s.games, [gameId]: draft },
          undo: { gameId, prev, label },
          lastSavedAt: now(),
        }));
      },

      undoLast: () => {
        const u = get().undo;
        if (!u) return;
        set((s) => ({ games: { ...s.games, [u.gameId]: u.prev }, undo: null, lastSavedAt: now() }));
      },

      completeStage: (gameId, stage, before) => {
        const g = get().games[gameId];
        if (!g) return;
        const versions = get().versions[gameId] ?? [];
        const firstTime = !versions.some((v) => v.stage === stage);
        const next = nextStage(stage);
        get().update(gameId, `Complete ${stage}`, (d) => {
          before?.(d);
          if (firstTime) d.version += 1;
          if (next) {
            d.progress.current = next;
            if (!d.progress.visited.includes(next)) d.progress.visited.push(next);
          }
        });
        if (firstTime) {
          const saved = get().games[gameId];
          set((s) => ({
            versions: {
              ...s.versions,
              [gameId]: [...versions, { version: saved.version, stage, at: now(), game: structuredClone(saved) }],
            },
          }));
        }
      },

      goToStage: (gameId, stage) => {
        const g = get().games[gameId];
        if (!g || g.progress.current === stage) return;
        // Navigation isn't an undoable change: write directly.
        const draft = structuredClone(g);
        draft.progress.current = stage;
        if (!draft.progress.visited.includes(stage)) draft.progress.visited.push(stage);
        set((s) => ({ games: { ...s.games, [gameId]: draft }, lastSavedAt: now() }));
      },

      resetToSeed: (seed) => set({ games: initialGames(seed), versions: {}, undo: null, lastSavedAt: now() }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ games: s.games, versions: s.versions, lastSavedAt: s.lastSavedAt }),
    },
  ),
);

export const useGame = (id: string | undefined) => useSera((s) => (id ? s.games[id] : undefined));
