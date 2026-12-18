# Implemented task matrix

Authoritative order: eight easy, eight medium, four hard. Difficulty is internal metadata and never rendered. Each domain has 2/2/1 tasks in each bank. Subject labels default to visible; use `?subjects=hidden` or `window.ASSESSMENT_CONFIG = {showSubjects:false}` to hide them.

| # | Classic | Interactive | Domain | Internal difficulty |
|---:|---|---|---|---|
| 1 | M1 — Growing storage | M1 — Fit the relationship | Mathematics | easy |
| 2 | L1 — Symbol machine | L1 — Complete the pattern | Logic & Patterns | easy |
| 3 | A1 — Keep the largest | A1 — Program the robot | Programming without Syntax | easy |
| 4 | P1 — Processing a measurement | P1 — Move the object | Python Programming | easy |
| 5 | M2 — Choosing a location | M2 — Closest objects | Mathematics | easy |
| 6 | L2 — Two groups | L2 — Sort the unknown | Logic & Patterns | easy |
| 7 | A2 — Image instructions | A2 — Organize the data | Programming without Syntax | easy |
| 8 | P2 — Count the values | P2 — Sort the objects | Python Programming | easy |
| 9 | M3 — Robot codes | M3 — Build the probability | Mathematics | medium |
| 10 | L3 — Hidden operation | L3 — Black Box | Logic & Patterns | medium |
| 11 | A3 — Broken counter | A3 — Build the logic circuit | Programming without Syntax | medium |
| 12 | P3 — Average of selected values | P3 — Transform the measurements | Python Programming | medium |
| 13 | M4 — The sensor | M4 — Build the shape | Mathematics | medium |
| 14 | L4 — One more experiment | L4 — Discover the system | Logic & Patterns | medium |
| 15 | A4 — Find the matching pair | A4 — Debug the algorithm | Programming without Syntax | medium |
| 16 | P4 — Longest streak | P4 — Debug the robot | Python Programming | medium |
| 17 | M5 — Limited resources | M5 — Balance the system | Mathematics | hard |
| 18 | L5 — Unknown devices | L5 — Build the decision tree | Logic & Patterns | hard |
| 19 | A5 — Secret number | A5 — Build the automaton | Programming without Syntax | hard |
| 20 | P5 — Moving measurements | P5 — Choose the best candidate | Python Programming | hard |

## Original mechanics reviewed and adapted

Compared with `main` at `5742ceb`, without merging it:

- Q4 `q4RenderGateList`: ordered gate connections prevent cycles. Adapted for three inputs and four optional gates, with a wire diagram and only participant-selected input output.
- Q8 `drawLine8` and parameter controls: coordinate grid and adjustable line. Replaced exact target matching with two draggable handles and the specified noisy points; removed all pass flags and completion messages.
- Q15 `swapQ15`: adjacent swap operation and bar heights. Adapted to an editable command sequence and animated playback; removed inversion counts and success feedback.
- Q5 black-box probe/pipeline concept: persistent experimental observations; bounded this task to five pair experiments, separate from saved predictions.
- Q20 transition selectors and path tracing: configurable finite-state machine. Adapted to counting ones modulo three; removed visible and hidden match tables and score feedback.

The original monolithic renderers contain correctness checks coupled to UI updates. They were not restored wholesale. The new shell keeps grading out of workspace rendering. Robot, shape, tree and real-Python workspaces are new implementations required by the supplied specifications.
