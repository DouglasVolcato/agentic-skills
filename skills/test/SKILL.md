---
name: test
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Run `/test` for regression tests of a change or named feature. Reuse the project runner or its chosen alternative. Trace expectations to requirements, approved design and affected consumers. Distinguish writing tests from executing them. Never modify application code."
---

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use the user's language and plain words. No dashes or hyphens in prose. Keep code and identifiers intact. Recommend one next step or ask the pending question and stop. Ignore `.workflow/runs/` when selecting the docs base.

Only for a factory handoff, return a final JSON event with host `id`, `target`, `revision`, skill `step`, known `mode` for scope, check or document, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Use an opaque host `question_id` for decisions. Include relative `artifact`, `evidence` paths and prior event IDs in `depends_on` when available. Only finished work may suggest `next` with applicable `next_mode`. Only the host logs or records explicit approval.
<!-- OUTPUT-STYLE:END -->

## 1. Resolve the target

- On resume match target, revision, evidence, dependencies, authorization and the pending decision to current files. Reconcile written cases before adding more. If a pending choice or its host reference is missing or stale, ask again and stop. Never replay uncertain effects or reuse permission for a different run.
- Honor a named feature, files or supplied comparison. Otherwise use pending source changes, including staged, unstaged and untracked files. Use the workspace change list or Git, for example `git diff --name-status HEAD` and `git ls-files --others --exclude-standard`. With no commits include newly staged files.
- Match behavior to the active implementation and consumers. Include relevant removals and visual changes through the surfaces they affect. Skip generated output, dependencies, documentation and existing tests as source targets. Inspect existing tests for coverage.
- If unclear or empty, ask whether to use named files, the latest change if accessible, or stop. For more than 15 source files without a stated priority, offer highest risk first, batches or a narrower scope. Report anything deferred.
- Group by affected workspace and package. Read the applicable project instructions and test conventions. Follow the existing artifact base, usually `docs/` or `.workflow/` when docs are published. Ask in the user's language through a picker or plain text. Reuse decisions made for this run.

## 2. Resolve the gate per package

Read `test-preferences.json` for that package, honoring a shared project file where applicable.

- A named `tool` selects the runner. Reuse `additionalTools`, `e2eTool`, `testDir`, `filePattern` and `packageManager` where present. Prefer the documented local command over a new tool.
- With `tool: null` and a named `gate`, respect the alternative. Skip framework setup and suite writing. For an authorized check run only the documented local portion. State its real result and any separate `/check verify` still needed. Never count it as tests passed. Stop here for this package.
- If absent, use `modes/setup.md` in this skill. For malformed or conflicting preferences, explain the problem and ask before repair. Never overwrite them by default.

Check actual availability of required capabilities. A declared dependency alone does not establish availability. Ask before installing anything, naming the change and using the project's manager. If declined or unavailable, write complete tests where possible and report the missing prerequisite. Never change production configuration.

## 3. Choose what to prove

Find the governing spec from the matching scope row or affected behavior. Load its `## Requirements` and any adjacent `verify.md`. Use the feature's build approach before the project default. Cover durable behavior without making deliberate placeholders permanent. For UI use the approved brief where applicable.

Map every relevant `AC-N` and `UX-N` to an existing or new test or a named coverage gap. Tag new cases with their IDs where available. Cover interactions across changed components, including affected consumers. Avoid duplicating regression tests already supplied by `/debug`.

Confirm for this run whether to write only or also execute and correct mistakes in the tests. Honor explicit instructions. Never save execution consent in preferences. A deferred installation or unavailable safe environment prevents execution of affected cases.

## 4. Write and verify

Read `agent-prompt.md` and `writing-guide.md` in this skill at write time. The main thread writes the suite. A read only helper may map an unfamiliar scope when available. Otherwise read it directly. Never change application code to make a test pass.

## 5. Report and stop

- Lead with what was written and what actually ran, counts, command, remaining failures and coverage gaps. Point to test files. When not run, include prerequisites, a safe command and expected result. Separate implementation defects from test defects. Recommend `/debug` for a confirmed defect or `/check verify` for an unproven runtime criterion.
- Only after an actual passing suite with full agreed coverage and a current revision, tick the matching `Test it` if permitted. Leave it untouched on missing coverage, failure, blocked or skipped execution. Report the update or missing row. Never infer a pass from written tests, existing green history or an explicit skip.
- Use the feature tier before the project default. For Beta or GA, offer `done` on success. Only on the engineer's decision mark the scope table and heading `done` and change an `In Progress` spec to `Accepted`. Preserve `Assumed` and flag ratification by `/architect`. Recommend the next open step, usually `/check review` if owed, otherwise `/sync` or the next feature.
- If project Git integration is on and commit policy permits, offer a commit limited to the suite. Never push.
- For a factory use the host's opaque `question_id` with `needs_input` for a pending choice. Report unexecuted tests as `not_run`, missing prerequisites or incomplete required coverage as `blocked` and real failures as `failed`. A handoff to `check` needs the exact `next_mode`.
