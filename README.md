# IOAI Spain qualification prototype

Two independent assessments implement `docs/CLASSIC_ASSESSMENT_SPEC.md` and `docs/INTERACTIVE_ASSESSMENT_SPEC.md`. Each has twenty tasks in easy/medium/hard order, five per domain. The homepage, separate instructions, Data Collection Requirements and Participant Selection pages are preserved.

## Launch

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. Use HTTP rather than opening files directly: Python needs a worker. Internet access to jsDelivr is needed for the pinned Pyodide 0.29.2 runtime. No build or backend is required. Relative URLs support a repository subpath. Production is served by the existing GitHub Pages configuration from the root of `main`: https://triim.github.io/entry_test/. No build step is required.

Classic uses traditional answers, trace questions and Python writing. Interactive uses editable plots, geometric points, patterns, card sorting, robot and swap programs, balls, experiments, circuits, grids, decision trees, state machines and actual Python execution visualizations. Natural output is available; grading runs only after the assessment-wide Submit. A review page allows navigation before submission.

Both modes autosave independently under localStorage key `ioai-qualification-v3`. Older prototype answers are left untouched because task meanings changed. Answers, code, experiments, undo history, navigation and submitted results persist. Blocked storage falls back to memory. Reset clears a task answer, but never refunds Black Box experiments. Undo restores answers without restoring experiment budgets.

Subject labels are visible for review. Hide them with `assessment.html?mode=interactive&subjects=hidden` or set `window.ASSESSMENT_CONFIG={showSubjects:false}` before script initialization. Difficulty is never displayed.

## Python

A dedicated worker loads pinned Pyodide, executes real Python in fresh namespaces, and returns JSON results. Startup has a 45-second deadline; execution has a 3-second deadline followed by worker termination and recovery. Jobs serialize so a pending Run cannot interfere with final grading. Imports, private attributes and private names are rejected; only a reviewed set of builtins is supplied. No DOM or application state is sent to the worker. Runtime loading failures remain visible and prevent partial final results. Classic code executes only on final submission. Code-writing answers are graded by behavior across multiple inputs.

This is inspectable client-side prototype grading, not a production security boundary. Do not use it to deliver a secure selection assessment.

## Tests

Dependency-free model, shell and CPython suites:

```sh
node tests/assessment.test.cjs
node tests/interactions.test.cjs
node tests/python.test.cjs
node tests/runtime.test.cjs
node tests/shell.test.cjs
node tests/navigation.test.cjs
```

Optional real-browser suite (installed Google Chrome required), with the server running:

```sh
npm install --prefix /tmp/ioai-test-tools playwright
PLAYWRIGHT_PATH=/tmp/ioai-test-tools/node_modules/playwright node tests/browser.test.cjs
```

`ASSESSMENT_URL` can target another local URL/subpath. Browser tests check homepage entry into both assessments, matching major headings, Question 2 add/remove/Undo/Reset and persistence, controls, dragging and keyboard alternatives, real Pyodide, timeout/recovery, final submission and all 40 task pages at 320px and 390px. Set `ASSESSMENT_URL=https://triim.github.io/entry_test/` to verify the production site. Manual screen-reader and real mobile-device testing are still needed before a participant pilot.

See the task matrix, reference solutions, implementation report and technical handover in `docs/`.
