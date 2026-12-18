# Reference solutions for the independent banks

Solutions are also shown after submission. Construction grading checks requirements, not equality with these witnesses.

## classic

### M1: Last digit

Powers of 7 end in 7, 9, 3, 1. Since 2026 leaves remainder 2 on division by 4, the last digit is 9.

### M2: Largest rectangle

The sides sum to 15. Moving them closer together increases their product; 7 × 8 = 56 is largest.

### M3: Palindromes

Write the number as aba. Then 2a+b is 9 or 18 or 27. For a=1,…,9 the possible b values give 10 numbers (including both 909 and 999).

### M4: Two draws

There are C(5,2)=10 pairs; C(3,2)+C(2,2)=4 have matching colours.

### M5: Non-neighbouring choices

By set size: 5 singletons, 6 pairs, and {1,3,5}; total 12.

### L1: Locked code

Only 231 and 312 avoid all three forbidden positions.

### L2: Who is telling the truth?

If Ada took it: false, true, false. Ben gives two truths; Cy also gives two.

### L3: Instant codes

A and C are prefix-free. In B, 0 begins 01; in D, 10 begins 101.

### L4: Disprove a claim

At n=4 the value is 21=3×7; at n=7 it is 57=3×19. The other offered values give primes.

### L5: Counter replacement

The parity of the number of black counters never changes. It starts odd, so the final counter is black.

### C1: Search guarantee

With k guesses, at most 2^k−1 possibilities can be distinguished (including the successful guesses). Six cover 63, seven cover 127.

### C2: Stair routes

The counts satisfy f(n)=f(n−1)+f(n−2), with f(0)=f(1)=1: 1,1,2,3,5,8,13,21.

### C3: Shortest route

ABCD costs 2+1+2=5; ACD costs 7; ABD costs 8.

### C4: Repair the maximum

Starting at zero fails for all-negative lists. Start with an actual entry; the comparisons then preserve the largest value seen.

### C5: Find the heavy token

Compare groups of 3, then compare 1 against 1 within the identified group of 3. One weighing has only 3 outcomes, so cannot distinguish 9 tokens.

### P1: Negative division

Floor division rounds down: −13 = (−3)×5+2, so the output is −3 and 2.

### P2: String slice

Indices 1,3,5 select b,d,f.

### P3: Unique pairs

For each i, j must run from i+1 through n−1. This avoids self-pairs and reversed duplicates.

### P4: Shared list

b and a refer to the same list; append changes that list.

### P5: Trace a function

For i = 0,1,2,3,4 the contributions are 0,1,1,2,2; total 6.

## interactive

### M1: Balanced arrangement

Top 1,3,5 and bottom 2,4,6 works: the top sums to 9 and each column increases. Other valid arrangements are accepted.

### M2: Lattice triangle

Use (0,1), (1,4), (3,0). The vectors (1,3) and (3,−1) have dot product 0 and determinant −10, so the area is 5.

### M3: Curve construction

The first two equations give b=−2 and a+c=2. The third gives 4a+c=5, hence a=1 and c=1.

### M4: Fraction construction

For example, 1/2 + 1/3 + 1/6 = 1. Also 1/2 + 1/8 + 3/8 = 1; both constructions are accepted.

### M5: Degree tree

Use AB, AC, AD and BE. This is connected, has four edges on five vertices, and has degrees 3,2,1,1,1. Other trees with those degrees work too.

### L1: Constrained order

AECDB works: A precedes E precedes C, DB is consecutive, and C is not last. Any order meeting the constraints is accepted.

### L2: Switch network

Press A then B (or B then A). Lamp 2 is toggled twice, leaving lamps 1 and 3 ON.

### L3: Unknown machine

A adds 1 modulo 4; B doubles modulo 4. AAABA visits 0,1,2,3,2,3. Other successful sequences are accepted.

### L4: Latin square

One completed square is 1234 / 3412 / 2143 / 4321. Every row and column has four distinct digits. Alternative completions are accepted.

### L5: Logic circuit

Use G1=OR(A,B), G2=AND(A,B), G3=NOT(G2), G4=AND(G1,G3); output G4. The four input pairs give 0,1,1,0.

### C1: Robot program

FFF L FFF follows the bottom then right edge and reaches (3,3) in seven commands.

### C2: Sorting network

Compare 1–2, 2–3, then 1–2. The largest reaches wire 3, and the final comparison sorts the remaining pair. The mirrored network also works.

### C3: Black-box pipeline

The rule is (2x+1)². Double, add one, then square. Validation checks all eleven allowed inputs.

### C4: List pipeline

Filter evens, remove duplicates, sort descending, then take the first three. Some reorderings also work; first 3 must come after removing unwanted values and sorting.

### C5: Binary state machine

Appending bit b changes remainder r to (2r+b) mod 3. The rows for r=0,1,2 are (0,1), (2,0), (1,2).

### P1: Paint order

The loops append (0,0), (1,0), (1,1), (2,0), (2,1), (2,2), in row-major order.

### P2: Repair unique

Use if not out or x != out[-1], with append inside the if. Short-circuit or protects out[-1] when out is empty.

### P3: Separate the lists

Copy before appending to b. Appending while aliased changes a too. Another valid solution is a = a.copy() followed by b.append(3).

### P4: Comprehension repair

Use x*x, range(1,n), and x % 2 == 1. The exclusive stop handles both odd and even n.

### P5: Frequency debugger

Use counts[x] = counts.get(x, 0) + 1, and return after the loop. This initializes unseen keys, increments repeats and returns {} for an empty list.

## Validation scope

`assessment.test.cjs` independently derives responses for all 40 tasks and exhausts small construction spaces, including all lattice triangles, arrangements, fraction triples, transition tables and Python repair choices. `python.test.cjs` cross-checks the bounded Python simulators against Python 3, including invalid variants and exceptions. `shell.test.cjs` checks all 40 renders, scoring, independent mode state, persistence and escaping. `navigation.test.cjs` checks instruction routes and repository-relative assets. Browser rendering and assistive-technology testing remain unverified. Difficulty and discrimination require a student pilot.

The browser never executes submitted Python. Editable Python options are a fixed, finite vocabulary, modeled explicitly and validated against multiple inputs. General integer-list pipelines are also checked structurally so sample-fitting pipelines cannot pass.

Revised-bank progress uses local-storage key `ioai-prototype-v2`. The old `ioai-prototype-v1` data is retained without modification; responses cannot be transferred to different questions. Returning to these revised banks restores independent answers, history, experiments, question position and submission state.
