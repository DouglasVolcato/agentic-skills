# Build the assigned work

Only after Step 0. Paths resolve from the develop folder. For a global redesign, the assigned unit limits all steps, including UI guides, rollout and closure.

### Step 1: Classify the track

| Signals | Track |
|---|---|
| "page", "component", "screen", "layout", "ui"; a screenshot is attached; visual work against `design.md` | **UI** → `ui-guide.md` |
| "api", "endpoint", "service", "functionality", "logic", "data", "job", "webhook", "integration" | **Logical** → `logical-guide.md` |
| Both present (e.g. "auth": pages + session logic) | **Both**: run each track for its part |

If genuinely ambiguous, ask once: "Is this the UI, the logic behind it, or both?"

### Step 2: Load the decision and conventions (both tracks)

1. Use the confirmed spec's `## Requirements` (stories and `AC-N`), `## Decision`, design or stack section, `## Build plan` and `## Consequences`. Skip background unless needed for a constraint. For an umbrella read the index, shared contracts and relevant children only. Skip `rationale.md`. Check status on the spec or umbrella index. `Proposed` needs Step 0 confirmation. Follow superseding decisions. Only resume an authorized `Assumed` record where Step 0 permits it. Preserve the reminder to ratify.
2. Apply nearest `AGENTS.md` conventions and existing decisions. The confirmed spec governs feature exceptions. Flag divergence for `/sync`.
3. For UI use the approved brief revision where applicable, `design.md` for shared direction and the theme for actual values.
4. Take the build approach from the feature override, then root instructions, then scope header. Respect a thin usable whole, UI shell first or full journey per phase. Default to an end to end slice across affected layers.
5. Read relevant implementation guides from `## Decision` or `## Agent skills`. Use the spec and local conventions if unavailable. Disclose material limits.

In a monorepo verify the target by task, source and workspace config. Use its commands, local instructions and scope under `scope/<workspace>/`. Limit edits to its affected tree and artifacts.

Before coding check completeness. Confirm applicable data model, API, security, invariants, screens, states and sources for all required values. For gaps, return to Step 0. Only choose local details already permitted. Surface assumptions. Route substantive answers to `/architect` before building, except an explicitly authorized assumption may be appended to its existing `## Assumption built on`.

### Step 2.5: Explore before building

For unfamiliar code, map the current route, callers, patterns, reusable helpers and files to change. Trace affected inputs through the action, stored outcome and consumers. Confirm which components are live. Skip the map for a known local edit.

In a large workspace, delegate read only exploration if supported or inspect inline. Limit the request to the current subtask and relevant interfaces. Retain paths, symbols, constraints and contradictions, never whole file dumps.

### Step 2.6: Check usage when uncertain

For a chosen dependency, resolve version specific questions from installed sources or current official documentation. Use direct lookup or read only research as available. Keep only the answer and source. If unverified, state the assumption and use local checks. Route incompatible decisions to `/architect` before changing approach.

### Step 3: Resume check, then build

Use the spec's `## Build plan` as the task list and the scope milestones as its rollup. Without a spec use scope build boxes or the standalone request. Compare coverage with applicable `AC-N` and API or UI surfaces. Flag missing tasks for the owner. Defer uncovered work only by agreement.

Read the current scope section. For `existing` or `dropped`, confirm revival before changes. Compare live code and checked tasks against the current decision. Verify apparently implemented open tasks first. Report evidence and the next decision if complete. Otherwise resume the first unfinished authorized task. Never repeat completed work or silently expand the assignment.

Immediately before edits recheck the brief revision and all applicable approvals, evidence and dependencies. Stop on drift. Update active scope heading and summary to `in-progress`, and spec `Proposed` to `In Progress` only after clearing gates. Preserve `Assumed`.

#### Global redesign

