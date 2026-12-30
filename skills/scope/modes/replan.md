# Scope Mode: replan

## Replan (the living rhythm, run after a feature or phase ships)

If a tracked standards capture is open after `/audit`, verify `Capture:` evidence or recover it from the saved context. Compare workspace, runnable scaffold, agreed rules and tooling with actual configuration. Resolve only missing evidence or decisions. Tick the verified capture box yourself, cite the context and mark progress. For `Setup: pending` retain one `/develop tooling` box. For `Setup: unnecessary` omit or mark it skipped with the verified reason. Preserve prior verified setup. Report the next unmet step or ask for explicit closure and return without replanning unrelated rows.

For a redesign resume from `modes/redesign.md`.

Otherwise reconcile in place.

1. Read the whole scope again (single file, or `index.md` + epics; the workspace's in a monorepo) and the code/specs for what just shipped.
   Open with branch and upstream distance when known, counts by status, any code or spec without a row and the resume point for each active feature.
2. Reconcile progress against evidence. Keep `in-progress` until explicit closure for this revision, even when all boxes are checked. Preserve previous closure and flag invalidated checks. Keep open `Assumed` decisions visible.
2a. Surface assumed decisions in the readout and report: for each feature with an `Assumed` spec, list it as "built, awaiting ratification (spec NNNN)" and point to `/architect <feature>`. The flag does not block `done`; it stays surfaced until ratified.
3. Enroll needs surfaced during the build: read shipped features' spec `## Consequences` and `## Follow-up` sections; a follow-up (e.g. "add rate limiting") not yet a scope row becomes a new `planned` row with intent, tier, `Needs spec?`; the scope grows from real build feedback.
4. Reprioritize / reorder: sequence `Order` again, adjust `Phasing` for work not yet built; foundations stay first; work dropped from scope → `dropped`. If the project's risk profile has clearly shifted (e.g. payments or auth were added), recommend the `**Workflow:**` default again via the plan Step 5b panel; otherwise leave it.
5. Resume the first unmet prerequisite of active work before queuing a later slice. Compare open boxes with current code and evidence. Restore missing foundation or tooling steps once when necessary. If setup already exists, verify it before suggesting any rebuild. When all required work is complete and the feature is open, surface the closure decision. Otherwise select the earliest eligible planned row.
6. Report via the completion block (mode: replan): marked done, enrolled from spec follow-up items, reordered/dropped, next step.
