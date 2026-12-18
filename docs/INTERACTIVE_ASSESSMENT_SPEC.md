# IOAI Spain — Interactive Assessment
Internal implementation specification · v1

## Contract
Independent bank of 20 tasks. Four domains M (Mathematics), L (Logic & Patterns), A (Programming without Syntax), P (Python Programming), five each. Two easy, two medium, one hard per domain. Display order: easy 1–8, medium 9–16, hard 17–20. Topic labels visible in internal prototype only; final UI hides them. Never show difficulty. Prompts are participant-facing; fixtures, keys and validators are internal. Use genuine manipulable workspaces, not static multiple choice clones. Save answer state automatically; no per-task Check or Submit. Final Submit grades all answers. Natural simulation output is allowed; correctness, error metrics, target proximity, hidden test results, hints and scores are not. One point per fully correct task for prototype. Unanswered = zero. Preserve independent progress and section scores. No ML knowledge or Python libraries required.

## Easy · 1–8

### 1 · M1 — Fit the relationship
**Prompt:** The dots show measurements that do not fall exactly on a straight line. Move the two ends of the line to find the straight line that best fits the data. Try to keep the vertical gaps between the dots and the line small overall.

**Workspace:** Cartesian plot x=0…10, y=0…14, points (1,4), (2,3), (4,7), (6,7), (8,11), (9,10). Two handles at x=0 and x=10, vertically draggable in increments of 0.25; initial heights 1 and 6. No residual segments, error score, automatic fit, snapping to optimum, or correctness colors. Keyboard and touch alternatives.

**Grading:** For each point compute vertical residual y − (a+bx), where a is left height and b=(right−left)/10. Minimize sum of squared residuals (SSE). Enumerate all permitted handle pairs to find minimum SSE. Accept SSE ≤ minimum + 1.5; this tolerance is a provisional design choice, not displayed. Use equal visual axis units where feasible. Store both heights, distinguish untouched from answered. Reference solution: approximately y=x+2; verify exact discrete optimum and accepted configurations programmatically. Explain best-fit concept after submission without requiring least-squares terminology from participants.

### 2 · L1 — Complete the pattern
**Prompt:** Each row and each column uses the same rule to combine the symbols in the first two tiles into the third tile. Infer the rule and build the missing bottom-right tile. Symbol order does not matter; use each symbol at most once.
**Workspace:** 3×3 tiles, read left to right. Row 1: circle + square | square | circle. Row 2: circle + triangle | circle | triangle. Row 3: square + triangle | circle + square | missing. Keep the existing add/remove symbol palette; disable symbols already in the answer. Label tile coordinates and given shapes for assistive technology. No new controls.
**Key / validator:** exactly one circle and one triangle, either order; no duplicates or other symbols. The third tile contains the symbols appearing in exactly one of the first two tiles. Shared symbols disappear. Both the last row and last column independently yield circle + triangle. The easy-tier reasoning is to infer this cancellation rule from completed lines and transfer it, without formal set notation or specialist knowledge. No intermediate correctness feedback or highlighting of matching features.

### 3 · A1 — Program the robot
**Prompt:** Build a program that moves the robot to the target without hitting walls. Use no more than 12 commands.
**Workspace:** 8 columns × 5 rows, zero-based (column,row); start (0,4), target (7,0); walls (1,1),(2,1),(3,1),(1,2),(3,2),(1,3),(2,3),(3,3). Build/edit sequence of absolute U,D,L,R commands, Run animates from start, reset restores initial workspace. Wall/out-of-bounds movement invalidates that run; no success badge. Reference R×7 then U×4 (11 moves). Grade saved sequence by simulation, length ≤12, no invalid moves, final target. Visible goal makes trial and error possible; do not add target-distance hints.

### 4 · P1 — Move the object
**Prompt:** The object starts at position 2. Complete the expression so it reaches position 8 after three equal steps.
```python
position = 2
for i in range(3):
    position = position + ___
```
**Workspace:** number line 0–10; Run executes actual Python and displays positions after each iteration. Key 2; accept equivalent expression with positions 4,6,8. No target-match message.

### 5 · M2 — Closest objects
**Prompt:** Place the new object equally far from A and B, and exactly one grid unit from C (straight-line distance).
**Workspace:** integer grid x=0…8, y=0…7; A=(2,2), B=(6,2), C=(4,4), D=(7,6) distractor; draggable new object initially (1,1). No distance readouts. **Key:** (4,3) or (4,5). Validate squared distances, accept both.

### 6 · L2 — Sort the unknown
**Prompt:** The objects in the two groups follow a hidden rule. Place each new object into the group where it belongs.
**Workspace:** cards with colored dots. Group A examples have 2,4,6 dots; B examples 1,3,5. Vary colors and spatial arrangements across both groups, with the same color palette represented in each. New cards have 3,2,4,5,6 dots, respectively. Drag/drop or select destination; no snap-back or correctness feedback. **Key:** B,A,A,B,A. Validate complete assignment.

