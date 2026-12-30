---
name: sync
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent
description: "Use /sync after a completed change to reconcile AGENTS.md, scope progress and linked spec statuses against evidence. Flag retired flows, stale decisions and curated conflicts. Never rewrite a spec or an approval."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## What this skill does

Close a completed change using current code and verification evidence. Treat `AGENTS.md` as canonical. Maintain a compatibility pointer only if already used by the project or explicitly requested. Read `agent-prompt.md` for maintenance rules.

## Boundaries

| Action | /sync | Owner |
|---|---|---|
| Edit existing root/nested AGENTS.md | ✅ maintains | /sync |
| Reconcile root AGENTS.md's `## Build approach` line to the scope header's approach (surgical single line edit, like the stack) | ✅ maintains; flags a curated divergence | /sync |
| Add a one line pointer to `design.md` (the UI design system) in the nearest AGENTS.md when a change establishes one | ✅ maintains (pointer only) | /sync |
| Create nested `<area>/AGENTS.md` for an area **net new in this change** | ✅ creates (diff = full area context) + adds root pointer | /sync |
| Create nested doc for an **already existing** undocumented area (only sliced by the diff) | ❌ flags "run /audit" | /audit |
| Create or restructure the **root** AGENTS.md | ❌ flags "run /audit" | /audit |
| Reconcile a spec's `**Status**:` line to its feature's scope status (`planned`→`Proposed`, `in-progress`→`In Progress`, `done`→`Accepted`; an `Assumed` spec is the exception: leave it `Assumed` and surface it, never reconcile it to `Accepted`) | ✅ Status line only | /sync |
| Clear an `Assumed` spec (move it out of `Assumed`) | ❌ flags as decision debt "run /architect to ratify" (never reconciled to the feature status; only ratification clears it) | /architect |
| Edit a spec's **content** / supersede it | ❌ flags as stale | /architect |
| Edit design briefs, their approvals or run history | ❌ flag mismatched revisions only | /design, factory host |
| Reconcile the scope, for the **relevant workspace's** scope file only (not all of `docs/scope/`), tick **any** completed sub task from repo **evidence** (code, tests, AGENTS.md), advance status | ✅ corrects | /sync |
| Add / reorder features or sub tasks in the scope | ❌ leaves alone | /scope |
| Overwrite or rewrite curated AGENTS.md prose | ❌ flags conflict instead | human |

## 1. Establish the change

Use the authorized change set, workspace history or supplied snapshots. Determine the actual base and current revision. Compare against the common ancestor for a branch or the last saved revision for local changes. Include new files and distinguish additions, modifications, renames and deletions. Flag a stale base or incomplete comparison. Avoid edits based on an uncertain diff.

Keep changed product source, active routes and behavior settings. Separate dependency changes for discovery and deleted or moved paths for cleanup. Ignore generated files, documentation and tests as sources of implementation conventions. Use tests, decisions and verification records for status evidence. Include deletion only changes. Stop if there is nothing relevant.

Use the established workspace base, normally `docs/` or `.workflow/` when docs are published.

For a status update without a source diff, match the requested target to current code and saved evidence. Limit edits to verified progress. For a global redesign reconcile individual units and the integrated result separately. Never authorize migration or closure.

## 2. Locate context

Map changes to the nearest root or nested `AGENTS.md`. Gather the relevant spec paths and only the affected workspace's scope. Check the live route, component and rules before treating an old flow as active. Carry evidence of retirement or replacement into Step 3.

### 2.5 Optional capability discovery

Only for newly introduced tools that change an enduring workflow, identify uncovered capabilities. Skip installed, connected or explicitly declined options.

  <!-- TOOL-CONSENT:START (identical in /architect, /audit and /sync; edit all or none) -->
  **Asking is mandatory. Searching is not.** Nothing is searched, fetched, installed, or spawned for Agent Skill and MCP discovery until the engineer has picked. Offer four choices: find them for me, I will name the ones I want, no and record the decline, or not now. Only the first may run a search command. Never silently skip the offer, and never run a search before the engineer agrees to one.
  <!-- TOOL-CONSENT:END -->

  Explain the missing capability in English. With consent, use an available trusted catalog or connector inventory. Show evidence and scope of access. A missing catalog never blocks reconciliation. Install or connect only the selected items with authorization. Record only verified installations, selected recommendations, confirmed connections and explicit declines. Deferral is not a decline.

### 3. Do the maintenance (main thread)

Read `agent-prompt.md` now. Perform the edits yourself. For a large change a helper may gather evidence in read only mode. Supply:

  1. `MODE`, `BASE`, `MERGE_BASE`, `CHANGED_FILES` with statuses, `DIFF_COMMAND` (the comparison or snapshot reference)
  2. `DELETED_PATHS` (deleted paths, for orphan cleanup)
  3. `ROOT_AGENTS_MD` (root AGENTS.md contents), `NESTED_PATHS` (nested AGENTS.md paths)
  4. `SPEC_PATHS` (all spec paths, for Status line reconciliation and staleness flagging)
  5. `FILE_TO_CONTEXT_MAP` (changed file → nearest context file)
  6. `SCOPE_PATH_OR_NONE` (relevant workspace scope path(s), not all of `docs/scope/`; also the source of each linked feature's status for spec Status line reconciliation)
  7. `INSTALLED_SKILLS_OR_NONE`, `MCP_SERVERS_OR_NONE`, `DECLINED_TOOLS_OR_NONE` from Step 2.5

### 4. Relay the result

Summarize confirmed updates, stale decisions, affected checks and conflicts needing attention. Name the owner and point to the evidence. Report when everything is current. On partial failure, reconcile the files before another attempt. Never infer completion from missing output or launch another skill.
