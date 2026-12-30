# Workflow test scenarios

Use a disposable local project and fictional data. Simulate human decisions only in that copy. Repeat at least one handoff in a fresh session without conversation history. For every case, check the suggested command, the files that changed, the files that stayed untouched and where the agent stopped.

Run `npm test` locally from the package root to check distribution, instruction consistency and the event contract. Walk through the scenarios below to see how an agent applies those instructions.

Repeat a request in another language. Check that the agent understands the request and uses English for questions, choices, documents and handoffs. Existing identifiers, quoted evidence and translated product labels should stay intact.

## Planning and implementation

| Request or starting point | Expected behavior |
| --- | --- |
| “I want to improve search but have no specific solution in mind.” | `/scope brainstorm` compares hypotheses and asks the user to choose. No plan is written. |
| “Build a review system.” | `/scope` separates the foundation decision from setup. Once the engineer confirms the specification with `/architect`, `/develop scaffold` demonstrates startup. `/audit` captures patterns. A follow-up `/scope` suggests tooling only if setup is incomplete. |
| “Add a status filter.” The project has a plan. | Reuse the matching row or add exactly one. Cover returning from a detail page, clearing the filter and an empty result. |
| The same filter request in an undocumented project | Use `/audit` if context is missing, then return to the same feature. Keep the work limited to the filter. |
| The plan is in a different language or directory | Confirm the target, links and owners. Preserve the local format and leave other products untouched. |
| An `Alpha` feature follows an established convention | Implement and verify the behavior even if the plan lacks a checkbox or the feature needs no new specification. |
| A technical refactor preserves the user experience | Verify equivalent behavior for each consumer before removing the old path. |

## Diagnosis and review

| Request | Expected behavior |
| --- | --- |
| “Only diagnose the duplicate submission.” | `/debug` reproduces the failure in isolation and leaves product files unchanged. |
| “Fix the duplicate submission.” | Demonstrate the failure before the fix and the correct result afterward. Where relevant, cover a lost response, a repeated identifier, a changed value and separate users. |
| “Check the controls in this area.” There are no pending changes. | `/check review area <target>` defines the boundary, records evidence and gaps, and leaves the application untouched. |

## Design and tutorials

| Request | Expected behavior |
| --- | --- |
| “Give me ideas for the header.” | `/design` compares options in the conversation and stops. |
| “Apply the agreed spacing.” | `/develop` checks readability, affected navigation paths and spacing at different viewport widths. |
| “Simplify registration.” | `/design` examines the steps, back navigation, validation, focus and single submission. Resolve open decisions before implementation. |
| “Build a tutorial.” | Practice uses fictional data with no real side effects, including when someone exits, skips or reloads. |

## Redesign and rollout

Follow the [global ERP redesign](workflow-guide.md#global-erp-redesign) to set up the pilot and waves.

| Request or condition | Expected behavior |
| --- | --- |
| “Add 3D to every page.” | Start with an isolated pilot. Test loading failure, reduced motion and completion of the same task without the effect. Inspect controls outside the pilot. |
| The pilot passes verification but the owner declines expansion | Block `W1`, record the reason, correct the pilot and repeat the comparison. If only the implementation changed, retain the design and specification revisions and identify the new build. Require a new human decision. |
| The design or specification changes after approval | Reopen the earliest affected decision. Prevent reuse of the old approval, including when the scope changes. Preserve independent results. |
| Work on `W1` stops midway or a shared screen fails | Inspect existing effects before retrying. Hold dependent work until fresh evidence confirms recovery. Test rollback and check earlier screens. |
| All individual waves pass | Verify the integrated build. Until the engineer explicitly closes the feature, `/sync` keeps it in progress. |

## Resuming from the local log

1. Start an empty run and replay the [factory log example](../skills/workflow/factory.md#example-after-inventory-and-planning) one event at a time.
2. After each event, query the run from a separate process. Confirm that reading the state never runs product commands.
3. Expect a decision on the design direction and another after pilot verification. The host should see a suggestion for `W1` only after the second approval.
4. Repeat with a rejection, a mismatched revision and an interrupted run. Check that refusal stops expansion, stale approval cannot carry over and uncertain effects are reconciled before a retry.
