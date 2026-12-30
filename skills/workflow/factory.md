# Optional factory handoff

Only a configured host persists events. `/workflow` advises in read only mode. The host authorizes one step at a time, keeps the private conversation separately and checks the source of approval. A log is neither proof of identity nor permission to act.

## Contract

Use one run per target. Supply short opaque identifiers (letters, digits, underscores or hyphens, starting with a letter or digit, up to 80 characters). Record one JSON object per transition. Never include secrets, personal data, command strings, questions or file bodies.

- Required `id` (unique event), `target` (stable slug), `revision` (distinct for each proposal), `step` (skill without slash) and `status`. Keep `artifact` and the optional `evidence` list as relative workspace paths. `depends_on` lists earlier `passed` or `approved` event IDs in this run.
- Set `mode` for `scope` (`explore`, `plan`, `add`, `replan`), `check` (`verify`, `review`, `review area`, `both`) and `document` (`pr`, `changelog`, `release-note`, `postmortem`). These labels describe intent. Use the skill's actual invocation when dispatching.
- Use `needs_input` with `question_id` resolving to the exact private question, even without an artifact. Only the host records `approved` after explicit consent for the same target, step, mode, revision, question, artifact and dependencies. Rejection pauses the run. Submit a revised proposal with a fresh revision or abandon it.
- Only `passed`, `approved` or an explicit `skipped` may suggest `next` with its applicable `next_mode`. A skip supplies no verification. After `failed`, `blocked` or `not_run` stop and report what is missing. Mark `started` before a change that could be interrupted.

```jsonl
{"id":"e1","target":"first-goal","step":"design","revision":"v1","status":"needs_input","question_id":"q1","artifact":"docs/design/first-goal.md"}
{"id":"e2","target":"first-goal","step":"design","revision":"v1","status":"approved","question_id":"q1","artifact":"docs/design/first-goal.md","next":"architect"}
```

## Resume

- `ask` pauses for the referenced decision or missing mode. For old logs without a question ID, recover and confirm the exact question with the person. Without an artifact or a reference, submit a fresh pending revision with an ID. Never guess from a skill name.
- `reconcile` means inspect the interrupted step's actual effects, then record its outcome. Never replay a possible effect. `stop` ends dispatch. Allow at most one authorized retry of a safe operation with new evidence.
- `review_next` is a suggestion. Before dispatch, check the current target, revision, evidence, dependencies and authority. If any changed, reopen the earliest affected step and recheck dependent results. Reuse unrelated evidence.

## Optional local adapter

Any host can implement the contract. From the target workspace with Node 18+, send one event on stdin to `node <workflow>/scripts/run-log.mjs record <run>`. Query with `node <workflow>/scripts/run-log.mjs resume <run>`. Keep `.workflow/runs/<run>.jsonl` local, excluded from version control and artifact base detection. Each record adds `run`, `seq` and `at`. This adapter validates references and formatting. The host checks file contents, current authorization and retry limits.

Use one writer. Repeating an identical ID returns the latest state without appending. Conflicts fail. Inspect busy locks or damaged history before retrying. Never delete a lock automatically. If storage fails, hand off inline and disclose the unsaved state.
