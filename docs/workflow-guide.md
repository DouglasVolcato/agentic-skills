# Workflow guide

Start with the skill that answers your current question. If you are unsure where to begin, give [`/workflow`](../skills/workflow/SKILL.md) your goal and any constraints. It reads the available context and suggests one next command. You decide whether to run it.

## Tracking a repair

A repair shop wants fewer calls from customers asking when their repairs will be ready. The team starts by comparing two ways to keep customers informed. It chooses a status page and discovers that customers also need a way to approve an estimate.

Each row is a separate request. Review the result, resolve any open question and stop if a prerequisite is missing. If you only want ideas, the first row is enough.

| Step | Request | What to look for |
| --- | --- | --- |
| 1 | `/scope brainstorm repair updates` | Compare sending a notification whenever the status changes with letting customers check progress themselves. Choose one approach. |
| 2 | `/scope plan a repair status page` | Define who can see each repair. Staff can record an update. Customers can tell what has happened and whether they need to act. |
| 3 | `/design repair status page` | Compare mobile and desktop flows. Can customers distinguish a pending estimate, an approved estimate and a revised price? Pick a direction, then review the full proposal before approving that revision. |
| 4 | `/architect estimate approval` | Link each design criterion (`UX-N`) to an acceptance criterion (`AC-N`). Check access, price and expiry at confirmation. If the price changes, show the difference and ask again. |
| 5 | `/develop estimate approval` | Implement approval and recovery. If the response is lost, check whether the shop already received the approval before retrying. |
| 6 | `/check verify estimate approval` | Run the flow with fictional data. Confirm that a late response preserves newer input and a confirmed submission records exactly one approval. |
| 7 | `/test estimate approval` | Cover the failure cases. Compare the same estimate in the detail view, history and summary using the same date range and access scope. Allow for each view's refresh interval. |
| 8 | `/check review estimate approval` | Tie each finding to a specific change and identify what the review could not establish. |
| 9 | `/document pr` | Draft a pull request description that separates observed behavior, risks and outstanding checks. |
| 10 | `/sync` | Update only the affected project context. If the team retired a screen, preserve its history and flag the decision that needs another look. |

## Choosing a starting point

- **New product.** Plan the product with `/scope <product>`. Settle the foundation with `/architect`, bringing in `/design` earlier if the experience affects technical choices. After confirmation, use `/develop scaffold` to create the project and `/audit` to capture the patterns in use. Run `/scope` without arguments to reconcile the plan. Use `/develop tooling` only for setup that remains open.
- **Existing product.** Start with the plan and conventions you have. Use `/audit <area>` to fill a specific gap. With an existing plan, `/scope` reconciles progress and `/scope <feature>` adds a missing feature. An agreed copy change can go straight to `/develop`.
- **Bug.** Use `/debug <symptom>` to reproduce the issue and isolate its cause. For diagnosis alone, stop there. For a requested fix, repeat the original observation after the change. Add `/test` if regression coverage is missing. Ask the decision owner if the intended behavior is unclear.
- **Review.** Use `/check review area repair status` for a static review of existing requirements and controls, even with no code changes. Use `/check review repair status` for a diff. To observe a running product, choose `/check verify repair status`. The `both` mode verifies first and offers a separate diff review after a feature passes.
- **Tutorial.** Compare doing the task unaided, with a hint and with guided practice. Isolate practice data so no real writes, messages, queued jobs or telemetry occur. Use a static walkthrough if isolation is uncertain.
- **Motion and 3D.** Identify what the effect helps people understand. Repeat the same task with reduced motion, without graphics acceleration and with accessible controls. Keep the selected item recognizable and the action available in every version.

The feature's workflow tier overrides the project default. Each tier builds on the previous one.

| Tier | Checks added |
| --- | --- |
| `Prototype` | The implementation self-check in `/develop` |
| `Alpha` | Runtime verification with `/check verify` |
| `Beta` | Regression coverage with `/test` |
| `GA` | A change review with `/check review`, preferably by an independent reviewer, and delivery notes with `/document` |

Record gaps, including checks the engineer explicitly skips. A global redesign requires a verified pilot and human approval to expand at every tier.

## Global ERP redesign

