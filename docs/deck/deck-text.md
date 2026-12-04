# Screen options deck · text export

Extracted from `from-instructor-document-to-draft-screens.pptx` (36 slides, 2 December 2026, updated 3 December) so sessions can read it without PowerPoint. Slide text, tables and speaker notes; images are not included.

=== Slide 1 ===
GUIDED WARGAME DESIGN TOOL · WORKING DRAFT
From instructor document to draft screens
How the Trial 1 instructions became a set of questions, input modes, market research and early screen concepts.
For team discussion · 2 December 2026
[notes] Working draft for the team. Walks through the path from the user's Trial 1 document to the screen concepts on the north-star canvas.

=== Slide 2 ===
OVERVIEW
Five steps from the user’s document to draft screens
01
Instructor document
Trial 1 instructions, v1.1. Written for ChatGPT, given to the team by the user.
02
Questions pulled out
29 core topics across 8 stages, separated from rules meant only for the AI.
03
Input modes
Five ways to answer: write, pick, set, draw, arrange. Mapped to every question.
04
Market research
22 screens from 11 products outside defence, tagged by industry and by how they ask and show.
05
Draft screens
12 clickable screens and a storyboard, with variations for Frame, Scenario and How play works.
Alongside
A ChatGPT test run of the same document showed what an instructor experiences today. Its design record supplied realistic content for the screens, and its friction points shaped steps 03 and 05.
All working material sits on the north-star canvas: stage × inspo map, sorted document, test-run findings, screens and parking lot.
[notes] One slide to frame the whole deck. Each step maps to a section that follows. The test run is a side input rather than a step.

=== Slide 3 ===
01 · SOURCE · 1 OF 4
Two inputs: the instructions and a test run of them
Instructor document
Trial 1 Wargame Design Instructions · v1.1, 9 Nov 2026
An eight-stage journey from training need to a facilitated decision game
29 core topics across seven stages
Questions for the instructor mixed with behaviour rules for the AI
Ends in a numbered conduct pack, 01 Facilitator Guide to 08 Debrief Guide
ChatGPT test run
The same instructions, run end to end · 27 Nov 2026
Stopped at Stage 7 (how consequences are decided) when the usage limit was reached
25 of 29 core topics confirmed; review and rehearsal not reached
Produced a realistic record: a fictional escalating regional crisis, two player teams, three linked rounds, a 210-minute session
[notes] The document is the closest thing to a spec of what the tool must ask. The run shows how it feels as a chat. A quick test by the team, not a real instructor.

=== Slide 4 ===
01 · SOURCE · 2 OF 4
Instructor questions, separated from AI instructions
The document is written for ChatGPT, so what the instructor sees is tangled with how the AI should behave. Sorting it into three lanes shows what becomes screen content.
Instructor sees or does
Becomes UI copy and controls
“What would you like your participants to get better at?”
“Show me examples · Help me decide · Help me phrase my answer”
Design record statuses: Confirmed, Proposed, Unresolved
Rules that become UI behaviour
Written for the AI, really interaction design
One focused question at a time, at most three grouped
Minor details proposed as visible defaults for review
“Do not preselect answers”
AI-only: drops out in an app
Exists because the tool is a chat
Start the workflow when the file is attached
“Do not fabricate buttons, dropdowns or persistence”
Counting questions by hand for the trial report
[notes] Full sort is on the canvas board “Trial 1 doc — instructor vs AI, sorted”. Verbatim questions per stage are quoted under each row of the stage map.

