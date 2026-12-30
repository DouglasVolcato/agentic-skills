---
name: check
allowed-tools: Bash, Read, Grep, Glob, Write, Agent
description: "Confirm a change before merge. `/check verify` runs the app against its spec and approved design. `/check review` gets a fresh model to review the diff. Use `/check review area` with a named target for a static review of requirements and security controls even without a diff. Review writes to docs/reviews/. Never edits application code."
---

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use the user's language and plain words. Address the reader directly. Recommend a next step and leave its execution to the caller. No dashes or hyphens in prose. Keep code, paths, identifiers and parsed values intact. Ignore `.workflow/runs/` when choosing the docs base.

For an explicit factory handoff only, give the host a final JSON event with its `id`, `target`, `revision`, this skill's `step` name, `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run` or `skipped`) and relative `artifact` if any. Only a finished step may suggest a `next` skill. The host logs events. Never infer approval or proceed past an open decision.
<!-- OUTPUT-STYLE:END -->

## What this skill does

`/check` is the gate before merge. Two modes, separate jobs, usually both, verify first:

- **`verify`** (runtime proof): run the real app and watch the change behave. Proves it works and conforms to the spec (every acceptance criterion met, every specced surface built), which green tests never reveal. Read only on code, no durable files, main thread. Typically after `/develop`.
- **`review`** (fresh model code review): a senior read of the diff on a **different model than wrote the code**. Writes findings ranked by severity to `docs/reviews/`. The explicit `area` option checks an existing control or flow independently of a PR.

Neither mode edits code. `verify` points failures at `/debug` or `/develop`; `review` reports findings to fix.

## Pick the mode (route before doing anything else)

First step, before reading any mode file or touching the repo. Look at what followed `/check`:

- **Starts with `verify` (or `run`)** → read `modes/verify.md`, follow it fully. Pass remaining arguments (feature name, scope) through.
- **Starts with the words `review area`** → read only `modes/area.md` and pass the remaining target. Route here before any diff or author check, including on a clean tree.
- **Any other `review`** → read `modes/review.md`, follow it fully. Pass the steering through unchanged (e.g. `/check review with opus`, `/check review uncommitted`).
- **No mode word, or ambiguous** (bare `/check`, or a feature name with no mode like `/check auth`) → do NOT guess, do NOT default. Show the two options as a plain text panel and **stop and wait** for the engineer's choice.

**How to present the choice (plain text, works on every agent, no interactive modal):**

Print exactly this, then stop and wait. Do not assume `verify` until they answer. Route on their typed word (`verify` / `review` / `both`).

```
Which check do you want to run? Type one:
  • verify  run the real app and prove the change works against its spec (usually right after /develop)
  • review  a fresh model senior read of the diff, ranked findings (usually right before a PR)
  • both    verify first, then review
```

If a feature name came with no mode (`/check auth`), carry it as the target once they pick; still ask the mode.

Do not mix modes in one run. On **both**, do `verify` first, then offer `review` next.

## Portability (any OS, any agent)

Any Agent Skills client on macOS, Linux, or Windows. `git` is the only required CLI. Other shell snippets are POSIX reference, not literal scripts: use your agent's own cross platform file, process, and browser tools. Each mode file adds its own portability notes. No subagent support falls back to inline, noted per mode.

Read only the selected mode. For a diff review, resolve `review-agent-prompt.md` and `review-guide.md` to absolute paths for the reviewer.
