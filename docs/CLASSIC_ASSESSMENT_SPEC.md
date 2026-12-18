# IOAI Spain — Classic Assessment
Internal implementation specification · v1

## Contract
20 independent tasks; four domains (Mathematics M, Logic & Patterns L, Programming without Syntax A, Python Programming P), five each. Each domain has two easy, two medium, one hard task. Display order below is authoritative: easy 1–8, medium 9–16, hard 17–20. Difficulty is an internal estimate, not a calibrated measurement. Show topic labels in the internal prototype only; final participant UI hides them. Never show difficulty. No ML knowledge, libraries or Python implementation trivia required. All text below headed Prompt is participant-facing; keys and implementation notes are internal. No hints, per-task Check or correctness feedback before final submission. Save answers automatically; allow navigation and revision. One point per fully correct task for prototype; unanswered = zero. Preserve section metadata and existing results flow. No selection thresholds or telemetry implementation.

## Easy · 1–8

### 1 · M1 — Growing storage
**Prompt:** A computer records how much storage a collection of images uses. The storage increases by the same amount for every new image. How much storage will 75 images use (in MB)?

| Images | MB |
|---:|---:|
|10|24|
|20|44|
|30|64|
|40|84|

**Input / key:** integer, 154. Storage = 2n + 4. Tests linear reasoning.

### 2 · L1 — Symbol machine
**Prompt:** A machine changes sequences of symbols: ABC → BCA; XYZW → YZWX; 12345 → 23451. What is the output for PQRSTU?

**Input / key:** text, QRSTUP (trim whitespace). Move first symbol to end. Tests pattern transfer.

### 3 · A1 — Keep the largest
**Prompt:** A machine processes numbers from left to right. It starts with a stored value of 0. If the next number is greater than the stored value, replace the stored value with that number; otherwise do nothing. Input: 3, 8, 2, 11, 6, 9. How many times does the stored value change?

**Input / key:** integer, 3 (3, 8, 11). Tests state tracing.

### 4 · P1 — Processing a measurement
**Prompt:** What does this program print?
```python
x = 7
y = 4
if x > y:
    x = x - y
print(x + y)
```
**Input / key:** integer, 7. Tests conditions and assignment.

### 5 · M2 — Choosing a location
**Prompt:** Four locations are being considered for a delivery station. The table shows distances to three customers. Choose the location where the distance to the farthest customer is as small as possible.

| Location | Customer 1 | Customer 2 | Customer 3 |
|---|---:|---:|---:|
| A | 2 | 4 | 9 |
| B | 5 | 5 | 6 |
| C | 3 | 7 | 4 |
| D | 7 | 2 | 5 |

**Input / key:** single choice A–D, B. Maxima 9,6,7,7; B alone. Tests minimax.

### 6 · L2 — Two groups
**Prompt:** Objects are divided into two groups according to the same rule. Group A: (2,5), (4,1), (3,4), (6,3). Group B: (3,3), (2,2), (4,6), (5,1). Select all new objects that belong to Group A: (7,2), (3,5), (8,3), (4,4), (1,6).

**Input / key:** multi-select exact set (7,2), (8,3), (1,6). Odd sum. Tests classification.

### 7 · A2 — Image instructions
**Prompt:** REVERSE reverses a row; REMOVE FIRST removes its first symbol; DUPLICATE appends a copy of the entire row. Starting with ABC, which sequence produces BABA?
- REVERSE → REMOVE FIRST → DUPLICATE
- REMOVE FIRST → REVERSE → DUPLICATE
- DUPLICATE → REVERSE → REMOVE FIRST
- REVERSE → DUPLICATE → REMOVE FIRST

**Key:** first option (CBA → BA → BABA). Single choice.

### 8 · P2 — Count the values
**Prompt:** What does this program print?
```python
values = [3, 8, 5, 12, 7]
count = 0
for x in values:
    if x > 5:
        count = count + 1
print(count)
```
**Input / key:** integer, 3.

## Medium · 9–16

### 9 · M3 — Robot codes
**Prompt:** A robot uses codes of four digits (0, 1 or 2). A code may start with zero. A valid code contains exactly two zeros, at least one 2, and no adjacent zeros. How many valid codes exist?

**Key:** integer 9; three nonadjacent zero-position pairs, three choices for remaining digits (12,21,22).

### 10 · L3 — Hidden operation
**Prompt:** A machine takes two positive integers. Observations: (2,3) → 8; (3,2) → 9; (4,1) → 8; (2,5) → 12; (5,3) → 20. Which rule matches every observation?
- Multiply the two numbers and add the first.
- Multiply the two numbers and add the second.
- Add the numbers and multiply the result by the first.
- Double the sum of the numbers.

**Key:** first option. Tests hypothesis elimination.

### 11 · A3 — Broken counter
**Prompt:** A machine should count numbers greater than 10. It starts with counter = 0. For each number greater than 10 it sets counter = 1. After processing the entire list it returns counter. Which change fixes the algorithm?
- Start counter at 1.
- Increase counter by 1 instead of setting it to 1.
- Return counter after every number.
- Count numbers greater than or equal to 10 instead.