=== Slide 5 ===
01 · SOURCE · 3 OF 4
29 core topics across eight stages
Stage | Example, verbatim from the document | Core topics
1 · Training need | “What would you like your participants to get better at?” | 1
2 · Learning objectives | “What observable evidence would show that?” | 2
3 · Participants and constraints | “Total session time INCLUDING briefing and debrief.” | 6
4 · Scenario and decisions | “Pressures and trade-offs that make decisions difficult.” | 4
5 · Roles and interaction | “Shared, separate or mixed information access.” | 5
6 · How play works | “Required player submissions.” | 6
7 · Consequences and facilitation | “How uncertainty is represented; chance only where deliberately justified.” | 5
8 · Review, rehearsal, handover | Rehearse “ONE decision cycle”, then hand over the conduct pack | none fixed
The document treats 29 as a coverage baseline, not a quota of screens. Each stage’s verbatim questions are quoted on the stage map.
[notes] Order matters: the document asks the training need and objectives before decisions. The first Frame drafts asked decisions first; Frame v2 corrects that.

=== Slide 6 ===
01 · SOURCE · 4 OF 4
The test run: complete content, but the AI did the designing
25 / 29
core topics confirmed before the usage limit
32
instructor replies to reach Stage 7
22
replies that simply accepted a recommendation (“yes”, “ok sure”)
0
answers written in the instructor’s own words
Recommendations did the designing
A recommendation came with almost every question, unasked. The document only calls for one on “Help me decide”.
One question per turn is slow
Most turns settled minor details (numbers, formats, end condition) that could be reviewed together on one screen.
The counters were unreliable
Checkpoints showed “Follow-ups: 0 · Review items: 0” despite 22 approvals and 6 help requests. An app should log these as events.
A quick test by the team, not a real instructor: read as a stress test of the flow, not as user behaviour.
[notes] Patterns worth keeping from the run: a design-record table at each checkpoint, a design-implication line after an override, the timetable shown as blocks.

=== Slide 7 ===
02 · INPUT MODES · 1 OF 2
Five ways an instructor could answer
Write
Free text, with type-ahead and “help me phrase my answer”.
Training need · unexpected decisions
Pick
Cards, chips or small diagrams to compare options side by side.
Team arrangement · information formats
Set
Steppers, sliders and toggles for short factual answers.
Participants, time, facilitators
Draw
A map with military symbols, kept in sync with written text.
Scenario · perspectives
Arrange
Drag to sort, connect, or place on a timeline.
Perspective sorting · role links · rounds and timing
Principle: writing is always available through a mode switch. Each question gets a default mode; instructors choose by proficiency, not by being labelled.
[notes] Responds to the concern that a chat flow is too wordy and does not help instructors who are not articulate.

=== Slide 8 ===
02 · INPUT MODES · 2 OF 2
Default input mode per question
Stage | Proposed default | Alternatives
1 · Training need | Write, with type-ahead | Examples on request
2 · Objectives and evidence | Keep, edit or remove proposals | Write
3 · Participants and constraints | Set, all on one screen | Pick an example, then edit
4 · Setting and perspectives | Draw and write together | Write only / Draw only / Catalogue
4 · Decisions and pressures | Pick, ranked Arrange on rounds (stage 6) | Write
5 · Roles | Pick a diagram Sort Connect | Write
6 · How play works | Sync matrix Rationale cards | Blank box / List view
7 · Consequences | Pick Qualitative tracker, no scores | Write
8 · Review and rehearse | Play one round with a curveball | Pack review checklist
[notes] Updated 3 Dec after the full Trial 1 run and design review: Training need leads with writing plus type-ahead (Frame E with B and D), starting-area chips dropped; multi-selects ranked so “all” cannot inflate scope; examples open for editing once picked; the conditions tracker is qualitative, as agreed in run 2; rehearsal is played, not stepped through. The canvas board “Input modes by question” still shows the original mapping.

