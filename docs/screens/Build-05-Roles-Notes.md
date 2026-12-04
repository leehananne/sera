### Stage 5 · notes

## Roles

Based on: RolesSort-PRIZM

### Entry

- "Continue to roles" from the builder
- Stepper: Roles

### Exit

- "Continue to how play works" (allowed with unsorted cards; they stay out of the game)
- Back to the builder

### States

- **Empty**: Arrangement not picked; every card in "Not sorted yet" at the top
- **Partial**: Some cards sorted; tray shows the count left
- **Proposed**: Recommended arrangement, sort and link values
- **Confirmed**: Instructor picks or changes them
- **Error**: A player group with no participants: red outline and message

### Sera proposes

- Arrangement recommendation with its reason
- Initial sort of perspectives
- Authority, information and timing values

### Instructor decides

- Arrangement (as diagrams)
- Sort by drag or menu
- Link values; relationship grid; group names

### Reads

- setup.participantCount
- setup.profile
- scenario.entities (perspectives)
- scenario.decisions (what each group owns)

### Writes

- roles.arrangement
- roles.groups[] {name, size, owns, chair}
- roles.placements
- roles.links[]
- roles.relationships[]
- pack.03

### Open questions and assumptions

- Group sizes split evenly (6/5/5) by default. Let the instructor set them?
- Relationship grid has no consumer yet beyond the role briefs.

