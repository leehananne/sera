# 0004 · Continue confirms the screen's answers, never generated items

Date: 4 December 2026 · Status: decided (to iterate with users) · Supersedes [0003](0003-continue-confirms.md)

## Context
Spec v0.2 (4 December review) adds an Accept toggle on every item Sera generates and the rule "nothing generated is accepted by default". 0003 had Continue confirm every Proposed answer and item on the page, which would accept Sera's objectives, events and rules in bulk. The Build board still says Continue "confirms what is on screen", and the Stages 1–2 notes say "Need confirmed on continue; each objective confirmed with Accept".

## Decision
Chosen by the product owner from three options (answers only, nothing, everything on screen):

- **Confirmed by Continue:** each Proposed answer to the screen's own questions, that is each `Field` on the page (training need, starting areas, participant profile, session time, facilitators, the six play details, the three rulings). Source and reason are kept; changed-upstream is cleared.
- **Never confirmed by Continue:** items Sera generates as cards or rows, that is every `Tracked` list item (objectives, facts, entities, decisions, events, groups, links, relationships, conditions, branches, debrief questions, rehearsal fixes). Each needs Accept. Unresolved answers also stay open.
- **Blocked:** unchanged. Only errors hold Continue (empty training need, rounds over the session time).
- **Per page:** the page-to-field map is `SCREENS` in `src/rules/confirm-on-continue.ts`; it lists `Field`s only.

## Safeguards (kept from 0003)
1. The footer states the count before the click.
2. The confirmations and the stage move are one store change; one Undo reverts both.
3. Each use writes a `confirm-on-continue` event to `game.log` (research only).

## Consequences
- Open items now include every generated item not yet accepted, so the header count is higher on a fresh AI-heavy game. That is the intended signal.
- The Stages 1–2 note "Continue to participants appears once every kept objective is confirmed" is not adopted: Continue is blocked only by errors. Unaccepted objectives remain open items. Revisit if users skip objectives.