=== Slide 9 ===
03 · MARKET RESEARCH
22 screens from 11 products, 4 of them in education
Education 8 screens: closest to the task (an expert setting up a learning experience for others), so these weigh most. Other industries 14 screens: borrowed for a specific pattern (maps, inboxes, builders, live previews).
#01 SchoolAI
Education · K-12
#02 Kajabi
Education · courses
#03 SeatGeek
Ticketing
#04 SeatGeek
Ticketing
#05 Felt
Mapping / GIS
#06 Felt
Mapping / GIS
#07 Felt
Mapping / GIS
#08 Felt
Mapping / GIS
#09 Felt
Mapping / GIS
#10 Felt
Mapping / GIS
#11 Intercom
Customer support
#12 Sana AI
Workplace AI
#13 Attio
CRM
#14 Attio
CRM
#15 Uxcel
Education · skills
#16 Uxcel
Education · skills
#17 Uxcel
Education · skills
#18 Uxcel
Education · skills
#19 Uxcel
Education · skills
#20 Whereby
Video meetings
#21 IKEA
Retail / home
#22 Teachable
Education · courses
[notes] Each screen is tagged with its industry. Education carries most weight because the instructor's job in Sera is closest to course and lesson design; the other industries widen the range of ways to ask for input and show a result. Kajabi and Teachable are course platforms, SchoolAI is K-12 teaching, Uxcel is professional skills training. Screens from Mobbin.

=== Slide 10 ===
04 · DRAFT SCREENS · OVERVIEW
12 clickable screens and a storyboard, by stage
Stage | Screens drafted | Variations
3 · Participants and constraints (shown first) | A: New game setup with live facilitator guide | 1
1–2 · Training need, objectives | A: Cards first / B: Write first / C: Editor with examples panel / D: Type-ahead / E: Training need first | 5
4 · Scenario and decisions | A: Set the scene / B: Game builder | 2
5 · Roles and interaction | A: Pick, sort and connect roles | 1
6 · How play works | A: Sync matrix / B: Matrix with compact details | 2
Play and Debrief tools | A: Decision replay (outside the Design tool’s scope) | 1
Across all stages | A: Storyboard, one scene filled stage by stage | concept
Neutral styling on purpose, so discussion stays on interaction, not visuals. All screens use the fictional scenario from the test run.
[notes] Every screen is clickable on the canvas (Play button). Each stage opens with what the instructions ask and what ChatGPT asked in the test run, then shows its screens.

=== Slide 11 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 1 OF 7
Participants and constraints (Stage 3)
Who is playing, for how long, with how many facilitators and where. The live preview is shown on this stage first.
From the Trial 1 instructions
Six topics: participant roles, seniority and experience; services and specialisations (multi-select); participant count; total session time including briefing and debrief; facilitators and support; in-person, online or mixed delivery and practical limits
Use the instructor’s own terms; do not assume Information means intelligence or Digital means only cyber
Unknowns stay open or become provisional assumptions the instructor approves
Output: a feasible scope, provisional team sizing and a time envelope; any objective changes proposed one by one.
What ChatGPT asked in the test run
Question | Options and help offered | Answer
Who are the participants? | Three example groups on “show me examples” | “2”
Which services or domains should be represented? | Air · Land · Sea · Digital · other, multi-select | “all”
How much total time, including briefing and debrief? | 2 h · half day · full day examples | “full day”
How many facilitators or support staff? | Recommendation on “help me decide”: two | “ok sure”
How will the session be delivered? | In person · online · mixed · other, with examples | “in person”
Any practical constraints to plan around? | Room, equipment, access, movement | “none”
[notes] Questions paraphrased from the 2 December transcript. Six turns of short answers here are what the setup screen collapses into one form.

=== Slide 12 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 2 OF 7 · SETUP START
Before any answer, the guide is a skeleton
Answer
Nothing yet.
Guide updates
Grey placeholders show what the facilitator guide will hold. The rows at the bottom name the stage that fills each one, so what is still to come stays visible from the start.
Orange outlines mark what changed. PRIZM 4.0 version of the screen.
[notes] Opening state. The preview is the real output, the facilitator guide, not a summary of answers.

=== Slide 13 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 3 OF 7 · SETUP STEP 1 OF 5
The game name becomes the guide’s title
Answer
Game name: Exercise Northern Gate.
Guide updates
The title placeholder is replaced by the name.
Orange outlines mark what changed. PRIZM 4.0 version of the screen.
[notes] Smallest possible change, shown first, so the link between answer and output is learned on step one.

