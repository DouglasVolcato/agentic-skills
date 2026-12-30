---
name: debug
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent
description: "Run /debug to find and fix a bug's root cause: a test failing for an unclear reason, /check verify finding a failure, or behavior being wrong. Runs a reproduce, localize, hypothesize, test, fix, verify loop, makes the minimal fix, and hands a regression test to /test. No features, no extra refactors."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## What this skill does

Reproduce → localize → test one hypothesis at a time → fix the proven cause → verify. For a staged redesign isolate the first affected unit. Compare the same task before and after, with effects disabled and enabled. Test reversal in isolation. Flag invalidated pilot evidence and dependent waves for recheck before expansion.

For a UI regression, reproduce the affected state with the original viewport, input and motion settings. Compare against the approved experience revision and the linked acceptance criterion. Route an unresolved UX choice to `/design`. For tutorials use isolated synthetic data, disable business writes and observe attempted effects. Never reproduce a destructive symptom on real records.

## Asks vs acts

Honor the requested stopping point. For diagnosis only, report findings without editing the product. For a fix, investigate and repair the proven cause. Ask for missing reproduction facts only when the evidence cannot supply them.

## Artifact ownership

Writes the **minimal code fix** for the root cause. Recommends `/test` for the regression test (or writes a failing then passing test inline if that's the fastest proof). Does **not** add features, refactor unrelated code, or rewrite the spec. If the bug reveals a flawed decision (not just a coding mistake), it says so and points to `/architect` rather than papering over it.

---

## Portability (any OS, any agent)

Use the project's available history, diagnostics and test capabilities. Work inline when delegation is unavailable.

## Execution

### Step 0: Capture the symptom

Pin down precisely, before touching code:
- **Observed** behavior (the exact error, stack trace, wrong output, or screenshot).
- **Expected** behavior.
- **Repro**: the steps, inputs, and environment that trigger it.

If any of these is unclear and you can't derive it, **ask**, you cannot debug what you can't reproduce.

### Step 1: Reproduce reliably

Capture a failing test, request or sequence in an isolated environment. For intermittent failures reconstruct the timeline for one operation using synthetic identifiers. Order the initial read, action, actual effect, response and render. Mark missing observations. Check which draft, account, permission, date or terms were current at each point.

Vary only the suspected factor. Reorder replies, delay completion, change context or lose the response after a successful write where relevant. Reconcile authoritative state before any retry. Never repeat an uncertain external effect. If reproduction is unsafe or unreliable, report the gap and a safe next observation.

### Step 2: Localize

Narrow the failure to the smallest possible surface before theorizing:
- **Bisect the code path**: binary search where good input becomes bad output (logging/print at midpoints, breakpoints, or commenting out).
- Trace a regression through the available change history.
- Inspect actual boundary values with minimal, redacted diagnostics. Remove temporary traces.

### Step 3: Hypothesize (one at a time)

State a single, specific, falsifiable hypothesis for the root cause, e.g. "the date is parsed as local time, so the cutoff is off by the timezone offset." Root cause, not symptom: "the value is null here" is a symptom; *why* it's null is the cause. Resist shotgun changing several things at once.

### Step 4: Test the hypothesis

Stop when access is missing, the authorized attempt limit is reached, or another attempt would repeat the same inputs without new evidence. Report the last observation, remaining hypothesis and smallest missing input. A blocked run is not a fix.

Design the smallest experiment that confirms or refutes it (a targeted log, an assertion, a one line change, a unit test). Run it.
- **Refuted** → discard it, return to Step 2/3 with what you learned. Do not keep a change that didn't help.
- **Confirmed** → you've found the root cause. Proceed.

Loop Steps 3 to 4 until a hypothesis is confirmed by evidence. **Never skip to a fix on a hunch**, an unverified fix is how a symptom gets patched while the bug survives.

### Step 5: Fix at the root

Make the **minimal, targeted** change that addresses the proven cause. Don't fix the symptom (clamping the null), fix the cause (why it's null). Resist scope creep, no opportunistic refactors riding along with the fix. Follow the project's conventions (`AGENTS.md`, neighbouring code).

### Step 6: Verify and protect

- Run the Step 1 reproduction again, confirm it now passes.
- Run the surrounding test suite, confirm no regression.
- **Add a regression test** that fails without the fix and passes with it, so this bug can't silently return; write it inline, or hand the spec to `/test`.
- Check other paths to the same effect. For timing bugs verify the adverse order and ordinary order. Confirm one intended effect, preservation of newer input and agreement between affected views.
- For a complex investigation, a helper may isolate the reproduction and return evidence. Keep the fix narrow.

### Report

Lead with proven cause and fix, or say what remains unknown. Report only checks actually run.

```
## /debug complete · <the bug, one line>

**Root cause: <the proven cause>. Fixed by <the minimal change, files touched>.**
Evidence: <before and after, including order when relevant, and untested cases>
Next: <only if needed, e.g. /test for missing coverage>
Heads up: <same cause also at <where>, fixed too · or a design flaw → /architect <what>>   (omit if none)
```

If the cause is a flawed decision rather than a coding mistake, lead with that in the headline, the right fix may be a spec update, not a code patch.
