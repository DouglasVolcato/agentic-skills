# /check verify <target> [unit]

Never change application code, tests, migrations or context files. Write only evidence and the progress updates allowed below.

## 1. Define the contract

1. Match the feature, scope row, workspace and current source including pending changes. Use the supplied comparison or project base. Named flows need no diff. Clarify ambiguous expectations.
2. For a global redesign read `modes/redesign.md` now. Distinguish final verification from a named pilot or wave, e.g. `/check verify <slug> P1` or `/check verify <slug> W1`. A unit limits the checks below and overrides feature closure.
3. Find `specs/NNNN-<feature>/index.md` or its single file equivalent under the active base. Cover every applicable `AC-N` in `## Requirements` and required surface, including unchanged routes, screens, tables and migrations. Supplement current `verify.md` steps from the spec.
4. Without a spec for an ordinary feature, derive observable outcomes from the request, scope and affected behavior. Prefer the feature's `Approach` over the project default. A planned placeholder proves only a shell. Disclose assumptions.
5. For refactors compare isolated builds with identical inputs and controlled time. Require exact outputs except documented variations. Never stash, reset or switch the user's work. Block comparisons without a baseline or isolation.

## 2. Select cases before launch

<!-- WEB-CHECKS:START -->
Apply only scenarios relevant to the change and its risk. Use isolated fixtures and controlled service boundaries. Include affected consumers even when their own code did not change.

- **Delayed effects.** Distinguish processing, confirmed success, rejection and unknown outcome. Commit a test write but lose its response, edit again, then return and deliver a late reply. Check authoritative state before retry, one effect and preservation of newer input. Losing a status update cannot prove a job failed.
- **Stale decisions.** Change a price, limit, day, related record or permission in another session between display and confirmation or job completion. Recheck at the point of effect. Changed terms require a new decision. Lost access blocks the action. Cancellation leaves related data intact.
- **Shared values.** Trace one example before and after a change through relevant views, chart and text, totals, reload and export. Match period, filters, units, rounding, permissions and refresh delay. Intentional differences need an explanation. Distinguish zero from unknown.

For web UI, match `docs/design/<slug>.md` or `.workflow/design/<slug>.md`, including a workspace subfolder if used. Cite the approved path and `**Revision:**` and map its `UX-N` checks to `AC-N` where applicable. Only `**Status:** Approved` sets expectations. Flag a required revision that is missing, `Proposed`, stale or inconsistent. Other flows need no brief.

- **Task.** Check the useful action for each affected role and state, including first use, no results, invalid input, denied access and completion. Verify contact intent at a simulated destination without sending anything. A click alone proves no conversion.
- **Return.** Filter, open and go back. Restore valid filters, position and focus. Repeat with a missing item or changed permissions. On account switch, check access again and discard prior private context, including cached data and late replies. If offline behavior matters, disconnect and reconnect.
- **Language.** Switch languages on the same content. Check dynamic messages, accessible labels, dates, plurals and layout after partial updates.
- **Rendering.** Capture narrow and wide views with state and dimensions. Check clipping, zoom, contrast, touch, keyboard order, visible focus and recovery. Short controls need clear accessible names. Visual copies must not repeat focus stops. Keep selection visible without color alone, including forced colors where supported.
- **Equivalent controls.** Compare gestures and an accessible control for the same operation, result and selection. For motion or 3D test interruption, reduced motion, failed assets, missing graphics and the agreed performance budget. Keep content and the main task available without effects.
- **Wizard.** Verify progress, first error focus, Back and edit without data loss, review and a single confirmed submission even on repeat input.
- **Tutorial.** Isolate before launch. Use fictional data in memory. Block and record attempted real effects, including autosave, storage, queues and analytics. Without isolation stop the case. Exercise Enter, Back, skip, Escape, completion, reload, missing targets and restart. Verify focus recovery, cleared demo state, unchanged real data and zero attempts, even those blocked. Never create then delete real records.
<!-- WEB-CHECKS:END -->

## 3. Exercise and record

- Use the documented command or authorized test instance for each app and affected consumer. Check launch tasks or ask if unclear. Never use production data or trigger real external actions. Give helpers the same limits.
- Exercise the relevant interface. Check logs and console errors. Record observations by revision, behavior, criterion and surface. Keep only redacted excerpts and synthetic captures. Stop only processes you started.
- Verify independent parts and give manual steps for missing capabilities. Startup, HTML, source, prior results, a green suite or identical broken captures cannot prove rendered behavior.

| Surface | Evidence |
| --- | --- |
| UI | Route, input, viewport, screenshot path, visible outcome, focus and applicable `UX-N` |
| Service or library | Request or call, status, relevant result fields |
| Command or job | Invocation, exit or final state and observed output |
| Data | Read of actual test schema or records before and after, including applied changes |
| External effects or tutorial | Isolated trace of attempts and resulting state, including after restart |

## 4. Decide and stop

Classify each criterion and surface. Missing or incorrect behavior, an unapplied change, missing surface, failed assertion, unexpected error, regression or attempted real tutorial effect means FAIL. Otherwise unresolved requirements, missing isolation or absent evidence mean BLOCKED. PASS requires observed success for every required item in this run.

Lead with PASS, FAIL or BLOCKED, what ran (or nothing), evidence and gaps. For redesign units follow `modes/redesign.md` and stop here. On FAIL or BLOCKED tick nothing, suggest `/debug` for incorrect behavior, `/develop` for missing work or the missing prerequisite and stop.

On feature PASS reread matching files and confirm the revision. If permitted, tick only its `Verify it` and passed `verify.md` steps. Never invent a scope row. Report updates or why none were made.

For `both` offer review. Otherwise prefer the feature tier over the project `**Workflow:**`. Offer `done` if verification is final (usually Alpha), else the next open step (usually `/test` for Beta or GA). Only on explicit instruction, even for early closure, mark the scope table and heading `done` and change the spec's `In Progress` to `Accepted`. Preserve `Assumed` for ratification by `/architect`. Never count omitted checks. On resume rerun affected behaviors.
