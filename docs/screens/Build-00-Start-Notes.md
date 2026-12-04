### Start · notes

## How to begin a new game

Based on: route picker drafted for experienced designers; adopted into the flow

### Entry

- "New game" on the games list

### Exit

- Guided → Training need (the screens on this page)
- Direct → Stages 1–2 on one page (alternative board below Stages 1–2)
- From a document → extraction with sources (alternative board below Stages 1–2)
- From a past game → Direct, with the duplicated game's answers set to Proposed
- The way of working can be switched later from the header (Guided · Direct)

### States

- **Empty**: No route chosen; Continue disabled
- **Partial**: "From a past game" chosen with no game selected; Continue disabled
- **Ready**: Route chosen (and a game, for past games)

### Sera proposes

- Nothing on this screen

### Instructor decides

- Route
- Which past game to duplicate

### Reads

- games list (past games)

### Writes

- game.mode: guided | direct
- game.source: blank | document | duplicate {gameId}

### Open questions and assumptions

- Remember the last route per user, or ask every time?
- Direct mode drawn for Stages 1–2 only; the header switch shows Direct as unavailable elsewhere until drawn.
- Duplicating: which stages reset to Proposed, and which are cleared?

