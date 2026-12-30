---
name: document
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Run /document `pr` | `changelog` | `release-note` | `postmortem` (or let it ask) to write the human facing prose about a change. Drafts from the real commits and diff, writing to the right place. Does not write code, tests, or specs."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## Choose the output

Use the requested type. If unclear, ask once in English with a recommendation. Keep the identifiers intact.

| Mode | Source and reader | Delivery |
| --- | --- | --- |
| `pr` | Actual change against its base, for reviewers | Title and full body in chat |
| `changelog` | Merged change, for developers | Existing format in `CHANGELOG.md` |
| `release-note` | Confirmed version range, for users | `docs/releases/<version>.md` or requested inline text |
| `postmortem` | Incident facts and investigation, for the team | `docs/postmortems/<date>-<slug>.md` |

## Gather evidence

Read project conventions, relevant change history and actual differences or supplied snapshots. For large changes, group by intent and inspect the files behind each claim. Use the matching spec and approved design revision for rationale. Check actual behavior against verification results. Separate observed outcomes, hypotheses and known limitations. Say when evidence is missing.

- For a release use the requested range or the previous and current release boundaries. Ask if either is unclear.
- For a global redesign group verified changes by journey. Distinguish isolated pilot, migrated waves and what users can actually access. Link comparisons and remaining gaps by unit. Explain the static alternative and rollback where relevant. Never announce a full rollout from a pilot approval.
- For an incident collect impact, detection, timeline with time zone, cause, mitigation and follow up from the record or the engineer. Mark gaps explicitly.
- For a PR, establish the destination only if publication is requested. Prefer updating an existing matching request. Require explicit authorization for the external action. Check applicable triggers on the base and source branches before publishing. If a run could start or the check is inconclusive, keep the draft local and explain why.

## Write and report

Read `agent-prompt.md` and only `templates/<type>.md`. Follow the chosen structure. Write to the requested destination. Always show the complete PR text, otherwise show a short preview and the path. State separately whether external publication succeeded.

Once delivered, tick an existing `Document it` box only for an unambiguous matching scope feature. Recheck before editing. Leave other tasks, code, specs, commits, merges and pushes alone.
