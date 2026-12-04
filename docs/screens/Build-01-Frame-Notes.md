### Stages 1–2 · notes

## Training need and objectives

Based on: Frame E (FrameV2-PRIZM); B and D patterns on the need field

### Entry

- First screen of a new game, after "New game" on the games list
- Stepper: Training need or Objectives, any time

### Exit

- "Confirm and continue" moves from need to objectives (same screen, second step)
- "Continue to participants" appears once every kept objective is confirmed
- Back: from objectives to the need, edits kept

### States

- **Empty**: Need field blank; help bar and starting areas shown; record shows "Not yet set"
- **Partial**: Text typed; "Sounds like" offers up to two matching needs
- **Proposed**: Objectives and evidence proposed from the need; orange left edge
- **Confirmed**: Need confirmed on continue; each objective confirmed with "Looks right"
- **Error**: Confirm with an empty need: inline message, focus returns to the field

### Sera proposes

- Matches typed notes to known needs (type-ahead)
- Examples, a recommendation with one reason, a rephrasing: each only on request
- Objectives with one evidence line each, from the need
- Debrief cost per objective (20 min)

### Instructor decides

- Writes the need in own words, or picks up to two matches
- Keeps, removes and edits each objective
- Confirms; nothing is confirmed by default

### Reads

- game.frame (resume)

### Writes

- frame.trainingNeed
- frame.startingAreas
- frame.objectives[] {text, evidence, status, source}
- frame.debriefMinutes (derived)
- log: help requests

### Open questions and assumptions

- Cap of two matches and the debrief-cost warning come from run 2, where "all" turned one need into three objectives. Keep the cap?
- Seed keeps three objectives to match Trial 1; the screen warns at three.

