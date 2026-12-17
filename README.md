# IOAI Spain qualification prototype

One static website compares **Classic** and **Interactive** assessment formats. Each mode contains 20 tasks: five each in Mathematics, Logic & Patterns, Programming without Syntax, and Python Programming. Each task earns one point. Submission shows the total, section scores, every answer's correctness, and reference reasoning. Answers can be revised after viewing results for prototype review.

## Launch

Open `index.html` directly in a modern browser, or serve this directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. No installation, build, external requests, or runtime dependencies are required. Relative asset URLs work under a GitHub Pages repository subpath. No deployment configuration was changed.

## Behavior and implementation

Use the prominent Classic / Interactive switch at any time. Each mode retains its own answers, undo history, current task, and results state. Local storage preserves progress on this browser where available; blocked storage falls back to memory. Reset clears the current answer. Lamp exploration also resets with that task's Reset button. No data leaves the browser.

The prototype retains the original app's static architecture, sidebar/workspace layout, blue-and-white palette, typography, and shared CSS components. Number classification, coefficient editing, path/sequence construction, and toggle mechanics are adapted into keyboard-operable controls. The original task-specific rendering and immediate success checks were replaced with a shared paired-task renderer and submission-time validation. Some tasks deliberately use the same conventional controls in both modes because an extra manipulation would add no assessment value.

- `tasks.js`: task content, reference answers, worked solutions, deterministic validators.
- `script.js`: shared shell, mode-specific controls, local state and results.
- `docs/TASK_MATRIX.md`: paired formats, skills and provisional difficulty.
- `docs/REFERENCE_SOLUTIONS.md`: reviewer-facing solutions and validator rules.
- `docs/TECHNICAL_HANDOVER.md`: required production assessment data.

Python tasks require interpreting real Python 3; submitted Python is never executed. Numeric answers use finite numerical equality; coordinate/coefficient pairs compare both numeric values; text ignores case and whitespace; multiple selections use set comparison; the operation machine simulates the proposed sequence and accepts every valid solution.

## Verification

```sh
node tests/assessment.test.cjs
node tests/shell.test.cjs
node --check script.js
node --check tasks.js
```

The tests independently derive reference values, check section counts, enumerate operation sequences, graph routes and reachable lamp states, test normalization and invalid inputs, render all 40 task/mode combinations, complete and score both modes, check independent progress and persistence, and escape submitted HTML. Shell tests use a minimal DOM harness, not a browser engine.

Responsive breakpoints, semantic navigation, labeled fields, native keyboard controls, focus styling/restoration and readable text are implemented. Actual browser rendering, keyboard traversal and screen-reader testing remain unverified: the browser tool blocked local-file access. Perform these checks before a participant pilot. Client-side validation is suitable only for this prototype; production requires secure validation as described in the handover. Difficulty is an estimate, not empirically calibrated.

## Content references

Original tasks draw on accessible mathematical reasoning and computational-thinking formats. The supplied reference landing pages were accessible during review:

- [ONIA Brazil](https://www.oniabrasil.com.br/page1.html): national competition and published assessment resources.
- [Bebras Spain 2025](https://sites.google.com/ucm.es/retos-bebras-es/reto-2025): short accessible reasoning tasks and decomposition/pattern skills.
- [UK Bebras](https://www.bebras.uk/): accessible interactive tasks with automatic marking.
- [Canguro 2026](https://canguromat.es/pruebas-2026/): graded mathematical challenge resources.
- [UKMT Intermediate 2026](https://ukmt.org.uk/free-past-papers/intermediate-mathematical-challenge-2026): mathematical challenge resources.

Published problems were not copied. This review used the reference pages, not an exhaustive review of their linked papers.

Work is isolated on `feature/ioai-qualification-prototype`; `main` and the existing Pages deployment are preserved.