**Key:** second option. To strengthen medium difficulty, also require a counterexample: choose a list for which the original fails from [4,10], [11,3], [12,15,2], [10,9,11]. Key third list. Both choices required for one point.

### 12 · P3 — Average of selected values
**Prompt:** Complete the two missing expressions so that the program prints the average of all positive numbers. The list always contains at least one positive number.
```python
values = [-2, 4, 0, 8, -3, 6]
total = 0
count = 0
for x in values:
    if x > 0:
        total = total + x
        count = ___
print(___)
```
**Key:** count + 1; total / count. Evaluate expressions in fixed harness on multiple lists; accept equivalent expressions producing correct results, not just literal strings. No intermediate grading.

### 13 · M4 — The sensor
**Prompt:** A sensor checks 100 packages: 20 damaged and 80 undamaged. It raises an alarm for 15 damaged and 10 undamaged packages. You randomly select one package that raised an alarm. What is the probability it is actually damaged?

**Options:** 15%, 25%, 60%, 75%. **Key:** 60%, 15/25.

### 14 · L4 — One more experiment
**Prompt:** A machine returns YES or NO. Its rule is exactly one of: A divisible by 2; B divisible by 3; C greater than 10; D divisible by 6. It returns YES for 12 and NO for 5. Which pair of additional inputs always identifies its rule?

**Options:** (14,15), (4,8), (6,9), (12,18). **Key:** (14,15) gives distinct signatures YN, NY, YY, NN.

### 15 · A4 — Find the matching pair
**Prompt:** Determine whether a list contains two equal numbers. Which algorithms always work, regardless of order? Select all that apply.
- Compare each number only with its immediate neighbour.
- Sort the list, then compare neighbouring numbers.
- Compare every number with all numbers after it.
- Compare the first number with every other number.

**Key:** second and third. Lists may be empty or contain one element; no pair means NO. Tests correctness and alternative algorithms.

### 16 · P4 — Longest streak
**Prompt:** This function should return the length of the longest consecutive run of ones. Which replacement for `best = current` fixes it?
```python
def longest_streak(values):
    current = 0
    best = 0
    for x in values:
        if x == 1:
            current = current + 1
        else:
            current = 0
        best = current
    return best
```
**Options:** `best = best + current`; `if current > best: best = current`; `if current < best: best = current`; `best = best + 1`.
**Key:** second. Also ask for the original function's output on [1,1,0,1] (1); both required. Tests running maximum and tracing.

## Hard · 17–20

### 17 · M5 — Limited resources
**Prompt:** You have 10 units of time and 10 units of memory. Each job consumes the resources shown and earns points. You may repeat any job. What is the maximum total points?

| Job | Time | Memory | Points |
|---|---:|---:|---:|
| A | 2 | 3 | 5 |
| B | 3 | 2 | 6 |
| C | 4 | 4 | 9 |

**Key:** 22, two A and two B. Enumerate feasible nonnegative integer triples to verify optimum.

### 18 · L5 — Unknown devices
**Prompt:** Four devices A, B, C, D each perform a different operation: add 1, multiply by 2, subtract 1, multiply by 3. Start with 2, use A then B → 9. Start with 3, use B then C → 8. Start with 4, use D then A → 9. Starting with 5, use C then A then D. What is the result?

**Key:** 10. A +1, B ×3, C −1, D ×2. Verify all 24 assignments.

### 19 · A5 — Secret number
**Prompt:** A machine contains a secret integer from 1 to 100 inclusive. You may ask questions of the form “Is the secret number greater than X?” It always answers truthfully. What is the smallest number of questions that guarantees identification, even in the worst case?

**Key:** 7. Six binary answers distinguish at most 64 cases; seven suffice by repeatedly halving the range.

### 20 · P5 — Moving measurements
**Prompt:** Write a function returning how many times a value is greater than the value immediately before it. Example: count_increases([3,5,2,4,4,7]) returns 3.
```python
def count_increases(values):
    # Your code here
```
**Reference:**
```python
def count_increases(values):
    count = 0
    for i in range(1, len(values)):
        if values[i] > values[i-1]:
            count += 1
    return count
```
**Grading:** execute submitted function against [], [4], [2,2], [1,2,3], [3,2,1], [3,5,2,4,4,7], [-3,-2,-4,0] → 0,0,0,2,0,3,2. Accept equivalent code. No Run/Check required in Classic; execute at final submission in isolated runtime.

## Implementation acceptance
Exactly 20 stable IDs in this order; independent Classic bank. Verify all keys, alternate valid answers, unanswered states and saved progress. Code execution must be isolated and time-limited; client-side tests are not secure production grading. No new backend, analytics or selection logic. Difficulty tuning may improve reasoning demands but must retain domain quotas and be documented; no arbitrary bank redesign.

## Implementation review — 2026-12-18

No substantive task-condition changes. Broken counter requires both the correction and counterexample already specified. Find the matching pair remains a select-all correctness question, including empty/singleton lists. Average of selected values keeps both open Python expressions and behavioral grading on multiple positive/nonpositive mixtures. These preserve the intended medium reasoning demands without requiring new language features. Python code-writing grading runs only at final submission.
