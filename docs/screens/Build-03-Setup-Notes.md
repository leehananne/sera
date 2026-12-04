### Stage 3 · notes

## Participants and session

Based on: New game setup (LiveSetup-PRIZM)

### Entry

- "Continue to participants" from Stage 2
- Stepper: Participants

### Exit

- "Continue to scenario" (never blocked)
- Back to Stages 1–2

### States

- **Empty**: Guide preview shows grey placeholders for each unanswered field
- **Partial**: Each answer fills its slot in the guide straight away
- **Proposed**: Facilitator count and session outline suggested; profile taken from an example stays Proposed until edited
- **Confirmed**: Any field the instructor sets or edits
- **Error**: No blocking errors; a warning when participants per facilitator exceed 12

### Sera proposes

- Facilitator count, with its reason
- Session outline for the chosen length
- Participant profile examples on request

### Instructor decides

- Name, profile, services, count, time, facilitators, delivery, constraints
- Marks the count as "confirm before the session" (Unresolved)
- Overrides the suggestion: recorded, not blocked

### Reads

- frame.trainingNeed (purpose line)
- frame.objectives (debrief minutes)

### Writes

- game.name
- setup.profile
- setup.services[]
- setup.participantCount {value, status}
- setup.sessionMinutes
- setup.facilitators
- setup.delivery
- setup.constraints
- pack.01 (guide sections)

### Open questions and assumptions

- The original screen was the entry point and asked the training need again. Placed at Stage 3 here, with the need shown read-only from Stage 1. Confirm the order.
- Participants as a stepper (16) instead of ranges, from run 2 finding 2.
- Live preview model: facilitator guide here, design record elsewhere. The flow board proposes one rail with two tabs.

