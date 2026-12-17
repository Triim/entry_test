# Reference solutions and validation

The same reference reasoning applies in both modes. Each task is worth one point with no partial credit. Blank responses receive zero. Validators are defined in `tasks.js` and tested independently in `tests/assessment.test.cjs`.

## M1 — Recipe scaling

Reference answer: **750**.

Scale by 10/4: 300 × 2.5 = 750.

Validation: Finite numeric equality, accepting equivalent decimal notation.

## M2 — Number filters

Reference answer: **12, 18, 51**.

Digit sums are 3, 9 and 6; 7, 23 and 49 fail.

Validation: Exact set equality; order is ignored and duplicates or extra choices are rejected.

## M3 — A straight line

Reference answer: **2,3**.

Subtract the equations: 2a = 4, so a = 2 and b = 3.

Validation: Exactly two comma-separated finite numbers, numerically matching the reference pair. Decimal representations are accepted.

## M4 — Two draws

Reference answer: **2/5**.

There are C(5,2)=10 pairs; C(3,2)+C(2,2)=4 have matching colours.

Validation: Case-insensitive, whitespace-normalized matching. 

## M5 — Non-neighbouring choices

Reference answer: **12**.

By set size: 5 singletons, 6 pairs, and {1,3,5}; total 12.

Validation: Finite numeric equality, accepting equivalent decimal notation.

## L1 — A specified rule

Reference answer: **23**.

2 → 5 → 11 → 23.

Validation: Finite numeric equality, accepting equivalent decimal notation.

## L2 — Who is telling the truth?

Reference answer: **Ada**.

If Ada took it: false, true, false. Ben gives two truths; Cy also gives two.

Validation: Case-insensitive, whitespace-normalized matching. 

## L3 — Schedule constraints

Reference answer: **ACDB**.

The DB block cannot precede AC (C would be last) or split A and C; ACDB works.

Validation: Case-insensitive, whitespace-normalized matching. ACDB is the only order satisfying all constraints.

## L4 — One counterexample

Reference answer: **9, 15, 21**.

9 = 3×3, 15 = 3×5, 21 = 3×7.

Validation: Exact set equality; order is ignored and duplicates or extra choices are rejected.

## L5 — Toggle invariant

Reference answer: **no**.

Each move preserves the parity of the number of ON lamps; 0 is even and 5 is odd.

Validation: Case-insensitive, whitespace-normalized matching. 

## C1 — Follow the robot

Reference answer: **3,3**.

The positions are (2,0), (2,3), then (3,3).

Validation: Exactly two comma-separated finite numbers, numerically matching the reference pair. Decimal representations are accepted.

## C2 — Conditional machine

Reference answer: **2**.

3 → 4 → 2 → 1 → 2.

Validation: Finite numeric equality, accepting equivalent decimal notation.

## C3 — Shortest route

Reference answer: **ABCD**.

ABCD costs 2+1+2=5; ACD costs 7; ABD costs 8.

Validation: Case-insensitive, whitespace-normalized matching. The unique minimum-cost simple route is ABCD, cost 5.

## C4 — Build a machine

Reference answer: **ADAD**.

ADAD and DDAD both give 1 → 2 → 4 → 5 → 10. The validator simulates every submitted sequence.

Validation: Exactly four A/D operations; simulate from 1 and accept if final value is 10. Both ADAD and DDAD are valid.

## C5 — Find the heavy token

Reference answer: **2**.

Compare groups of 3, then compare 1 against 1 within the identified group of 3. One weighing has only 3 outcomes, so cannot distinguish 9 tokens.

Validation: Finite numeric equality, accepting equivalent decimal notation.

## P1 — Division in Python

Reference answer: **3**.

// is floor division: 17 // 5 = 3.

Validation: Finite numeric equality, accepting equivalent decimal notation.

## P2 — String slice

Reference answer: **bdf**.

Indices 1,3,5 select b,d,f.

Validation: Case-insensitive, whitespace-normalized matching. 

## P3 — Complete the loop

Reference answer: **range(1, 5)**.

1+2+3+4 = 10.

Validation: Case-insensitive, whitespace-normalized matching. 

## P4 — Shared list

Reference answer: **[1,2,3]**.

b and a refer to the same list; append changes that list.

Validation: Case-insensitive, whitespace-normalized matching. 

## P5 — Trace a function

Reference answer: **6**.

For i = 0,1,2,3,4 the contributions are 0,1,1,2,2; total 6.

Validation: Finite numeric equality, accepting equivalent decimal notation.
