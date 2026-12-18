# Implementation report — 2026-12-18

Implemented the two independent 20-task designs on `feature/ioai-qualification-prototype`. Both follow the authoritative interleaved order, four domain quotas and 8/8/4 difficulty distribution. Full matrix and worked references are in `TASK_MATRIX.md` and `REFERENCE_SOLUTIONS.md`.

## Delivered

Classic retains tables, number/text answers, single/multiple choices, combined correction-and-counterexample questions, open Python expressions and a Python function. Interactive provides all twenty workspaces: noisy-line fitting with draggable handles, pattern construction, robot programming and animation, real-Python object movement, geometric placement, dot-card classification, swap programming and playback, real-Python classification, ball construction, bounded black-box experiments, circuit wiring and execution, Python list transformation, connected shape construction, lights experiments/programming, algorithm block debugging, Python robot debugging, weight placement, decision-tree construction, three-state automata and Python candidate selection.

Adapted original `main` mechanics: ordered circuit wires (Q4), coordinate graph controls (Q8), adjacent swaps and bars (Q15), black-box experimentation (Q5) and transition/path controls (Q20). Original renderers mixed simulation with grading, so their correctness colors, hidden-test match grids, hints and completion checks were removed. See the matrix for exact reuse/adaptation boundaries. No blind merge or unrelated legacy restoration.

Answers save automatically and independently. Navigation, editing, Reset, Undo, code and experimental history persist. Black Box Reset and reload do not refund the five-experiment budget. The assessment-wide review page leads to a single final Submit. Only that action grades answers. Subject labels are configurable; difficulty never appears. Home, instructions and policy/selection pages remain in place.

## Difficulty decisions

- Classic Broken counter includes both the fix and the specified counterexample; both are required. Find the matching pair remains select-all over universally correct algorithms, including empty/singleton inputs. Average uses two open expressions and multiple behavior fixtures. No substantive Classic condition change.
- Interactive decision tree retains the approved four objects and depth two. Constructing both branch questions and four leaf labels has twelve valid solutions; difficulty remains provisional, with no empirical calibration claimed.
- Interactive automaton is expanded from two to three states, counting ones modulo three. It accepts zero/three/six/etc. ones. This preserves construction while requiring three distinct remembered counts. Both equivalent state labelings are accepted using full language equivalence, not source/table matching. Exact prompt, examples, transition fixtures and validator amendment are in the specification.
- Debug the robot retains both defects (initialization and left step), tested on empty, positive, negative and cancelling paths.

## Python runtime

Actual Pyodide 0.29.2 runs in a dedicated worker, following the [Pyodide worker architecture](https://pyodide.org/en/0.29.2/usage/webworker.html). A fresh namespace is created per execution. Only input/code is sent, with no DOM or application state. Imports/private names/private attributes are disabled; available builtins cover the tasks. Network APIs are disabled after runtime loading. Jobs serialize. Runtime loading has a 45-second deadline; execution has a 3-second deadline with termination/restart. Classic executes only on final Submit. Interactive visualizations use actual return values and, for robot debugging, actual execution traces. Seven code-writing tasks grade against multiple inputs; equivalent implementations are accepted. Runtime loading failure prevents partial results and permits retry with saved answers.

## Checks performed

- All six dependency-free test scripts pass: assessment, interactions, Python, runtime, shell and navigation.
- Independent Classic derivations include enumeration of robot codes, resource optimization and all device assignments; Python read/trace fixtures are interpreter-checked.
- Interactive validators cover correct/incorrect/alternate/incomplete/untouched states. Exhausted 3,249 handle pairs: minimum SSE 5.72, 44 accepted fits. Enumerated 38 valid balances, twelve valid trees and two equivalent automata among all 729 transition tables. Shape connectivity, exposed edges and reflected solutions are tested.
- CPython executes all seven writing references, seven equivalent implementations, incorrect implementations and boundary fixtures. Import/private-access rejection and actual robot traces are checked.
- Shell tests render all forty tasks, verify no grading during navigation, score both full reference submissions 20/20 using CPython, and cover escaping, configurable subjects, Reset/Undo and independent saved-state reload.
- Headless Google Chrome tests exercise all twenty Interactive workspaces through bound controls, graph dragging and keyboard alternatives; all twenty Classic responses through controls; actual Pyodide reference grading; wrong Python behavior; robot execution traces; infinite-loop timeout and runtime recovery; experiment budgets through Reset/reload; two full 20/20 final submissions; independent progress and all forty layouts at 390-pixel viewport width. No browser page errors occurred.
- Additional Chrome smoke check confirms relative assets, worker loading and real Python results under a temporary repository subpath.
- JavaScript syntax checks and `git diff --check` pass. Existing test files were run first, then updated because their old task IDs, reference banks and simulated-Python assumptions no longer apply.

## Limits and launch

Client-side validation and editable local storage are suitable for internal review only. The runtime needs CDN access; there is no offline bundle or hard per-worker memory quota. Physical-device touch, manual screen-reader testing and participant difficulty calibration remain unverified. No backend, telemetry, selection thresholds or production security claim is included.

Run `python3 -m http.server 8000 --bind 127.0.0.1`, then visit `http://127.0.0.1:8000`. See README for automated commands. The delivered commit SHA is supplied in the delivery response and can be retrieved with `git rev-parse HEAD`. No merge to main or production Pages deployment change is included.
