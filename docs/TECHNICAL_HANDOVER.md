# Production assessment data requirements

- Participant identifier and unique attempt identifier, linking every response to its participant and attempt.
- Stable task identifier, task version, and assessment mode (Classic or Interactive).
- Submitted answer in its original representation, normalized answer where applicable, submission status, awarded points, maximum points, total score, and section scores.
- Time spent on each task, including revisits; distinguish active task time from elapsed attempt time.
- Answer changes in sequence, including previous and new values; explicit skipped/unanswered status at submission.
- Relevant interactive events: coefficient edits, number selection/removal, sequence or path steps, undo/reset, lamp selection and pair toggles. Associate each with its task, attempt, and relative event time.
- Secure production-side answer validation using versioned reference answers and deterministic rules. Revalidate submitted responses and calculate authoritative scores independently of client-provided scores. Client-side answers and validators in this prototype are inspectable and editable and cannot be trusted for qualification decisions.