=== Slide 14 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 4 OF 7 · SETUP STEP 2 OF 5
Participants set the room and the facilitator count
Answer
Participants: 11–20.
Guide updates
Two labelled rows appear in the room: Facilitators with 2 squares, Participants with 16 circles. Both figures fill the summary row.
Orange outlines mark what changed. PRIZM 4.0 version of the screen.
[notes] One answer drives three updates. The facilitator count is filled in without extra copy; − and + change it.

=== Slide 15 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 5 OF 7 · SETUP STEP 3 OF 5
Session time becomes a timed outline
Answer
Total session time: 3–4 h.
Guide updates
The outline bar shows brief, three rounds with breaks, and debrief in proportion. A note says timings can be adjusted later in How play works.
Orange outlines mark what changed. PRIZM 4.0 version of the screen.
[notes] Turns an abstract duration into a structure the instructor can sanity-check at a glance.

=== Slide 16 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 6 OF 7 · SETUP STEP 4 OF 5
Delivery completes the summary row
Answer
Delivery: In person.
Guide updates
The last summary value fills; every placeholder in the top card is now real. Online relabels the room rows; hybrid splits participants into in-room and remote rows.
Orange outlines mark what changed. PRIZM 4.0 version of the screen.
[notes] Completion is visible without a progress bar: no grey left in the top card.

=== Slide 17 ===
04 · DRAFT SCREENS · LIVE PREVIEW (ALL STAGES) · 7 OF 7 · SETUP STEP 5 OF 5
Changing the facilitator count just updates the guide
Answer
Facilitators: changed from 2 to 3.
Guide updates
A third square joins the Facilitators row and the summary row updates. Nothing comments on the change.
Orange outlines mark what changed. PRIZM 4.0 version of the screen.
[notes] Expert users keep control. The tool records the deviation without blocking it, matching the document’s statuses (Proposed vs Confirmed).

=== Slide 18 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 1 OF 7
Frame (Stages 1–2)
Training need and learning objectives: the first two stages, and the first thing an instructor sees.
From the Trial 1 instructions
Stage 1 asks one question: what should participants get better at, as an observed difficulty or a capability to develop
Offers starting areas (procedures and coordination, tactical or operational judgement, strategic reasoning, help me identify it, own words) and one focused follow-up if the answer is vague
Stage 2 proposes a few objectives from the need, each paired with observable evidence and reviewed one by one; instructors never write formal wording from scratch
Good outcomes are not treated as good reasoning, or bad outcomes as poor decisions
Output: a concise training need with a suitability check, then objective and evidence pairs.
What ChatGPT asked in the test run
Question | Options and help offered | Answer
What would you like your participants to get better at? | Five starting areas as A–E | “D”, help me identify it
What did they find difficult, or what should they handle better? | Follow-up; three example needs on “help me decide” | “all 3”
Proposed combined training need: does it capture it? | Confirm or change | “sure”
Three objective and evidence pairs: accept, edit or reject each | Per-item review | “accept all”
[notes] Questions paraphrased from the 2 December transcript. Each turn also offered Show me examples · Help me decide · Help me phrase my answer · Other.

=== Slide 19 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 2 OF 7
Frame: cards first, or write first
A
Cards first
Example decisions as cards, tagged by area and level
Add up to four; added cards are outlined
Area chips filter the cards
“Write your own” sits underneath, with a topic check
Trade-off: fast for novices; experts are forced to use someone else’s wording.
B
Write first
Four numbered slots; typing comes first
Instant check flags a topic that is not yet a decision
Area chips show coverage (ticked, dashed), not a filter
Examples only on request; “Worth adding?” fills gaps afterwards
Trade-off: respects experts; novices have to know to ask for help.
[notes] Key elements cropped from the four Frame screens. Same question in every version: what decisions must students make. Full screens are on the canvas.

