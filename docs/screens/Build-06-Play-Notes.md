### Stage 6 · notes

## How play works · redrawn

Based on: Redraw of SyncMatrixV3-PRIZM (option B)

### Entry

- "Continue to how play works"
- Stepper: How play works

### Exit

- "Continue to consequences": blocked only when over the session time; other issues carry as open items
- Back to Roles

### States

- **Empty**: Rounds from Stage 3 with no events; every chosen pressure listed under "Not placed yet"
- **Partial**: Some events placed; tray and gaps show the rest
- **Proposed**: Dashed events and Proposed details
- **Confirmed**: Kept events; confirmed details; fixed events locked
- **Error**: Conflict: follow-up before its trigger; over time. Warnings: three events in a round, a round with no pressure, a group-only report shared with all, every round on partner messages

### Sera proposes

- Round timings and the six details from earlier answers
- Proposed rounds for new events
- Round rhythm (flagged as not asked)

### Instructor decides

- Moves events by drag, or select then "Round" menu
- Resizes rounds (−/+ 5 min)
- Edits title, pressure, who receives it
- Keeps or removes; confirms details; Accept all

### Reads

- setup.sessionMinutes
- frame.objectives
- scenario.decisions
- scenario.events
- roles.groups
- roles.links

### Writes

- play.rounds[] {minutes}
- scenario.events[].round
- play.details {formats, submission, order, end, explain, rhythm}
- pack.01 timed sequence
- pack.05
- pack.07

### Open questions and assumptions

- Conflict rules are deterministic, not AI. Agree the list before build.
- Brief, breaks and debrief are fixed here; editable in a later version?
- List view kept as the keyboard and screen-reader path, not a second design.
- "How players explain decisions" kept as a setting (rationale cards out of scope).

