---
name: develop
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Use /develop to implement a screen, component, API, service, data change or a reversible redesign pilot or wave. Follow the approved brief, spec and conventions. Inspect the build, update progress and flag missing decisions."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## Ownership

Build only the assigned work. Reuse settled decisions. Use available tools, resolve guides from this folder and offer choices in text when needed. Build inline. Only exploration and research may be delegated, read only.

- Own app code, theme and relevant shared `design.md` rules. Leave the brief to `/design`, instructions to `/audit` or `/sync`, and decisions to `/architect`.
- Resolve the existing artifact base, else `docs/` or `.workflow/` for published docs. In scope update only matching progress, milestones, build boxes and pointers. Never tick verification or tests. Mark `done` only at the engineer's direction after self checks. Report skipped steps and unratified decisions.
- In existing specs tick built `## Build plan` tasks after self checks and change only `**Status**:` (umbrella index if split). Move `Proposed` to `In Progress` when building and to `Accepted` at completion. Preserve `Assumed`. Only Step 0 may create an assumption record. Never write rationale or ratify.
- Reread before each edit. Preserve unrelated changes. Flag unexpected status or collisions before touching affected work.

## Execution

### Before UI work, including resume

Read the matching brief from request, scope, spec or workspace. Follow local conventions, else use `design/<slug>.md` under the active base (`design/<workspace>/<slug>.md` or `design/_root/<slug>.md` in monorepos). With no applicable brief, use Step 0 unless this is a global redesign.

Require `**Status:** Approved` at the exact `**Revision:** vN`. A broken link, draft, stale revision or unresolved choice stops writes for `/design`. When a spec is required, its `## Decision` must match the brief path and revision and map applicable `UX-N` to `AC-N`. Missing or conflicting spec stops writes for `/architect`. Step 0 cannot waive these checks.

### Global redesign

Apply by impact even on resume or a generic request. Require the workspace plan from `/scope`, approved global brief and confirmed spec with `**Revision:** vN`. Resolve the assigned unit, its groups (`G1`), surfaces (`S1`), dependencies and rollback. Require comparable baseline evidence for every assigned surface before changing it. Stop on gaps or ambiguity. No assumed spec, bulk rollout or unrelated fixes.

- `/develop pilot <slug>` builds only the scoped foundation and representative `P1` after direction and spec approval. Never enable it globally.
- `/develop wave <slug> W1` migrates one authorized batch by stable ID (`W1`, etc.). Before writing require `**Pilot:** Approved` in that brief, explicit human consent to expand, and `**Pilot basis:**` matching brief revision, spec revision, pilot build identifier and passing evidence path for this workspace and pilot. Direction approval or a passing check alone never authorizes expansion. Require passing evidence for each prerequisite unit.
- Missing, pending, rejected, failed or stale basis blocks waves. For rejection or material changes, route correction to the owner, repeat `/check verify <slug> P1` and obtain a fresh decision via `/design`. Preserve valid prior waves and unrelated commits. Compare relevant changes, without requiring an unchanged repository head.
- Optional factory modes are `feature`, `scaffold`, `tooling`, `pilot`, `wave`. Set `unit` and build `revision` for pilot or wave. Include the approved global design event for the pilot and the human pilot approval event for each wave in `depends_on`. Check the files even with a log. Only for a built unit suggest `next: check`, `next_mode: verify` and the same ID as `next_unit`.

### Project and collaboration

For a scaffold follow the agreed `## Proposed stack`. Disable workflow generation up front. Exclude `.github/workflows/` from imports and templates. If needed assemble the project from selected files. Install only first slice dependencies and confirm startup. Retain any repository created by setup. Otherwise require project source (static files suffice), or suggest the stack decision and scaffold first.

Inspect local changes and compare with the actual base branch if available. Refresh remote refs only if permitted. Skip remote comparisons offline. Surface stale or overlapping work. Resolve collisions before proceeding there. Only if the nearest `AGENTS.md` sets `integration: on` under `## Git`, follow `flow/git.md` for branch and milestone commits. Otherwise avoid active git operations.

### Step 0. Confirm decisions

List values needed for acceptance and design. Check each source (input, column, derivation or prior decision). A missing source, even a timezone, needs a decision. So do unsettled providers, libraries, integrations, models, shared patterns and feature behavior. A whole page needs a spec covering behavior, composition, components and assets. A local detail within agreed rules, minor fix or copy change may need no spec.

**Check, in order:**
1. Locate the matching scope section by workspace, stable feature identity and links, including translated plans. Without scope, check the requested target and existing conventions. Flag ambiguous mappings.
2. Read the governing spec via the scope link or a focused search. If ratification is tracked require `**Ratification:** Confirmed` for the current revision. Pending or conflicting decisions stop for `/architect`, even with a checked box. For legacy `Proposed` specs require a matching checked decision and link or explicit confirmation covering this content. Reuse settled decisions.
3. Reuse settled decisions from the nearest `AGENTS.md` when sufficient.

For other open decisions explain the gap and allow free text alongside these options.

1. `Architect it first` (recommended) → settle the decision before building.
2. `No, not needed` → proceed when the engineer confirms existing decisions cover the work.
3. `Build now, record it as an assumed spec` → on explicit authorization, record the assumption before building. Leave the feature `in-progress` with an `assumed decision (spec NNNN)` note where scoped.

For an authorized assumption, use `docs/specs/` under the resolved base, scoped by workspace when applicable. Take the next free `NNNN` and write `NNNN-<slug>.md`.

```markdown
# NNNN · <feature>

**Status**: Assumed
**Date**: <today>
**Authorized by**: <engineer>, during /develop

## Owed decision
<the specific load bearing choice that was not made>

## Assumption built on
<the concrete assumption this build will use>

## Code area
<the paths this build will touch>

## Requirements
<acceptance criteria seeds carried from the scope Done when, if any>

## Ratify
This decision was recorded by /develop, not deliberated. Run `/architect <feature>`
to deliberate and ratify it. Keep it flagged even if the engineer marks the feature `done`.
```

If a scope row exists, point its `spec` line at the file. Keep the ratification reminder through completion.

On `Architect it first`, suggest `/architect <feature>: <the specific decision to settle>` and stop.

No decision owed (pure implementation) → skip the question, proceed.

### Build flow

Only after all applicable gates clear, read `flow/build.md`. Follow Steps 1 through 4 for the assigned work, progress and report.