### 7 · A2 — Organize the data
**Prompt:** Put the numbers in ascending order using no more than five swaps. You can only swap neighbouring numbers. Build a sequence of swaps.
**Workspace:** bars labeled [4,1,5,2,3]; sequence editor for adjacent position swaps 1–2,2–3,3–4,4–5; Run shows actual changes. **Reference:** 1–2,3–4,2–3,4–5,3–4. Validate sorted result and ≤5 swaps. No inversion counter or success indicator.

### 8 · P2 — Sort the objects
**Prompt:** Objects with size 5 or more belong in Large; all others in Small. Complete the condition.
```python
def classify(size):
    if ___:
        return "Large"
    else:
        return "Small"
```
**Workspace:** visual cards sized/labeled 2,5,3,8,6; Run groups by actual Python output. **Key:** size >= 5. Grade hidden inputs 0,4,5,6,12; accept equivalent expressions. No expected-group overlay.

## Medium · 9–16

### 9 · M3 — Build the probability
**Prompt:** Fill the box with exactly 12 balls. When one is picked at random, the probability of red must be 1/2, and the probability of blue must be twice the probability of yellow.
**Workspace:** 12 slots, red/blue/yellow palette; add/remove balls. Use labels or patterns as well as color. No calculated probabilities. **Key:** 6 red,4 blue,2 yellow. Validate counts.

### 10 · L3 — Black Box
**Prompt:** This machine follows a hidden mathematical rule. You can perform up to five experiments using two integers between 1 and 5. Predict its output for the three new inputs below: (6,2), (3,7), (8,4).
**Workspace:** input pair, Run experiment, persistent history and remaining experiment count; three prediction fields. Reset/navigation must not restore experiment budget. **Rule:** a×b+1. **Key:** 13,22,33. No experiments outside range; no feedback on predictions. Finite examples do not logically identify an arbitrary function: state that the rule uses only addition and multiplication of the inputs and small integer constants, and use the simplest consistent rule. No claim of mathematical uniqueness over all functions.

### 11 · A3 — Build the logic circuit
**Prompt:** A door opens when emergency button C is pressed, or when both access buttons A and B are pressed. Build a circuit. AND returns YES when both inputs are YES; OR returns YES when at least one input is YES; NOT reverses its input.
**Workspace:** wire three inputs, gates AND/OR/NOT and output; allow up to four gates; prevent cycles and incomplete connections from executing. Toggle inputs and observe actual output only. **Key:** (A AND B) OR C. Grade all eight input combinations, accepting equivalent circuits.

### 12 · P3 — Transform the measurements
**Prompt:** Write a function that creates a new list: values greater than 5 become 5; other values stay unchanged. Example [2,7,4,9,3] → [2,5,4,5,3].
```python
def transform(values):
    result = []
    # Your code here
    return result
```
**Workspace:** editable Python; Run on example and custom input, show original and returned values as bars or labeled cells. **Reference:** loop over values, append 5 if x>5 else x. Grade [], [5], [6,4,5], [-2,0,9], [10,11,12] against expected clipped lists; accept equivalent code. No hidden results until final grading.

### 13 · M4 — Build the shape
**Prompt:** Build a shape using exactly 10 unit squares. It must be connected through square sides, have perimeter exactly 18 units, and fit inside the grid.
**Workspace:** toggle cells on 8×6 grid. No computed perimeter or constraint status. **Reference:** cells (0,0),(1,0),(2,0),(0,1),(1,1),(2,1),(3,0),(4,0),(5,0),(6,0). Six-cell rectangle perimeter 10 plus four extensions adding 2 each =18. Grade count, 4-neighbour connectivity and exposed edges; accept all valid shapes.

### 14 · L4 — Discover the system
**Prompt:** Each button changes the state of several lights. Explore how the buttons work, then find a sequence of no more than four presses that switches all the lights off.
**Workspace:** 3×3 lights; pressing a cell toggles itself and orthogonal neighbours. Fixed initial state generated from all-off by pressing (0,0),(2,0),(1,1),(2,2) (column,row). Separate experiment/reset and saved sequence editor; Run from fixed initial state. No correctness message; visible lights are natural feedback. Grade saved sequence ≤4 and all-off final state. Reference same four presses. Trial-and-error remains possible; do not claim otherwise.

### 15 · A4 — Debug the algorithm
**Prompt:** This program should add all positive numbers in a list, but it does not always work. Run it on different lists, find the problem and fix the program.
**Workspace:** editable blocks: Set total to 0; For each number; If number > 0; Set total to number; Return total. Permit changing initialization (0/1), condition (>0/≥0/<0), update (set total to number/add number to total/subtract number from total). Run custom inputs with trace. **Key:** add number to total, initialize 0, condition >0 or ≥0 (equivalent for sum). Grade behavior on [], [0,-1], [2,-1,4,3], [1,2], [-3,5,0]. Accept equivalent behavior. No expected-output comparison.

### 16 · P4 — Debug the robot
**Prompt:** The robot starts at 0. R moves it one step right, L one step left. Fix the function so it works for any sequence of R and L commands.
```python
def move(commands):
    position = 1
    for command in commands:
        if command == "R":
            position = position + 1
        else:
            position = position - 2
    return position
```
**Workspace:** Run on editable command sequences; visualize signed positions and final output. The starter contains two defects; both must be fixed. **Key:** initialize 0, subtract 1 for L. Grade empty sequence, R, L, RRLRR, LLL, RLRL; expected 0,1,-1,3,-3,0. Accept equivalent functions. No expected-path overlay.

