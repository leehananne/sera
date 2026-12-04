# 0003 · Continue confirms what is on screen

Date: 4 December 2026 · Status: superseded by [0004](0004-continue-confirms-answers.md) the same day

## Context
The sources disagreed. The flow board's legend said Continue "confirms what is on screen, then moves on". The spec, and the flow board's own "When Continue is held" table, said Continue confirms nothing and Proposed answers carry forward as open items. The Stage 2 screen did a third thing: Continue appeared only after "Confirm kept objectives" confirmed every objective in one click. Annotated comparison was reviewed in the session.

## Decision
Continue confirms what is on screen: it is the usual pattern for stepped flows, and the design will iterate with users.

- **Confirmed by Continue:** every Proposed answer on the page being left. Source and reason are kept (provenance stays "from Sera"), changed-upstream is cleared.
- **Not confirmed by Continue:** Unresolved items (a deliberate "decide later"), removed objectives, events not placed in a round. These stay open.
- **Blocked:** unchanged. Only errors hold Continue (empty training need, rounds over the session time).
- **Per page, not per stage:** Stage 4 has three pages; each Continue confirms its own page only. The page-to-field map is `SCREENS` in `src/rules/confirm-on-continue.ts`.

## Safeguards
The Trial 1 test run found 22 of 32 replies simply accepted a recommendation, and the deck's Stage 2 design (per-item "Looks right" and Remove) exists to make each acceptance deliberate. Confirm-on-Continue is a bulk accept, so:
1. **Never silent.** The footer states the count before the click: "Continue confirms 3 proposed answers on this screen."
2. **Reversible.** The confirmations and the stage move are one store change; one Undo reverts both.
3. **Measured.** Each use writes a `confirm-on-continue` event with the page and count to `game.log` (research only, never shown to instructors), so the fortnightly sessions can see how often answers are confirmed in bulk rather than one by one.

## Consequences
- Stage 2's separate "Confirm kept objectives" button is no longer needed; Continue does the same. Per-item "Looks right" stays.
- Open items shrink to Unresolved, unplaced and issue items once a stage is passed, so the header count means "still to decide".
- Revisit if the research log shows most confirmations come from Continue rather than per-item actions.