=== Slide 20 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 3 OF 7
C
Write first, with examples always open
Examples panel
Left: the same four slots as B. Writing comes first, with the topic check under a slot
Right: an examples panel, open from the start, narrowed by the area chips
Insert drops an example into the next empty slot; “In your list” marks one already used
Hide closes the panel for anyone who does not need it
How it differs: B hides examples behind “Stuck? Browse examples”. C shows them from the start.
Trade-off: help is always in view, at the cost of a busier screen and a pull towards copying examples.
[notes] Full screen from the canvas (PRIZM 4.0). The orange outline marks what is different from B.

=== Slide 21 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 4 OF 7
D
Write first, with suggestions while typing
Type-ahead
Type a few words in a slot (here “convoy”)
Worked-up decisions that match drop down, each tagged with its area
“Keep my own wording” is always the last option
The game brief on the right fills as decisions are added
How it differs: nothing to open and nothing beside the slots: help appears only while typing, under the slot being typed in.
Trade-off: needs a first word to get going.
Proposed
B and D combined: write first with type-ahead, plus the “Worth adding?” check. C as the fallback if novices miss the examples button.
[notes] Full screen from the canvas (PRIZM 4.0). The orange outline marks what is different from B.

=== Slide 22 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 5 OF 7
E
Step 1: training need first
Design record
Help on every question
Opens on the training need, as the Trial 1 document does; a rough note is enough
The document’s help line as buttons on every question: examples, help me decide, phrase my answer
A design record builds on the right: Confirmed, Proposed, Not yet set
How it differs: A to D change how one question is answered. E changes the stage itself: need first, then objectives and evidence, with the record alongside. B and D’s writing and type-ahead sit inside it.
Trade-off: more steps before decisions are named; keep-or-remove saves rewriting.
[notes] Addresses two test-run findings: recommendations stay visibly Proposed until confirmed, and counting moves from the AI to the app. Full screens on the canvas (PRIZM 4.0).

=== Slide 23 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 6 OF 7
E
Step 2: objectives and evidence to keep or remove
Sera proposes the objective from the training need; nothing is confirmed until the instructor says so
Four indicators of what a facilitator would observe, each with Keep or Remove instead of a blank box to fill
The same help buttons as step 1 sit under the question
The design record moves the objective and evidence from Not yet set to Proposed, then Confirmed
From the test run: the instructor accepted all three proposed pairs in one reply. Per-item Keep and Remove makes each one a deliberate choice.
[notes] Step 2 of design E, shown full size. PRIZM 4.0 version.

=== Slide 24 ===
04 · DRAFT SCREENS · FRAME (STAGES 1–2) · 7 OF 7 · TRADE-OFFS
Frame: how the options compare
A
Cards first
B
Write first
C
Examples panel
D
Type-ahead
E
Training need first
1
Ease of adoption
●●● High
Pick, do not compose
●●○ Medium
Blank slots; help sits behind a button
●●● High
Examples always in view; Insert
●●○ Medium
Familiar search pattern; needs a first word
●●● High
One question at a time; a rough note is enough
2
Quality of training
●●○ Medium
Generic examples may not fit the need
●●● High
Own context; topic check enforces a real decision
●●○ Medium
Risk of copying examples verbatim
●●● High
Own words, refined to a well-formed decision
●●● High
Decisions trace back to the need and indicators
3
Productivity
●●● High
Fastest route to a first draft
●●○ Medium
Strong for experts, slow for novices
●●○ Medium
Busier screen to scan
●●● High
Fewest steps to a usable decision
●●○ Medium
More steps; keep-or-remove saves rewriting
4
Fits different proficiencies
●○○ Low
One path; experts steered to stock wording
●●○ Medium
Suits experts; novices must ask
●●○ Medium
Suits novices; Hide for experts
●●● High
Help scales to what is typed
●●● High
Examples, decide and phrase on every question
Proposed
E’s flow (need first, design record), with B and D as the input on each question. C as the fallback if novices miss the examples button.
Team assessment from the drafts, not yet tested. To validate with instructors at the fortnightly sessions.
[notes] Ratings are relative within this set. E is a flow, A to D are input patterns, so they combine rather than compete.