## Hard · 17–20

### 17 · M5 — Balance the system
**Prompt:** Place all four weights on the beam so that it balances. A weight's effect is its mass multiplied by its distance from the centre. Total effect on the left must equal total effect on the right. Use a different position for each weight; do not use the centre.
**Workspace:** masses 2,3,5,7; slots −4,−3,−2,−1,+1,+2,+3,+4. Drag weights to slots; beam remains horizontal regardless of answer. No torque totals. **Reference:** 7 at −2,3 at −1,5 at +3,2 at +1 (17 each). Grade all placed once, distinct allowed slots, signed weighted sum zero. Accept alternatives.

### 18 · L5 — Build the decision tree
**Prompt:** Build a system of YES/NO questions that identifies any of the four object types using no more than two questions.

| Object | Colour | Shape | Size |
|---|---|---|---|
| A | Red | Circle | Small |
| B | Red | Square | Large |
| C | Blue | Circle | Large |
| D | Blue | Square | Small |

**Workspace:** depth-two tree, questions Is it red? Is it a circle? Is it small?; assign object labels to leaves. No live classification feedback. **Reference:** root red; both children circle; leaves A,B,C,D in yes/yes,yes/no,no/yes,no/no order. Grade traversal for all objects. This may be easier than hard; if tuning, preserve tree construction and add distractor features or asymmetric splits, validate solvability and depth. Do not silently change the bank.

### 19 · A5 — Build the automaton
**Prompt:** Build a machine that accepts sequences containing an even number of ones. It starts in state A, reads one symbol at a time, follows the transition for that symbol, and accepts only if it finishes in A. Examples: 00 accepted, 101 accepted, 111 rejected. Choose where each transition leads.
**Workspace:** two states A/B, four configurable transitions (each state × input 0/1). Run arbitrary binary strings and show path and actual final state. No correctness comparison. **Key:** A0→A,A1→B,B0→B,B1→A. Grade transition behavior. Only 16 configurations exist; no Check; still susceptible to systematic enumeration. Difficulty may be tuned by expanding to three states and a clearly explained modulo-three rule, but only with documented revised fixtures and verified validator.

### 20 · P5 — Choose the best candidate
**Prompt:** Each candidate has a quality and cost. Score = 2 × quality − cost. Write a function returning the zero-based index of the highest-scoring candidate. If tied, return the first. Lists have equal length and at least one candidate. Example quality=[7,5,3,8], cost=[3,6,9,2] → 3.
```python
def choose_candidate(quality, cost):
    # Your code here
```
**Workspace:** labeled quality/cost bars; Run highlights the candidate returned by actual code, not the correct candidate. Custom data permitted.
**Reference:**
```python
def choose_candidate(quality, cost):
    best = 0
    for i in range(1, len(quality)):
        if 2*quality[i]-cost[i] > 2*quality[best]-cost[best]:
            best = i
    return best
```
**Grade:** example →3; [1],[9]→0; [2,3],[4,6]→0; [1,2,3],[9,9,9]→2; [5,4],[9,1]→1. Accept equivalent functions.

## Runtime and acceptance
Use actual Python, preferably Pyodide in a dedicated worker with timeout/termination and restricted host access; verify feasibility before implementation. Do not fake execution or use eval on the main thread. Client-side grading is inspectable and not production security. If runtime is blocked, report rather than silently substitute static questions. Reuse original main mechanics where appropriate, not the broken shared-bank renderer. All controls must work with mouse/touch and keyboard alternatives. Persist independent answers, experiment budgets and code; no automatic grading before final Submit. Verify all 20 tasks with correct, incorrect, alternate and untouched states; test navigation, reset, reload, final results and GitHub Pages subpath. No telemetry/backend/selection implementation. Difficulty estimates remain provisional; preserve 8/8/4 and per-domain 2/2/1. Document any tuning and exact revised fixtures.

## Implemented amendment — 2026-12-18

A5 is tuned to three states to retain a meaningful construction challenge: accept sequences containing a multiple of three ones, including zero. This counts ones; it does not interpret the binary numeric value. Start/accept in A. Zero leaves the state unchanged; one cycles A→B→C→A. Examples: 00 accepted, 101 rejected, 111 accepted. Transition order A0,A1,B0,B1,C0,C1 has reference A,B,B,C,C,A; A,C,B,A,C,B is equivalent. Grade by product-machine reachability against the modulo-three counter, for arbitrary sequence lengths. Exhaustive enumeration of 729 tables yields two valid tables. UI displays only natural path/final-state output. Difficulty/domain/order remain unchanged.

M1 exact discrete optimum verified: heights 2.5 and 11.5, SSE 5.72; provisional acceptance SSE ≤7.22 gives 44 configurations. This remains internal. The other task concepts and conditions are retained. L5 retains four objects/depth two for accessibility; its hard label remains provisional. P4 retains both starter defects.