A team wants to refresh every page of its enterprise resource planning system. On the dashboard, depth should help people identify the selected data series. On the orders page, the selected value should remain legible without motion. When editing an order, people should be able to finish without losing a draft.

Use `erp` as the project identifier in this example. The team makes two separate decisions. First it approves a design brief. After trying the pilot, it decides whether to extend that build to more screens.

| Request | What to review |
| --- | --- |
| `/audit global redesign erp` | Reuse a current inventory if available. Otherwise map routes, roles, states, shared components and evidence gaps in the conversation. |
| `/scope global redesign erp` | Keep one plan. Pilot `P1` covers the dashboard, navigation and an order search. Wave `W1` covers other lists and `W2` covers forms. Give each screen a stable ID, a status and a reference to its baseline. |
| `/design erp` | Compare static depth with optional motion. Check hierarchy, touch, keyboard access, contrast, reduced motion and the fallback when graphics fail. Approve a specific revision of the brief. |
| `/architect erp` | Connect each visual criterion to a task. Confirm loading and interaction budgets, pilot isolation and rollback. A revised proposal needs fresh confirmation. |
| `/develop pilot erp` | Inspect the shared components in the pilot. Confirm that screens outside the pilot keep their previous behavior. |
| `/check verify erp P1` | Compare the same task, fictional account, starting state, theme and viewport widths before and after the change. Read the data, filter orders, open a detail view and return. Measure performance with and without effects. Test rollback. |
| `/design erp pilot` | After the pilot passes, show the brief and specification revisions, build ID and evidence. Ask the decision maker whether to expand. Keep the results and block the waves if they decline or leave the decision open. |
| `/develop wave erp W1` then `/check verify erp W1` | Migrate only the approved, eligible wave. If shared navigation breaks keyboard focus, fix it and repeat the comparison. Hold `W2` until prerequisites pass, then repeat the two commands with `W2`. |
| `/check verify erp` | After all waves, check every planned screen in the integrated build. Complete applicable tests, review and documentation. Reconcile the plan with `/sync`. Only an explicit decision closes the feature. |

**If the pilot passes but the owner declines.** Suppose the owner dislikes the dashboard motion. The next agent finds the reason in the brief and the comparison in the verification report. It corrects the pilot, revisits any affected decisions and measures the new build. If only the implementation changed, keep both document revisions and assign a fresh build ID. Wait for approval of the newly verified pilot before starting `W1`.

## Where decisions live

Keep the workspace's existing layout. The paths below assume `docs/` as the base for workflow records. Use `.workflow/` when `docs/` publishes a documentation site. A local `.workflow/runs/` directory alone has no effect on that choice.

| Record | Who maintains it |
| --- | --- |
| `scope/` | `/scope` owns the plan. Other skills update only the progress they can demonstrate. |
| Root or area `AGENTS.md` | `/audit` captures project context. `/sync` updates affected guidance. References for specific clients are optional. |
| `design/<slug>.md` | `/design` records proposed and approved revisions. Changing the content reopens approval. |
| `design.md` and the product theme | `/develop` keeps shared visual conventions and theme values in sync with the implementation. |
| `specs/` | `/architect` tracks confirmation of a decision (`Ratification`) separately from delivery progress (`Status`). An authorized assumption in `/develop` stays `Assumed` until ratified. |
| `verify.md` and `reviews/` | `/check` identifies the revision and records what it observed or reviewed. |
| Tests and test preferences | `/test` reuses the project's setup and documents any alternative checks. |
| Pull request descriptions, changelogs, release notes and incident reports | `/document` writes for the people who will use each record. |

## Resuming work

Read the task, revision, acceptance criteria and current evidence. If something changed, return to the earliest affected decision or check. Keep independent results. Before repeating an interrupted action, inspect what already took effect.

## Optional local factory log

A host that coordinates agents can use the [factory event contract](../skills/workflow/factory.md). Only the host writes the local log. It keeps questions and answers private and uses an identifier to link a decision to its exact revision. Design approval grants no permission to publish.

A `review_next` result suggests a candidate step. Check the evidence and permissions before starting it. The log and its helper are optional. To rehearse a handoff, use the [test scenarios](test-scenarios.md).