=== Slide 25 ===
04 · DRAFT SCREENS · SCENARIO (STAGE 4) · 1 OF 4
Scenario (Stage 4)
Where the game is set, which decisions it turns on, what makes them hard and whose views it needs.
From the Trial 1 instructions
Four topics: scenario preference (own idea, suggested options, adapt a historical or public event), decisions linked to the objectives, pressures that make them hard, and the perspectives the scenario needs
Pressures offered as choices: competing priorities, resource limits, uncertain information, time pressure, stakeholder disagreement
Real events: set a reference date, check facts against sources and keep them apart from exercise inventions
No scripted outcome and no lore beyond what decisions and facilitation need
Output: a short scenario outline and the decision opportunities.
What ChatGPT asked in the test run
Question | Options and help offered | Answer
What would you prefer for the scenario? | Own idea · suggest options · adapt an event · other | “C”, adapt an event
Which historical or public event would you like to adapt? | Three examples, then a recommendation (Gulf crisis) | “sure”
Proposed reference window, 2–6 August 1990, with sources | Confirm or pick another point | “yep”
Proposed central decision, then three decision prompts | Use, adapt, different examples, own | “all”
What pressures should make those decisions difficult? | Five pressures, multi-select | “all”
Which perspectives should the scenario include? | Six actors; none becomes a team automatically | “all”
[notes] Questions paraphrased from the 2 December transcript. The run gave no geography or actor positions, the gap the scene map and game builder fill.

=== Slide 26 ===
04 · DRAFT SCREENS · SCENARIO (STAGE 4) · 2 OF 4
A
Set the scene: write it, draw it, or both
Write, Draw and Both modes; names in the text stay linked to map symbols
Frames follow NATO APP-6: friend, hostile, neutral, unknown
Each symbol carries confidence and who can see it at the start, which answers who sees what
Fills the gap the test run left: geography and actors “open for now”
Setting
Perspectives
Information access
Output: Opening situation
A dashed outline normally means planned or suspected in APP-6, not “unconfirmed”: to check with users.
[notes] Only Place and Select work in the draft; area, movement and label tools show the concept.

=== Slide 27 ===
04 · DRAFT SCREENS · SCENARIO (STAGE 4) · 3 OF 4
B
Game builder: furnish the scene from a catalogue
Catalogue by type: forces (ORBAT), actors, events, materials; search by what the game needs
Each card says who controls it, who sees it and what it sets up
“Add to game” places it on the map, a round or the teams row; “In game” marks what is used
Events land in the round the system proposes, shown dashed with a Proposed tag. Keep makes it solid; drag the handle to move it to another round
Rounds and teams fill as components land; save and share sit top right
[notes] From the parking-lot idea “online shopping to furnish the game”. The same scene as Set the scene, reached by adding components instead of writing or drawing.

=== Slide 28 ===
04 · DRAFT SCREENS · SCENARIO (STAGE 4) · 4 OF 4 · TRADE-OFFS
Setting the scene: how the options compare
Write
Scene as text
Draw
Map with APP-6 symbols
Both, linked
Text and map in sync
Catalogue
Game builder (IKEA-style)
1
Ease of adoption
●●● High
No new skill to learn
●●○ Medium
Symbol tools to learn, though APP-6 is familiar
●●○ Medium
A mode switch to learn; either mode works alone
●●● High
Browse and add, like shopping
2
Quality of training
●●○ Medium
Geography and actors stay vague, as in the test run
●●● High
Positions, confidence and visibility made explicit
●●● High
Text gives intent, map gives geometry, kept consistent
●●○ Medium
Stock components can make scenarios generic
3
Productivity
●●● High
Fast to draft
●●○ Medium
Placing symbols takes time
●●○ Medium
Linked names avoid entering things twice
●●● High
Reusable components; time budget always visible
4
Fits different proficiencies
●●○ Medium
Favours articulate instructors
●●○ Medium
Favours visual planners
●●● High
Each instructor works in the mode that suits them
●●○ Medium
Strong for novices; experts may find it limiting
Proposed
Both, linked, as the default, with Write always available. The catalogue as a later accelerator for components such as ORBAT data and special events.
Team assessment from the drafts, not yet tested. To validate with instructors at the fortnightly sessions.
[notes] Draw and Both depend on the APP-6 conventions check (dashed outline meaning) raised in the open questions.

