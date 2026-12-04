# Sera

Guided wargame-design tool for military instructors. v1 takes an instructor from a blank game to a ready-to-run game pack in eight stages.

- **Spec (source of truth):** `docs/sera-build-spec.md`
- **Kickoff and setup answers:** `docs/kickoff.md`
- **Rules for Claude Code sessions:** `CLAUDE.md`
- **Decisions:** `docs/decisions/`
- **Design system:** PRIZM 4.0, Enterprise light. Clone PRIZM next to this repo as `../prizm` (read-only reference). Components and tokens are copied into `src/`; nothing imports from `../prizm`.

## Setup

Node 20+ and pnpm 9.

```bash
pnpm install
```

```bash
pnpm dev
```

Open the printed local URL. The app uses hash routes, e.g. `/#/games`, `/#/new` (Start), `/#/g/gulf-1990/play`. Saved games from an earlier build are migrated on load (`src/store/migrate.ts`).

## Seeds

Data autosaves to `localStorage` under `sera:v1`. The seed loads only when storage is empty.

| Seed | How | Use |
|---|---|---|
| Gulf crisis 1990, Trial 1 run 2 | default (`VITE_SEED=gulf`) | Full game for every screen |
| Empty | `VITE_SEED=empty pnpm dev` | Empty states; or create a new game from the games list |

To switch seed after a run, clear the `sera:v1` key in browser storage (or call `useSera.getState().resetToSeed("empty")` from the console in dev).

## AI

Copy `.env.example` to `.env` to set options. `VITE_AI_MODE=canned` (default) or `model` (stub). All AI goes through the `SeraAI` interface in `src/ai/`. Nothing is confirmed by AI.

## Scripts

| Script | Does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` | Typecheck and static build to `dist/` (relative paths; runs from any folder) |
| `pnpm test` | Unit tests (rules, store, copy) |
| `pnpm audit:airgap` | Fails on any external URL in source or build |
| `pnpm verify` | All of the above, in CI order |

## Layout

```
src/
├── styles/            PRIZM tokens (copied) + globals
├── lib/utils.ts       cn() from PRIZM
├── components/ui/     PRIZM components, copied unchanged
├── components/sera/   Sera components: AppShell, Header, Stepper, Rail, FooterNav, StatusChip
├── features/          one folder per stage (screens land here in build order)
├── model/             Field<T>, Game and per-stage types (spec §3), stage and nav maps, labels
├── store/             Zustand store: autosave, undo, versions; shell UI state
├── rules/             deterministic checks + tests (spec §5): open items, time budget, blockers
├── ai/                SeraAI interface (next)
├── seed/              gulf-1990.ts, empty.ts
└── routes.tsx         routes from spec §1
```

## Working together

One branch per stage or shared component (`stage/06-play`, `shell/stepper`), merged by pull request. Any change to a decision updates `docs/sera-build-spec.md` in the same pull request.
