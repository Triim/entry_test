# Independent assessment task banks

Each bank contains five tasks in each of four sections. Difficulty labels are provisional, not calibrated; both span accessible reasoning through multi-step construction. IDs are local to a bank and do not imply correspondence.

## Classic

| ID | Section | Problem | Format | Estimated difficulty |
|---|---|---|---|---|
| M1 | Mathematics | Last digit | number | Easy |
| M2 | Mathematics | Largest rectangle | number | Easy |
| M3 | Mathematics | Palindromes | number | Intermediate |
| M4 | Mathematics | Two draws | choice | Intermediate |
| M5 | Mathematics | Non-neighbouring choices | number | Challenging |
| L1 | Logic & Patterns | Locked code | number | Easy |
| L2 | Logic & Patterns | Who is telling the truth? | choice | Easy |
| L3 | Logic & Patterns | Instant codes | multi | Intermediate |
| L4 | Logic & Patterns | Disprove a claim | multi | Intermediate |
| L5 | Logic & Patterns | Counter replacement | choice | Challenging |
| C1 | Programming without Syntax | Search guarantee | number | Easy |
| C2 | Programming without Syntax | Stair routes | number | Easy |
| C3 | Programming without Syntax | Shortest route | text | Intermediate |
| C4 | Programming without Syntax | Repair the maximum | choice | Intermediate |
| C5 | Programming without Syntax | Find the heavy token | number | Challenging |
| P1 | Python Programming | Negative division | text | Easy |
| P2 | Python Programming | String slice | text | Easy |
| P3 | Python Programming | Unique pairs | choice | Intermediate |
| P4 | Python Programming | Shared list | text | Intermediate |
| P5 | Python Programming | Trace a function | number | Challenging |

## Interactive

| ID | Section | Problem | Format | Estimated difficulty |
|---|---|---|---|---|
| M1 | Mathematics | Balanced arrangement | sequence | Accessible |
| M2 | Mathematics | Lattice triangle | points | Intermediate |
| M3 | Mathematics | Curve construction | config | Intermediate |
| M4 | Mathematics | Fraction construction | subset | Challenging |
| M5 | Mathematics | Degree tree | edges | Challenging |
| L1 | Logic & Patterns | Constrained order | sequence | Accessible |
| L2 | Logic & Patterns | Switch network | sequence | Intermediate |
| L3 | Logic & Patterns | Unknown machine | sequence | Intermediate |
| L4 | Logic & Patterns | Latin square | config | Challenging |
| L5 | Logic & Patterns | Logic circuit | circuit | Challenging |
| C1 | Programming without Syntax | Robot program | sequence | Accessible |
| C2 | Programming without Syntax | Sorting network | sequence | Intermediate |
| C3 | Programming without Syntax | Black-box pipeline | sequence | Intermediate |
| C4 | Programming without Syntax | List pipeline | sequence | Challenging |
| C5 | Programming without Syntax | Binary state machine | config | Challenging |
| P1 | Python Programming | Paint order | sequence | Accessible |
| P2 | Python Programming | Repair unique | config | Intermediate |
| P3 | Python Programming | Separate the lists | sequence | Intermediate |
| P4 | Python Programming | Comprehension repair | config | Challenging |
| P5 | Python Programming | Frequency debugger | config | Challenging |

## Interaction rationale

Interactive mathematics builds arrangements, geometric objects, curves, fraction decompositions and graphs. Logic tasks expose evolving switch and machine states, allow constraint completion, and compose testable circuits. Algorithm tasks execute constructed routes, sorting networks, pipelines and transition tables across inputs. Python tasks reconstruct loop execution, repair short-circuit conditions and indentation, manipulate aliasing, and construct comprehensions and frequency counters. These use live representations and repeatable experiments rather than cosmetic alternatives to Classic questions.

## Original Entry Test review

Reviewed `main:script.js` (all 20 original renderers). Adapted coefficient plotting (Q3/Q8), circuit wiring (Q4), black-box pipelines (Q5), grid navigation (Q6), list pipelines (Q10), binary remainder machines (Q20), and Python paint ordering (Q1). Adaptation uses accessible native buttons/selects and SVG rather than copying the original immediate pass/fail feedback. No correct-answer counts or success feedback appear during construction.

## Design references

Original scenarios and values, informed by the reasoning styles and public task collections of [UKMT](https://ukmt.org.uk/intermediate-challenges/intermediate-mathematical-challenge), [Bebras](https://www.bebras.uk/) and [CSES introductory problems](https://cses.fi/problemset/). No published question has been copied.
