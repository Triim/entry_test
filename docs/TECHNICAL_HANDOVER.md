# Technical handover

Static assessment prototype developed on feature/ioai-qualification-prototype and published by merging into main. The existing GitHub Pages configuration serves the repository root at https://triim.github.io/entry_test/. Preserve merge history; do not force-push.

- Content: independent classic-tasks.js and interactive-tasks.js, registered by tasks.js.
- Workspaces: interactive-ui.js. All grading logic is separate from controls and simulation output.
- Navigation, review, final grading and versioned independent storage: script.js.
- Python harness, fixture inputs, worker and serialized timeout controller: python-harness.js, python-worker.js, python-runtime.js. Pinned CDN runtime; no packages or fake code execution.
- Final submission stores per-task grades and section results only when the full assessment has completed. Runtime startup failure retains answers and offers retry. Syntax errors and execution timeouts earn zero after submission.
- No backend, authentication, telemetry, Moodle connection, detection, thresholds, selection algorithm, dashboard or additional modes are included.

Client-side answers and validators are visible through developer tools and storage can be edited. Restricted Python is defense in depth for the internal prototype, not a hostile-code or exam-security guarantee. Production needs a separate reviewed architecture; implementing it is outside this scope.

LocalStorage is device/origin specific. Old v1/v2 keys are preserved. No migration maps old answers to redesigned tasks. Experiment limits apply within the saved attempt; clearing browser storage creates a new local attempt.

The runtime depends on CDN availability and download performance. A future offline distribution could vendor the pinned runtime. Manual assistive-technology and real-device interaction checks, localization, and empirical difficulty calibration remain follow-up work.
