### Stage 4 · 3 of 3 · notes

## Events and pressures

Based on: Game builder (GameKit-PRIZM)

### Entry

- "Continue to events and pressures"
- Scenario sub-step 3

### Exit

- "Continue to roles"
- Back to decisions

### States

- **Empty**: Catalogue open on "Events"; rounds row empty
- **Partial**: Components added; pressures with no event noted in Stage 6
- **Proposed**: Each event is placed in a proposed round, dashed, with Keep
- **Confirmed**: Kept events; fixed historical events locked
- **Error**: Moving a fixed event is refused with a message; a round with three events warns

### Sera proposes

- Proposes events per chosen pressure, with a round and a reason
- Fit lines on each card (who controls, who sees, what it sets up)

### Instructor decides

- Adds or removes components
- Keeps, drags or moves events between rounds (menu as keyboard path)

### Reads

- scenario.entities
- scenario.decisions
- scenario.pressures

### Writes

- scenario.events[] {pressure, round, status, provenance, visibleTo, after}
- scenario.entities (from added forces)
- pack.03, pack.07 drafts

### Open questions and assumptions

- Shared library across games: in or out of the first build? Tab kept, empty.
- Event placement now exists here and in Stage 6. Proposed: builder proposes, matrix is the place to finalise; both edit the same field.

