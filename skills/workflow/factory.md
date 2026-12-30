# Optional factory handoff

Only a host explicitly configured for a run uses this contract. The selector never writes or calls the logger. The host supplies a stable run ID per target, event ID per transition, target slug and revision (brief version, spec version, or code revision). Use a distinct revision for each proposal. Run the following from the target workspace using Node 18 or newer and the installed workflow folder.

1. The host chooses and authorizes one step. Before a repeatable change it may record `started`. Resolve an interrupted change from the files and evidence before retrying it.
2. On handoff record one JSON event with `node <workflow>/scripts/run-log.mjs record <run>` on stdin. Use the skill name without a slash. Include a relative artifact path if available. Keep secrets, personal data, prompts and file bodies out of events. Keep `.workflow/runs/` local and ignored by Git. Its existence alone never changes the artifact base.
3. Use `needs_input` for an unresolved human decision, including a proposed design. Put the actual question in the handoff, with a durable reference when possible. To change the proposal, log a new pending revision. Only the host, after an explicit human decision for that revision, can record `approved` with the same step, revision and artifact. Recheck the decision in the actual document. The log authenticates nobody and cannot grant authority. A rejected proposal remains paused until revised or abandoned.
4. Other outcomes are `passed`, `failed`, `blocked`, `not_run` and `skipped`. Report only the work actually done. A recommendation in `next` is optional and allowed only after approval, a completed step or an explicit skip. Never infer passed checks from a skip.
5. On restart use `node <workflow>/scripts/run-log.mjs resume <run>`. Interpret `ask`, `stop` and `reconcile` as pauses. For `review_next`, compare the saved revision, current evidence and remaining authorization before dispatch. If stale, reopen the affected decision. Limit automatic retries to one with new evidence, never repeat a possible side effect. For a busy or damaged log, inspect the active writer and history first. No automatic lock deletion.

Example input for a decision, then its separate authorized response:

```jsonl
{"id":"e1","target":"first-goal","step":"design","revision":"v1","status":"needs_input","artifact":"docs/design/first-goal.md"}
{"id":"e2","target":"first-goal","step":"design","revision":"v1","status":"approved","artifact":"docs/design/first-goal.md","next":"architect"}
```

Replaying an identical ID returns the latest state without appending. A conflicting ID fails. Keep one writer per run. If the host cannot persist a handoff, return it inline and say that it was not saved.
