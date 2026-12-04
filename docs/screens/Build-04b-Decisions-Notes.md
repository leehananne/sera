### Stage 4 · 2 of 3 · notes

## Decisions

Based on: "One round at a time" alternative, chosen in review; previous B + D version kept below as an alternative

### Entry

- "Continue to decisions" from the scene
- Scenario sub-step 2

### Exit

- "Continue to events and pressures" (allowed with rounds open; they count as open items)
- Back to the scene
- Previous round · Next round move between rounds on the same screen

### States

- **Empty**: Round has no decision; checks show empty rings; rail says "Not yet set"
- **Partial**: Text typed but no objective picked; checks tick live as the wording changes
- **Done**: Text and an objective set; rail shows a tick and the objective; Objectives covered ticks it off

### Sera proposes

- "What the groups know" per round, from the scene and earlier rounds
- Two examples per round, only on request

### Instructor decides

- Writes each decision in own words, or uses an example
- Picks the objective it tests

### Reads

- frame.objectives
- scenario.entities, scenario.facts (what the groups know)

### Writes

- scenario.decisions[] {round, text, objectiveId, status}

### Checks (rule-based, never blocking)

- Starts with a choice ("Decide…")
- Has options a group could argue either way
- Rests on information that may be wrong or incomplete
- Tests an objective
Shown as plain ticks and rings (system-reported state, not clickable). A round counts as done once it has text and an objective; the wording checks are guidance.

### Open questions and assumptions

- Wording checks are simple patterns in this draft; a model-backed check could catch topics that start with "Decide".
- One decision per round assumed for three linked rounds; condition-triggered play would need a different layout.

