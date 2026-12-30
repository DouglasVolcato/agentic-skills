# Regression test guide

## Select the smallest useful test

Follow the existing test conventions. Assert observable outcomes and relevant prohibited effects. Use a normal case and the most consequential failure or boundary. Add other cases only where useful.

| Behavior | Test |
| --- | --- |
| Logic | Call the public operation with representative, empty, invalid and boundary inputs as relevant |
| Service or data | Exercise the handler or service, checking output, persisted state and dependent effects using isolated fixtures |
| Command or job | Capture exit, output and resulting state for valid, invalid and interrupted work |
| Component | Render, interact by accessible name or label, assert content, focus and state |
| Flow | Exercise the real route in an isolated browser when available. Include the primary outcome and recovery. Without one, test the component and leave rendered behavior unverified |

- For private data, sessions, payments or other protected actions, include allowed and denied cases using synthetic roles and accounts. Check for unintended data in output, logs and retained state. Never use real credentials or send real notifications or payments.
- Prefer the smallest public boundary that proves the rule. Control time, randomness and external inputs. Isolate file, data and network effects. Exercise owned logic directly. Avoid expectations that only confirm how a mock was called.
- Locate controls by meaning. Exercise keyboard interaction, linked field errors, disclosure states and focus containment and return for modal dialogs. Use real rendering for layout and contrast. Component output alone cannot prove these.
- Wait for a visible outcome or explicit completion, never an arbitrary delay. Await asynchronous work, reset fixtures and ensure tests can run independently and in any order.

## Conditional regression cases

For a global redesign cover boundaries between migrated and unchanged surfaces. Compare the same role, data, state and viewport across versions. Exercise the task, navigation back, keyboard focus and rollback with the pilot or wave disabled. Check shared styles on unaffected screens. For motion or 3D compare measured cost to budget and keep the task usable with reduced motion or missing graphics. Leave unsupported rendering and performance checks to `/check verify`.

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

For each applicable case, automate the stable assertion at the layer that can prove it. Capture screenshots or traces for visual failures when supported. Record any manual, unsupported or unresolved portion under `NOT_COVERED` with its criterion, reason and expected observation. A test of a simulated boundary proves no live delivery.

## Run only when authorized

1. Inspect the package command, fixtures and destination first. Run only with safe isolation. Record the revision, exact command, exit, counts, skipped cases and failing expectations. Limit output to redacted evidence.
2. If the test itself is wrong, correct its setup or assertion against the contract. Rerun affected cases only after a meaningful change. Stop on repeated failure without new evidence. Never weaken a valid expectation to obtain green results.
3. If the product violates the contract, retain the failing regression and cite its location as `BUGS_FOUND`. If the expectation itself is unresolved, stop the affected case for the decision.
4. Verify the final agreed scope before claiming a complete pass. A focused retry only proves the cases rerun. Report partial coverage, unsupported capabilities and unresolved failures separately.
