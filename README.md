# IOAI Spain qualification prototype

One static website compares **Classic** and **Interactive** assessment formats. Each mode contains 20 tasks: five each in Mathematics, Logic & Patterns, Programming without Syntax, and Python Programming. Each task earns one point. Submission shows the total, every answer's correctness, and worked solutions. Section metadata remains internal. Answers can be revised after viewing results for prototype review.

## Launch

Open `index.html` directly in a modern browser, or serve this directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. No installation, build, external requests, or runtime dependencies are required. Relative asset URLs work under a GitHub Pages repository subpath. No deployment configuration was changed.

## Behavior and implementation

The homepage links to separate Classic and Interactive instruction pages, Data Collection Requirements, and Participant Selection. Start test resumes the selected mode. The in-test mode switch preserves independent state.

The banks are independent: `classic-tasks.js` owns traditional questions, while `interactive-tasks.js` owns constructions, bounded simulations and validators. `tasks.js` only registers the two banks. `interactive-ui.js` provides keyboard-operable construction and experimentation controls; `script.js` provides navigation, persistence and results. The neutral visual design is shared across all pages.

Each mode saves answers, undo history, experiments, current question and submission state in local storage (`ioai-prototype-v2`). Earlier `ioai-prototype-v1` data is retained untouched, because its answers belong to different questions. Blocked storage falls back to memory. No telemetry or data transmission is implemented.

Python tasks require Python syntax and semantics. The browser simulates a finite set of editable statements and expressions; it never executes participant-supplied code. Construction validators accept alternatives that meet the requirements. Runs show state and output rather than final correctness.

- `docs/TASK_MATRIX.md`: independent task overviews, provisional difficulty, original mechanics and design references.
- `docs/REFERENCE_SOLUTIONS.md`: worked solutions and validation scope.
- `docs/TECHNICAL_HANDOVER.md`: production assessment considerations.

## Verification

```sh
node tests/assessment.test.cjs
node tests/shell.test.cjs
node tests/navigation.test.cjs
node tests/interactions.test.cjs
node tests/python.test.cjs
node --check script.js
node --check tasks.js
```

The tests independently solve all 40 tasks, enumerate small construction spaces, check alternative solutions and invalid inputs, cross-check Python simulations against Python 3, exercise bound controls, render all 40 tasks, score both modes, and check navigation, persistence and escaping. Shell tests use a minimal DOM harness, not a browser engine.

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
