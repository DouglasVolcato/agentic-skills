# Diff review guide

## Inspect the affected paths

- **Correctness.** Follow each changed action from intent to durable outcome and presentation. Check boundary values, return shapes, concurrency, late replies, recovery after uncertain writes and stale confirmations. Check dependent records on cancellation or deletion.
- **Controls.** Compare the change to the project's expectations for input handling, authorization at the point of effect, privacy across sessions, safe output, bounded requests and logging. Check shared enforcement and contrary evidence. Keep the review static.
- **Resilience and cost.** Look for missing error handling, leaks, unbounded retries, unsafe repeats, repeated queries and resource growth. Require bounded work appropriate to volume. A small fixed list can be complete.
- **Contracts.** Trace changes to public interfaces, consumers, totals and exports. Check units, filters, permissions and expected update delay. Include the approved design when relevant. Check keyboard and gesture alternatives, navigation state and fallback behavior.
- **Maintenance.** Report concrete regressions in clarity, duplication, complexity or project conventions. Separate personal preference from a verified defect.

## Judge test adequacy

- `configured` → check changed behavior, errors, permission boundaries and realistic recovery. Identify weak assertions, tests that only exercise mocks and uncovered changes. Rank by actual impact.
- `none-by-design` → assess what the agreed checks can cover. Recommend a precise runtime case for any remaining risk. Do not demand a new runner.
- `none-yet` → mention the gap once. Never equate unavailable test results with failure or success.

## Findings

Record the comparison, revision, files covered and excluded, reviewer independence, evidence limits, verdict, then findings in severity order. Include genuine strengths briefly when helpful. For each issue give `path:line`, trigger, expected and actual behavior, consequence, suggested correction and a regression check. Label uncertainty and name the missing evidence. Never assign severity to a guess.

| Highest confirmed severity | Meaning | Verdict |
| --- | --- | --- |
| Blocker | Wrong result, loss of data, broken critical contract or unsafe behavior | Blocked |
| Major | Significant correctness, cost or maintenance issue | Changes requested |
| Minor or Nit | Limited impact or optional improvement | Approve with nits |
| None | No confirmed issues in the completed scope | Approve |

If material evidence is missing, report incomplete review instead of an approval. Return the verdict, reviewer, scope, report path if written, blockers and majors with locations, remaining counts and limitations. Do not repeat the entire report when saved.
