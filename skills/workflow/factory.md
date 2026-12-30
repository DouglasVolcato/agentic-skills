# Optional factory handoff

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

Only a configured host records events, verifies human identity and authorizes one step at a time. `/workflow` advises in read only mode. Keep questions, answers, exact invocation arguments and permissions private, keyed by run and event. Never log secrets, personal data, commands or file bodies.

Write prompts and summaries in English. Keep event identifiers, paths and evidence references unchanged.

## Contract

- One run per `target`. Use short opaque identifiers (letters, digits, underscores or hyphens, first character alphanumeric, up to 80 characters). Each event needs unique `id`, `target`, `step` without slash, `revision` and `status`. Use relative paths for `artifact` and the `evidence` list. Link current `passed` or `approved` event IDs in `depends_on`.
- Supply `mode` and matching `next_mode` when applicable. Scope uses `explore`, `plan`, `add`, `replan` or `redesign`. Design uses `local`, `flow`, `global` or `pilot`. Develop uses `feature`, `scaffold`, `tooling`, `pilot` or `wave`. Check uses `verify`, `review`, `review area` or `both`. Document uses `pr`, `changelog`, `release-note` or `postmortem`.
- Use `needs_input` with `question_id` and `input_kind`. Only the host records `answered` for a `question` or `approved` or `rejected` for an `approval`. Match the pending target, step, mode, unit, revision, question, artifact, evidence and dependencies. A factual answer carries no consent.
- Record `started` before interruptible changes. Only `passed`, `approved` or explicit `skipped` may suggest `next`. A skip proves nothing. Stop on `failed`, `blocked`, `not_run` or refusal. Rework a rejected pilot and verify a fresh build before asking again.

## Example after inventory and planning

Use `unit` and `next_unit` for pilot and waves. Bind each decision to the current brief. Match the pilot build `revision` through verification and expansion. The following events illustrate confirmed decisions. In practice wait for each person and reconcile actual effects.

```jsonl
{"id":"q","target":"erp","step":"design","mode":"global","revision":"v1","status":"needs_input","input_kind":"approval","question_id":"look","artifact":"docs/design/erp.md"}
{"id":"d","target":"erp","step":"design","mode":"global","revision":"v1","status":"approved","input_kind":"approval","question_id":"look","artifact":"docs/design/erp.md","next":"architect"}
{"id":"s","target":"erp","step":"architect","revision":"v2","status":"passed","artifact":"docs/specs/0001-erp.md","depends_on":["d"],"next":"develop","next_mode":"pilot","next_unit":"P1"}
{"id":"p","target":"erp","step":"develop","mode":"pilot","unit":"P1","revision":"b3","status":"passed","depends_on":["d","s"],"next":"check","next_mode":"verify","next_unit":"P1"}
{"id":"v","target":"erp","step":"check","mode":"verify","unit":"P1","revision":"b3","status":"passed","depends_on":["p"],"evidence":["docs/reviews/erp-pilot-P1.md"],"next":"design","next_mode":"pilot","next_unit":"P1"}
{"id":"ask","target":"erp","step":"design","mode":"pilot","unit":"P1","revision":"b3","status":"needs_input","input_kind":"approval","question_id":"expand","artifact":"docs/design/erp.md","depends_on":["v"],"evidence":["docs/reviews/erp-pilot-P1.md"]}
{"id":"yes","target":"erp","step":"design","mode":"pilot","unit":"P1","revision":"b3","status":"approved","input_kind":"approval","question_id":"expand","artifact":"docs/design/erp.md","depends_on":["v"],"evidence":["docs/reviews/erp-pilot-P1.md"],"next":"develop","next_mode":"wave","next_unit":"W1"}
```

Every wave links directly to the pilot approval ID plus required predecessor checks. The host checks the actual plan, files, ratification, evidence and access before dispatch. Reopen the earliest affected step on changes and recheck dependent results. Retain unrelated evidence.

## Resume

`ask` resolves the pending decision or missing mode. For older logs recover the exact question with the person or submit a fresh pending revision. `review_answer` resumes the same task with the private answer. `review_next` names a candidate only. `reconcile` requires inspecting actual effects and recording the outcome before any retry. `stop` ends dispatch. Never replay an uncertain effect.

## Optional adapter

Any host can implement this contract. From the target workspace with Node 18+ send one event on stdin to `node <workflow>/scripts/run-log.mjs record <run>`. Query with `node <workflow>/scripts/run-log.mjs resume <run>`. Keep `.workflow/runs/<run>.jsonl` local, outside version control and artifact base detection. Each record adds `run`, `seq` and `at`.

Use one writer. Repeating an identical ID returns the latest state without appending. Conflicts fail. Inspect busy locks or damaged history. Never delete a lock automatically. If storage fails, hand off inline and disclose the unsaved state.
