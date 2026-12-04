### Stage 4 · 1 of 3 · notes

## Set the scene

Based on: Set the scene (SceneMap-PRIZM)

### Entry

- "Continue to scenario" from Stage 3
- Stepper: Scenario; sub-steps: Setting and actors

### Exit

- "Continue to decisions" (sub-step 2)
- Back to Stage 3

### States

- **Empty**: Scenario type question first: own idea, suggested options, adapted historical event
- **Partial**: Text without map, or map without text: "Place on map" and "Add to text" prompts
- **Proposed**: Forces and actors extracted from the text; looked-up facts listed with sources
- **Confirmed**: Each symbol and fact once checked; names stay linked between text and map
- **Error**: Sourced item with no source attached; reported item with no confidence

### Sera proposes

- Looks up and cites historical facts for the reference window
- Extracts forces and actors from the text
- Flags what the setting cannot cover (e.g. Digital in 1990)

### Instructor decides

- Scenario type and reference window
- Writes, draws, or both
- Per item: side, source (Sourced or Exercise invention), confidence, who sees it

### Reads

- setup.services (coverage check)
- roles.groups (who-sees options, once set)

### Writes

- scenario.kind
- scenario.window
- scenario.narrative (with mention ids)
- scenario.facts[] {text, citation}
- scenario.entities[] {aff, type, echelon, x, y, provenance, confidence, visibleTo}
- pack.04

### Open questions and assumptions

- Map is a schematic, not geography. Is a real basemap needed for adapted historical scenarios?
- APP-6 dashed outline means planned or suspected; used here for "reported, unconfirmed". Still open from the deck.
- "Who can see it" lists the three groups before Roles exists: proposed as the arrangement from Stage 3 services, editable in Roles.