- **Pilot**. Keep existing defaults. Introduce scoped tokens, styles and component variants under an isolated preview or reversible switch. Restrict activation to `P1`, including overlays and shared navigation. Keep other routes and shared `design.md` defaults unchanged. Avoid global resets and shared imports with side effects.
- **Wave**. Use the accepted foundation. Migrate only listed surfaces, once, for this wave. Preserve the previous path and prior waves. Defer shared default changes and legacy removal to explicitly authorized cleanup after verified coverage and the rollback window.
- **Both**. Provide side by side access to old and new views with equivalent safe fixtures, roles, states and widths. Preserve permissions, routes, data contracts, actions, drafts, filters, focus, keyboard access and accessible feedback. Avoid duplicate writes or analytics. Compare mobile and desktop, themes, static fallback and unaffected controls outside the unit. Exercise the rollback, confirm state and previous coverage survive, then restore the agreed preview. If isolation or rollback fails, contain the change and stop.

#### Tracks

Build inline. UI follows `ui-guide.md`. Logic follows `logical-guide.md` from data through integration and correctness. For both, start with the real interface unless the chosen approach calls for a mock. Work in ordered chunks and keep a resume point.

For an agreed logical rollout, check the primitive first, then migrate callers individually while preserving behavior. Run package checks. If interrupted retain the old path and list migrated and pending callers. Remove dead code only when all callers have migrated, the transition window permits removal and cleanup is authorized. Recheck references and behavior.

If the spec proves wrong, stop before deviating and suggest `/architect <feature>` with the gap. For migrations follow `logical-guide.md` Phase 2 on the authorized target. Run the specified checks after each task or batch. Use actual project tools. Keep unverified changes open.

### Step 4. Update progress and report

For a new foundation, record only the assigned execution box after proof. After a runnable scaffold suggest `/audit` to capture standards. After validated tooling suggest `/scope` to reconcile the remaining plan. Keep closure separate. Stop here for either operation.

Tick only self checked build tasks in the spec and their completed build milestones in scope. Update the code pointer. Check the build box only once all its work is complete. With no spec, update only assigned scope build boxes. Report changed boxes, paths and status or missing scope match. Keep incomplete work `in-progress`. Disclose failures, substitutions, skipped and unavailable checks.

Derive planned checks from applicable `AC-N` and `UX-N`, with observable actions, results, input variations and tour isolation where relevant. Include the brief path and revision. Plans and build checks never count as independent verification.

**Pilot or wave**. Update only the assigned unit build progress and code pointer in the plan. Tie it to the build identifier and brief and spec revisions. Report the stable unit ID, those revisions, surfaces changed and pending, comparison instructions, rollback results and remaining risk. Leave verification, test and approval fields untouched. If incomplete, state the blocker or resume point. Otherwise suggest `/check verify <slug> P1` or `/check verify <slug> W1` with the actual ID. Stop here. Never launch another wave or close the redesign.

#### Other builds

With a spec, respect the existing preference for saving planned checks. If unset ask once whether to save in `verify.md` or show inline. Recommend saving for higher risk changes. Without a spec, show inline.

On save, write `verify.md` beside the spec. For a single file, promote `docs/specs/NNNN-feature.md` to `docs/specs/NNNN-feature/{index.md, rationale.md, verify.md}`. Move Context, Options considered, Rationale and References to `rationale.md`. Keep the build spec in `index.md`. Repoint scope to the index and preserve relative links to the brief and other sources. For an existing directory, reuse it. Update matching steps in place, preserve manual additions and append only new steps. Changed checks need fresh evidence. Use this form for `/check verify` and `/test`.

```markdown
# Verify: <feature> · spec NNNN · updated <date>
_Steps derived from spec NNNN acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._
## UI / manual
- [ ] <action> → <expected>        → AC-N
## Commands
- [ ] `<command>` → <expected>     → AC-N
## Acceptance-criteria coverage
- AC-1 … covered by step … · AC-2 … · …
```

After ordinary self checks recommend the first outstanding task. Even without boxes or a spec, use the feature tier or project default. Prototype ends with self checks, Alpha adds `/check verify`, Beta adds `/test`, GA adds `/check review` and `/document`. If unclear use risk and flag uncertainty. Record skips and suggest `/sync` for lasting changes. Offer closure when ready. Require explicit closure for this revision before moving on. Keep `Assumed` specs for ratification by `/architect`.

Suggest one next step and stop. Never run another skill.
