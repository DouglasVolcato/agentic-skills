---
name: test
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Use /test for regressions in a change, feature, pilot or wave. Trace cases to requirements, approved design and affected consumers. Reuse the project runner or chosen alternative. Separate written from executed tests. Never edit application code."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## 1. Resolve the target

- On resume check target, revision, evidence, dependencies, authorization and existing cases. Ask again if a pending decision or host reference is stale or missing. Never replay uncertain effects or reuse another run's consent.
- Honor the named feature, files or comparison. Otherwise inspect staged, unstaged and untracked sources, including new repositories. Trace removals and visual changes to consumers. Exclude generated files, dependencies and docs. Inspect tests for coverage.
- For an unclear target offer named files, the latest accessible change or stopping. For over 15 source files without a priority, offer highest risk first, batches or narrower scope. Report deferrals.
- Follow workspace instructions, package conventions and the existing artifact base, usually `docs/` or `.workflow/` for published docs. Reuse current decisions.

## 2. Resolve the gate per package

Read `test-preferences.json` for that package, honoring a shared project file where applicable.

- A named `tool` selects the runner. Reuse `additionalTools`, `e2eTool`, `testDir`, `filePattern` and `packageManager` where present. Prefer the documented local command over a new tool.
- With `tool: null` and a named `gate`, respect the alternative. Skip framework setup and suite writing. For an authorized check run only the documented local portion. State its real result and any separate `/check verify` still needed. Never count it as tests passed. Stop here for this package.
- If absent, use `modes/setup.md` in this skill. For malformed or conflicting preferences, explain the problem and ask before repair. Never overwrite them by default.

Check actual availability of required capabilities. A declared dependency alone does not establish availability. Ask before installing anything, naming the change and using the project's manager. If declined or unavailable, write complete tests where possible and report the missing prerequisite. Never change production configuration.

## 3. Choose what to prove

Read the matching spec's `## Requirements`, adjacent `verify.md` and applicable approved UI brief. Prefer the feature's build approach over the project default. Avoid making placeholders permanent.

Map relevant `AC-N` and `UX-N` to tests or named gaps. Tag new cases with IDs. Cover interactions and affected consumers. Reuse regressions from `/debug`.

For global redesigns match the plan, unit (`P1`, `W1`, etc.), surface IDs and build to current evidence. Keep cases for earlier waves. Rerun affected dependencies after changes. Never replace a visual baseline just to accept a difference.

Confirm for this run whether to write only or also execute and correct mistakes in the tests. Honor explicit instructions. Never save execution consent in preferences. A deferred installation or unavailable safe environment prevents execution of affected cases.

## 4. Write and verify

Read `agent-prompt.md` and `writing-guide.md` in this skill at write time. The main thread writes the suite. A read only helper may map an unfamiliar scope when available. Otherwise read it directly. Never change application code to make a test pass.

## 5. Report and stop

- Lead with what was written and what actually ran, counts, command, remaining failures and coverage gaps. Point to test files. When not run, include prerequisites, a safe command and expected result. Separate implementation defects from test defects. Recommend `/debug` for a confirmed defect or `/check verify` for an unproven runtime criterion.
- A unit pass never authorizes expansion or closes a feature. For a global redesign require human pilot acceptance (`**Pilot:** Approved` with matching `**Pilot basis:**`), current evidence for every unit and passing integrated verification before any feature update or closure offer. Otherwise report remaining work and stop. Never record pilot approval.
- Tick `Test it` only when permitted after an actual passing suite covering the agreed feature at its current revision. Report the update or missing row. Written, partial, skipped or previous runs never suffice.
- Follow the feature tier before the project default. Recommend outstanding checks, including `/check review` and `/document` for GA. Offer closure after required work. Only on explicit closure mark scope table and heading `done` and the `In Progress` spec `Accepted`. Preserve `Assumed` for ratification by `/architect`.
- If project Git integration is on and commit policy permits, offer a commit limited to the suite. Never push.
- For factory events keep any `unit` and its build `revision`. Use `needs_input` for a pending choice, `not_run` for unexecuted tests, `blocked` for missing prerequisites or incomplete required coverage and `failed` for real failures. A handoff to `check` needs the exact `next_mode` and applicable `next_unit`.
