# /check verify <target>

Verify observed behavior. Never change application code, tests, migrations or context files. Limit writes to scratch evidence and the progress updates below.

## 1. Define the contract

1. Match the requested feature, scope row, affected workspace and current source. Use the supplied comparison or project base and include pending changes. With a named flow, verification needs no diff. Ask only if the target or expected behavior remains unclear.
2. Find its `docs/specs/NNNN-<feature>/index.md` or single file equivalent under the active artifact base. Take every `AC-N` in `## Requirements` and every required surface, including routes, screens, tables and migrations. Use the adjacent `verify.md` steps where current. Fill gaps from the spec, even for surfaces absent from the diff.
3. Without a spec, derive a short list of observable outcomes from the request, scope and affected behavior. Respect the feature's `Approach` override, else the project default. A planned placeholder can satisfy a shell, but cannot prove a real integration. Disclose assumptions.
4. For a refactor compare the original revision with the current one using identical inputs, controlled time and separate disposable workspaces or builds. Compare outputs exactly except for documented variations. Never stash, reset or switch the user's work. If either baseline or isolation is missing, mark the comparison blocked.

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

- Use the documented command or existing authorized test instance for each affected app. Include the actual consumers of shared code. If unclear, inspect the workspace's launch tasks or ask for the missing instruction. Never use production data or trigger real external actions. Pass these limits to any helper.
- Exercise the product through the relevant interface. Inspect logs and console errors. Record evidence at observation time, keyed by revision, behavior, criterion and surface. Keep only redacted excerpts and synthetic screenshots in the scratch area. Stop only processes you started.
- Without a needed capability, verify the independent parts and give a concrete manual check for the rest. A boot check or HTML response cannot prove rendering. Reading source, prior results, a passing suite or identical broken captures cannot establish a pass.

| Surface | Evidence |
| --- | --- |
| UI | Route, input, viewport, screenshot path, visible outcome, focus and applicable `UX-N` |
| Service or library | Request or call, status, relevant result fields |
| Command or job | Invocation, exit or final state and observed output |
| Data | Read of actual test schema or records before and after, including applied changes |
| External effects or tutorial | Isolated trace of attempts and resulting state, including after restart |

## 4. Decide and stop

Classify each behavior, criterion and surface as met with cited evidence, missing implementation, implemented but incorrect or not applied, or blocked with the missing input. A failed assertion, unexpected error, regression or attempted real tutorial effect means FAIL. A missing surface also means FAIL. With no confirmed failure, any unresolved required decision, missing isolation or absent evidence means BLOCKED. PASS requires exercising every required item in this run. If nothing ran, say so.

On FAIL or BLOCKED, tick nothing. On PASS, reread the matching files and confirm the revision is unchanged. If writes are allowed, tick only the tested feature's `Verify it` and passed `verify.md` steps. Do not invent a scope row. Report the updates or why none were made.

On PASS use the feature's tier before the project `**Workflow:**` default. For `both` offer the separate review. Otherwise, if verification is the final step, usually Alpha, offer `done`. If more steps remain, recommend the next open step, usually `/test <feature>` for Beta or GA. The engineer can choose earlier closure. Only on explicit instruction mark the matching scope table and heading `done` and change that spec's `In Progress` to `Accepted`. Leave `Assumed` intact and flag ratification by `/architect`. Never mark an omitted check passed.

Lead with PASS, FAIL or BLOCKED, what ran, evidence pointers and any failed or unverified items. Recommend one next action. Use `/debug` for wrong behavior, `/develop` for missing implementation, or identify the specific decision, environment or capability needed. A resumed check must rerun the affected behaviors before claiming fresh evidence.
