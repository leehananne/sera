### Stage 4 · 2 of 3 · notes

## Decisions

Based on: Frame B (write first) + Frame D (type-ahead), merged

### Entry

- "Continue to decisions" from the scene
- Scenario sub-step 2

### Exit

- "Continue to events and pressures"
- Back to the scene

### States

- **Empty**: Three round slots with placeholders
- **Partial**: Fewer than three; "Worth adding?" names objectives with no decision
- **Proposed**: Suggestions picked from the type-ahead or examples
- **Confirmed**: Decision written as a choice and linked to an objective
- **Error**: "Needs a choice": text reads as a topic, not a decision

### Sera proposes

- Type-ahead decisions from a few words
- Examples by objective on request
- Topic check (rule-based)

### Instructor decides

- Writes each decision in own words or takes a suggestion
- Links each to an objective

### Reads

- frame.objectives
- scenario.entities (to word suggestions)

### Writes

- scenario.decisions[] {round, text, objectiveId, status}

### Open questions and assumptions

- B and D were drawn for the decisions question, so they sit here as that question's input; Stage 1 already uses both patterns. Confirm this reading of "B and D as input methods".
- One decision per round assumed for three linked rounds; condition-triggered play would need a different layout.

