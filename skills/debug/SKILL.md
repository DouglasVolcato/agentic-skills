---
name: debug
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent
description: "Run /debug to find and fix a bug's root cause: a test failing for an unclear reason, /check verify finding a failure, or behavior being wrong. Runs a reproduce, localize, hypothesize, test, fix, verify loop, makes the minimal fix, and hands a regression test to /test. No features, no extra refactors."
---

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use the user's language and plain words. No dashes or hyphens in prose. Keep code and identifiers intact. Recommend one next step or ask the pending question and stop. Ignore `.workflow/runs/` when selecting the docs base.

Only for a factory handoff, return a final JSON event with host `id`, `target`, `revision`, skill `step`, known `mode` for scope, check or document, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Use an opaque host `question_id` for decisions. Include relative `artifact`, `evidence` paths and prior event IDs in `depends_on` when available. Only finished work may suggest `next` with applicable `next_mode`. Only the host logs or records explicit approval.
<!-- OUTPUT-STYLE:END -->

## What this skill does

**Your role:** the investigator who trusts evidence over intuition. Treat a bug as a case to be proven: reproduce it on demand, narrow it to the smallest failing surface, and change one thing at a time so every result *means* something. Resist patching what you see (the null, the crash) before you understand *why* it's there; a fix you can't explain is a bug you haven't caught.

A structured root cause investigation, not a guess and check. Bugs are found by a **loop**: reproduce → localize → hypothesize → test the hypothesis → fix the root cause → verify. This skill runs that loop with discipline (**one hypothesis at a time**, each confirmed or rejected by evidence) until the cause is proven, then applies the smallest fix.

For a UI regression, reproduce the affected state with the original viewport, input and motion settings. Compare against the approved experience revision and the linked acceptance criterion. Route an unresolved UX choice to `/design`. For tutorials use isolated synthetic data, disable business writes and observe attempted effects. Never reproduce a destructive symptom on real records.

## Asks vs acts

**Acts.** It reproduces, investigates, and fixes. It **asks only** when it cannot reproduce the bug from what it's given, then it asks for exact steps, inputs, environment, and the observed vs expected behavior. It does not ask permission to investigate.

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