=== Slide 29 ===
04 · DRAFT SCREENS · ROLES (STAGE 5) · 1 OF 2
Roles (Stage 5)
How participants are organised, who decides what, who sees what and how teams coordinate.
From the Trial 1 instructions
Five topics: team arrangement, where each perspective sits (player role, team, information source or facilitator-played actor), decision authority and its limits, shared, separate or mixed information, and coordination channels and timing
Picking a domain or function does not create a team; arrangements should fit the objectives, participant numbers and facilitator capacity
Every role must contribute; hidden information stays separate
Output: a role table with objective, authority, initial knowledge and coordination for each role.
What ChatGPT asked in the test run
Question | Options and help offered | Answer
How should participants be organised? | One team · same problem · distinct responsibilities · opposing · other | “C? dont understand option D”
(After a clarification) Recommended: three groups with distinct responsibilities | Use, adapt or choose another | “yes”
Proposed allocation of perspectives to groups and facilitator updates | Confirm or change | “yes”
Proposed authority structure for each group | Confirm or change | “use this”
Information access: mixed recommended | Mixed · all shared · separate by group | “sure”
Coordination: in-room discussion, shared board, checkpoints | Use, adapt or another method | “ok sure”
[notes] Questions paraphrased from the 2 December transcript. The option the instructor could not parse (opposing teams) is why the screen shows each arrangement as a small diagram.

=== Slide 30 ===
04 · DRAFT SCREENS · ROLES (STAGE 5) · 2 OF 2
Roles: pick, sort and connect
Team arrangement as four small diagrams to compare
Perspectives as a drag-and-drop sort into teams, facilitator-played actors or information sources, with a menu fallback
Authority, information and coordination as labelled links between teams: authority, information, timing
Relationship grid between actors: close, allied, neutral, unknown, adversary
[notes] Relationship grid came from the parking lot. Unknown is a valid value: the game can reveal a relationship during play.

=== Slide 31 ===
04 · DRAFT SCREENS · HOW PLAY WORKS (STAGE 6) · 1 OF 4
How play works (Stage 6)
How the game moves: rounds, what players receive and submit, in what order, how time is split and when it ends.
From the Trial 1 instructions
Six topics: progression (one decision in depth, linked rounds or condition-triggered), update formats, required submissions, simultaneous or sequential submission, how the known session time is split (without re-asking it), and end conditions
Submission fields proposed in proportion to the objectives, with three ready-made sets; proposals, not mandatory forms
Later updates must reflect player choices; prepared events add pressure without removing agency
Output: a conduct sequence and timetable that leaves room for resolution and debrief.
What ChatGPT asked in the test run
Question | Options and help offered | Answer
How should play progress? | One decision · linked rounds (recommended) · condition-triggered · other | “sure”
What update formats would work best? | Short briefing · role-specific · maps or data · combination | “all”
Proposed six-field written submission | Confirm or change | “yes”
Proposed sequence: groups in parallel, then one joint recommendation | Use, adapt, fully simultaneous or sequential | “yes”
Proposed 6½-hour schedule | Use or adjust timings | “yes”
Proposed end condition: after Round 3, no win condition | Confirm or another end | “yes”
[notes] Questions paraphrased from the 2 December transcript. Every answer after the first two accepted a proposal, which is why the screens show proposals to check rather than blank questions.

