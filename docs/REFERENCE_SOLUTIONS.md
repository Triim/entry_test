# Reference solutions and validator audit

These are internal review materials. Participants receive explanations only after final submission. One point per complete task. Python correctness comes from execution on multiple inputs; it is not checked by the synchronous bank validator.

## Classic

1. **M1 — Growing storage:** Storage = 2n + 4, so 154 MB.
2. **L1 — Symbol machine:** Move the first symbol to the end: QRSTUP.
3. **A1 — Keep the largest:** The stored value changes to 3, 8, then 11: three changes.
4. **P1 — Processing a measurement:** x becomes 3; x + y is 7.
5. **M2 — Choosing a location:** The farthest distances are 9, 6, 7, 7. Choose B.
6. **L2 — Two groups:** The sums are odd: (7,2), (8,3), (1,6).
7. **A2 — Image instructions:** CBA → BA → BABA.
8. **P2 — Count the values:** 8, 12 and 7 exceed 5: 3.
9. **M3 — Robot codes:** There are three nonadjacent pairs of zero positions and three fillings (12,21,22): 9.
10. **L3 — Hidden operation:** Multiply the inputs, then add the first.
11. **A3 — Broken counter:** Increment counter; [12,15,2] should return 2 but returns 1.
12. **P3 — Average of selected values:** Increase count by one each time; divide total by count.
13. **M4 — The sensor:** 15 of the 25 alarmed packages are damaged: 60%.
14. **L4 — One more experiment:** 14 and 15 produce signatures YN, NY, YY, NN for A,B,C,D.
15. **A4 — Find the matching pair:** Sorting then comparing neighbours and comparing every later pair both work for all lists.
16. **P4 — Longest streak:** Keep the largest current value seen. The original returns 1 on [1,1,0,1].
17. **M5 — Limited resources:** Two A and two B use 10 of each resource and earn 22 points.
18. **L5 — Unknown devices:** A adds 1; B multiplies by 3; C subtracts 1; D doubles. 5 → 4 → 5 → 10.
19. **A5 — Secret number:** Six yes/no answers distinguish at most 64 values; seven suffice for 100.
20. **P5 — Moving measurements:** Compare each value with its predecessor, starting at index 1.

Code-writing references and all run fixtures: `tests/fixtures.cjs` and `python-harness.js`. P3 accepts equivalent count-update and average expressions. P5 accepts equivalent functions. Classic read/trace questions remain traditional.

## Interactive

1. **M1:** heights (2.5, 11.5), line y = 2.5 + 0.9x. SSE = 5.72. Enumerating all 57² legal handle pairs gives one exact minimum and 44 pairs with SSE ≤ 7.22. (2,12) is also accepted. No error metric appears in the workspace.
2. **L1:** one circle and one triangle, either order. The third tile retains symbols appearing in exactly one of the first two tiles. In the last row, cancel the shared square; the last column independently gives the same result.
3. **A1:** R×7, U×4; U×4, R×7 also works. Every move must remain inside the board and avoid walls. At most 12 commands.
4. **P1:** expression `2`, or equivalent; actual positions must be 4,6,8.
5. **M2:** (4,3) or (4,5): equal squared distances to A/B and squared distance one to C.
6. **L2:** B,A,A,B,A; even counts form A.
7. **A2:** swaps at zero-based indices 0,2,1,3,2. Five inversions require five adjacent swaps.
8. **P2:** `size >= 5`, or equivalent, tested at 0,4,5,6,12.
9. **M3:** 6 red,4 blue,2 yellow. Exact complete box; any ordering.
10. **L3:** a×b+1; predictions 13,22,33. Five experiments persist through reset/reload/navigation.
11. **A3:** OR(AND(A,B),C). Evaluate all eight Boolean inputs. Equivalent circuits accepted; forward/self wires rejected.
12. **P3:** return a new list with every x replaced by min(x,5). Includes empty, negative and threshold inputs; original input must be unchanged.
13. **M4:** [0,1,2,8,9,10,3,4,5,6] on row-major 8×6 grid. Ten squares, connected by sides, eighteen exposed edges. Reflection is also accepted.
14. **L4:** zero-based presses [0,2,4,8], in any order. Independent experimental lights and saved sequence; at most four saved presses.
15. **A4:** [0, >0, add]. >=0 is equivalent and accepted. Run custom lists and observe accumulated totals.
16. **P4:** initialize 0 and subtract 1 on L; actual Python trace and return. Empty, R, L, RRLRR, LLL, RLRL fixtures.
17. **M5:** masses [2,3,5,7] at [1,-1,3,-2]. Exhaustive distinct placements yield 38 accepted arrangements. Beam does not tilt or show totals.
18. **L5:** [red,circle,circle,A,B,C,D]. All four objects must reach their label. There are twelve valid complete trees among 3³×4⁴ configurations.
19. **A5 (tuned):** transitions [A,B,B,C,C,A] for A0,A1,B0,B1,C0,C1. Zero preserves state; one cycles three states. Swapping B and C is valid. Product-machine reachability verifies language equivalence for arbitrary input lengths. Exhaust all 729 tables: exactly two valid.
20. **P5:** maintain the first maximal score index, using strict improvement. Includes singleton, ties, negative scores and nontrivial maxima.

## Validation evidence

Pure-model tests independently derive the Classic keys and enumerate fit handles, weight placements, trees and automata. Each non-Python Interactive validator checks correct, incorrect, alternate, incomplete and untouched states. Shell tests render all forty pages, prohibit grading during navigation, execute both complete reference submissions using CPython, and exercise reset/undo and independent reload. Browser results are recorded in `IMPLEMENTATION_REPORT.md` only after execution.

Difficulty remains an estimate; tree construction is retained with the approved four objects and depth two. No empirical participant calibration is claimed.
