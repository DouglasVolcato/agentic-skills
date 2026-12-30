# Global redesign verification

Match the slug, unit ID, groups, surfaces, exclusions, approved brief, confirmed spec revision and actual build to the workspace plan. Ask if ambiguous. Block missing, pending or conflicting prerequisites. For a named unit check all assigned criteria and affected consumers, including earlier waves and screens meant to stay unchanged.

For waves and final verification require `**Pilot:** Approved` in `design/<slug>.md`. Match `**Pilot basis:**` to the brief and spec revisions, pilot build identifier and passing evidence path. Verify required predecessor results. Each wave has its own build. Material changes to the pilot or its dependencies reopen the decision. Preserve unrelated evidence.

For a requested feature check without a unit, first reconcile every planned ID with current passing evidence. Then exercise the integrated build under ordinary feature rules, including the comparisons below. Never infer a feature pass from unit results.

## Compare and record

- Compare isolated before and after builds with the same route, role, fixture, state, language, theme, viewport and device conditions. Capture phone and desktop views. Distinguish intended visual changes from regressions in task outcome, accessibility, focus and return navigation.
- Exercise fallback and rollback in isolation. Confirm the original flow still works and shared styles do not leak. For motion or 3D measure cost against the agreed budget on the same device, including load and interaction. Check the task without graphics and with reduced motion. Missing required comparisons or measurements block a pass.
- Append a distinct entry to the spec's `verify.md` or use the workspace's `reviews/<slug>-pilot-<id>.md`, `reviews/<slug>-wave-<id>.md` or `reviews/<slug>-integrated-<build>.md`. Use safe IDs and a fresh suffix on collision. Preserve earlier results and planned checks.
- Record unit, surface IDs, revisions, build identifiers, conditions, `UX-N` and `AC-N`, expected and observed differences, paired capture paths, measurements, limits and verdict. Reread inputs and confirm the saved evidence. If stale or unwritable, report inline and block advancement. On resume, rejection or correction rerun affected comparisons and dependencies. Never apply a prior pass to a changed basis.

## Stop at the verified boundary

FAIL or BLOCKED → tick nothing. Report the defect or missing prerequisite. Suggest the correction and repeat verification before proceeding.

On unit PASS, if permitted, link saved evidence in the matching scope entry and mark only its proven surfaces `verified`. Preserve other units and leave acceptance to the person.

Pilot PASS → show the comparison and ask the person whether to expand through `/design <slug> pilot`. Only `/design` records that decision. A technical PASS never authorizes expansion.

Wave PASS → report only that unit and the next planned step. After the last wave suggest `/check verify <slug>`. Unit checks never tick feature boxes, mark `done` or accept a spec.

For factory units use `mode: verify`, the plan ID as `unit`, build identifier as `revision`, relative report path in `evidence` and the build event ID in `depends_on`. A `both` event cannot substitute for `verify`. Pilot PASS returns `passed` with `next: design`, `next_mode: pilot` and `next_unit: P1` for that pilot. Leave the decision to that step. Never issue approval. To suggest another wave include the pilot approval ID in `depends_on`, `next: develop`, `next_mode: wave` and the planned `next_unit`.