=== Slide 32 ===
04 · DRAFT SCREENS · HOW PLAY WORKS (STAGE 6) · 2 OF 4
A
Lay out the rounds on a synchronisation matrix
Rounds as columns sized by minutes; decision points, events and teams as rows
The pressures picked in Stage 4 wait in the left panel; the instructor drags each onto the round where it should bite. Shown mid-way: five placed, Limited resources still flagged as unplaced
Resizing a round updates the total against the 3–4 hour session
The Round 2 report links to the unconfirmed division on the scene map
Rounds
Timing
Decisions
Pressures
Output: Facilitator guide
Output: Round updates
Answers a question the test run never asked: when each pressure bites.
[notes] A format military instructors already know from planning, applied to game design. The starting point for B.

=== Slide 33 ===
04 · DRAFT SCREENS · HOW PLAY WORKS (STAGE 6) · 3 OF 4
B
The matrix, with the details underneath
The synchronisation matrix is the stage’s main screen: rounds, teams, decisions and pressures at a glance
Drag a pressure onto a round, or click it then the round; − and + resize rounds against the session
The six smaller details sit underneath, one line each, with a Confirmed or Proposed chip and Accept all
Matrix/List toggle for anyone who finds the grid dense
Rounds
Information formats
Timing
End condition
Consequence details
[notes] From review: the matrix read as clearer than the earlier turn-by-turn drafts because of colour and the whole-session overview. Untested with instructors; novices are the open risk.

=== Slide 34 ===
04 · DRAFT SCREENS · HOW PLAY WORKS (STAGE 6) · 4 OF 4 · TRADE-OFFS
How play works: how the options compare
A
Synchronisation matrix
B
Matrix + compact details
1
Ease of adoption
●●● High
Review found it clearest: colour, whole session at once
●●● High
The matrix, plus six one-line details beneath
2
Quality of training
●●● High
Pressures timed to rounds; unplaced ones flagged
●●● High
Pressures timed to rounds; details still confirmed
3
Productivity
●●○ Medium
Manual placement; effects visible at once
●●● High
One screen; Accept all for the details
4
Fits different proficiencies
●●○ Medium
Strong for planners; a dense grid for novices
●●○ Medium
List toggle for those who find grids dense
Proposed
B: the synchronisation matrix as the stage’s main screen, with the details as a compact strip underneath. Check with novices first.
Team assessment from the drafts, not yet tested. To validate with instructors at the fortnightly sessions.
[notes] Turns v1, v2 and v2 split were dropped after review. They stay on the canvas for reference.

=== Slide 35 ===
05 · FOR DISCUSSION · 1 OF 2
Open questions for the team
Preview model
Should the live preview be the game world (map, teams) or the hand-over document (facilitator guide)?
Recommendations
Shown by default, or only on “Help me decide”, as the document specifies?
Default input modes
Which mode per question to test first with the user at a fortnightly session?
Scope
The document ends the Design tool at the conduct pack. Where do Run and Debrief screens sit?
Symbol conventions
Does APP-6’s dashed outline (planned or suspected) clash with “reported, unconfirmed”?
Parking lot
ORBAT data, special events, actor relationships, synchronisation matrix, scheme of manoeuvre: which to pursue?
[notes] Each question has a draft on the canvas to react to; none is decided.

=== Slide 36 ===
05 · FOR DISCUSSION · 2 OF 2
Proposed next steps
01
Draft the rehearsal
A Stage 8 screen that reuses the map and matrix to step through one decision cycle, as the document asks.
02
Choose directions
Agree a Frame direction (B with D proposed) and a preview model.
03
Test with the user
Try two or three input modes at a fortnightly session, starting with the scene map and roles sort.
04
Restyle in PRIZM 4.0
Once the interaction is agreed, move chosen screens into the design system.
Working canvas: Wargame design tool — stage × inspo map
[notes] Proposals for discussion, not commitments.