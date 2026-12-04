### Stage 7 · notes

## Consequences · new

Based on: New screen, same patterns (status chips, outcome-labelled choices, pack preview)

### Entry

- "Continue to consequences"
- Stepper: Consequences

### Exit

- "Continue to review and handover"
- Back to How play works

### States

- **Empty**: Choices for who rules; no conditions; branch table lists events with no branches
- **Partial**: Some branches confirmed
- **Proposed**: Conditions, start levels and branches proposed from events and objectives
- **Confirmed**: "Looks right" per branch; who rules confirmed
- **Error**: Condition moved by nothing in play; branch tied to an event with a Stage 6 conflict

### Sera proposes

- Conditions to track and their levels
- Two branches per event, with condition effect
- Procedure for unexpected decisions

### Instructor decides

- Who rules (outcome-labelled choices)
- Start level per condition; adds or removes conditions
- Confirms or edits each branch

### Reads

- scenario.events (placed)
- play.rounds
- roles.groups
- frame.objectives

### Writes

- consequences.whoRules
- consequences.method
- consequences.uncertainty
- consequences.conditions[] {levels, start, movedBy}
- consequences.branches[]
- consequences.procedure
- pack.06, pack.07, pack.01

### Open questions and assumptions

- Levels are words, not scores (doc rule: no unsupported precision). Confirm three levels per condition.
- Branches are prompts, not scripts: confirm the wording with facilitators.

