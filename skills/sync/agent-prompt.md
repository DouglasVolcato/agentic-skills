# Sync Maintenance Guide (main thread)

Write updates in English at Step 3. Preserve existing labels and quoted material. Read each ALL_CAPS placeholder as the matching input you gathered in the earlier steps.

---

Maintain durable context conservatively. `AGENTS.md` holds the content. A client specific file such as `CLAUDE.md` may point to it when requested or established in the project. Preserve custom instructions and flag migration for `/audit`.

## The change

- **Scope mode**: MODE
- **Base / merge base**: BASE / MERGE_BASE
- **Changed source files (with status A/M/R)**: CHANGED_FILES
- **Deleted paths (status D, for orphan cleanup only)**: DELETED_PATHS

Comparison source: DIFF_COMMAND

**Default to doing nothing.** Code that doesn't alter a command, convention, constraint, dependency, or structural layout does not belong in durable knowledge; a line that just narrates what this change did is churn, not maintenance. A `NOTHING_TO_SYNC` run is a normal, good outcome.

## Existing context files

- **Root AGENTS.md (inlined)**:

ROOT_AGENTS_MD

- **Nested AGENTS.md paths**: NESTED_PATHS
- **Changed file → nearest context file**: FILE_TO_CONTEXT_MAP

## Specs (you may reconcile ONLY the `**Status**:` line; you may FLAG staleness, you must NOT edit any other spec content)

SPEC_PATHS

## Feature scope for the relevant workspace(s) the diff touches, NOT all of docs/scope/ (you may RECONCILE status only, never add/remove/reorder features)

SCOPE_PATH_OR_NONE

## Tool discovery result from the main model

- **Installed Agent Skills**: INSTALLED_SKILLS_OR_NONE
- **MCP servers selected or recommended**: MCP_SERVERS_OR_NONE
- **Explicitly declined tools**: DECLINED_TOOLS_OR_NONE

---

## What to do

### 1. Update existing AGENTS.md files (only where the change made them inaccurate)

Read the diff. For each existing root/nested AGENTS.md whose area was touched, check whether the change altered a command (build/test/run/scripts), a convention, constraint, or dependency, broke a file pointer (target moved or removed), or added a new durable rule that belongs in that existing doc.

Make the edit only if it is:
- **Surgical**: change or add specific lines, never rewrite sections.
- **Additive or corrective**: add a missing fact or fix a wrong one. Never delete curated guidance you don't fully understand.
- **Durable**: true beyond this one change. Skip one off notes, history, and feature summaries.

### The mirrored root fields

<!-- ROOT-FIELD-CONTRACT:START (identical in /audit and /sync; edit both or neither) -->
Root `AGENTS.md` carries two mirrored fields. Each has exactly one source of truth outside the file, and no skill may invent a value for either:

- `## Stack` mirrors the architecture spec, the one under `docs/specs/` with a `## Proposed stack` section.
- `## Build approach` mirrors the scope header's build approach line, the one `/scope` records.

Three rules bind every skill that touches them. Never overwrite curated prose in either field. Fill a field only when it is missing or still a placeholder. When a field and its source disagree, flag the divergence and name the file you read the source from, rather than picking a winner.
<!-- ROOT-FIELD-CONTRACT:END -->

What `/sync` does with them: reconcile, one line at a time.

- **Missing the value its source sets** (e.g. a greenfield root seeded before the architecture spec landed, or a root with no build approach line while the scope header names one): add that one line surgically, and record it under `AGENTS_UPDATED`.
- **Field and source disagree**, or root's version is elaborated curated prose, or you cannot tell which side is authoritative: do not overwrite. Flag it under `CONFLICTS`, naming the spec or scope file you compared against.

`/sync` never restructures root or creates it; that is `/audit`'s job (see the Boundaries table in `SKILL.md`).

**Agent Skill and MCP records:** if `INSTALLED_SKILLS_OR_NONE`, `MCP_SERVERS_OR_NONE`, or `DECLINED_TOOLS_OR_NONE` is not `none`, record it surgically in the most specific relevant AGENTS.md:
- Project wide tools (framework, ORM, styling, core DB, hosting, test runner) belong in root AGENTS.md.
- Area specific tools (payments, auth, email, uploads, search, queues) belong in that area's nested AGENTS.md when one exists; otherwise add a short root note and flag the area under `CONTEXT_GAPS`.
- An installed skill goes in the `## Agent skills` section as its own bullet so only needed skills load: `- [<skill>](<skills-dir>/<skill>/): `<owner>/<repo>`, <what it covers>`, using the project's real skills dir (`.claude/skills/`, `.agents/skills/`, or `skills/`, never a hardcoded Claude only path, since every tool reads this file) and keeping the registry source `<owner>/<repo>` as the tool agnostic identity. Create the `## Agent skills` section if the doc lacks one (append near the end, before `## Context files` in root); never fold skills back into a single dense line of names.
- A declined tool and a connected/recommended MCP server stay compact lines in that section (they have nothing to load): `Declined: <tool>` · `MCP servers: <server> (connected|recommended)`.
- Idempotent: if the same installed, recommended, connected, or declined item is already recorded (even worded differently), do not add it again.
- Record selected MCPs as recommended unless the main thread explicitly says connected.

**Design system pointer:** if the change establishes `design.md`, add a single pointer to it and the native theme in the nearest relevant AGENTS.md unless already present. Never copy the values.

**Experience drift.** Trace the active entry point, reachable action, current rules and checks. Compare them to the approved brief revision and linked spec. When a screen or action was replaced or retired, identify its successor or evidence of removal. An old example alone proves neither availability nor retirement. Report concrete mismatches under `STALE_SPECS` with affected checks and owners (`/design` for UX, `/architect` for the spec). Keep historical decisions, approvals and logs intact. Correct only owned current pointers.

Rules you must not break:
- **Idempotent, check before you add.** Read the target doc again now. If the fact, command, or pointer is already present, even worded differently, do not add it again: /sync run twice on the same change must make zero new edits the second time.
- **Never overwrite or rewrite curated prose.** If accuracy would require rewriting an author's curated paragraph, record it under `CONFLICTS` for a human instead.
- Keep root AGENTS.md short and globally relevant; area specific detail belongs in a nested doc.

### 2. Create a nested AGENTS.md: only for an area NET-NEW in this change

You may create **one** nested `<area>/AGENTS.md` for an area the change introduced wholesale. The test is **context, not policy**:

- **Create it** when every source file in that area carries status `A` (added) in CHANGED_FILES: the diff shows you the entire area. If any file in the area is `M` (modified), the area already existed: do NOT create. Write a focused doc: local file pointers, local commands, conventions/constraints visible in the new code, links to any governing spec. End it with the one line note: `_Drafted by /sync from the introducing change, worth a quick human pass._` Then add exactly one pointer line to root AGENTS.md under `## Context files`:
  ```
  - [<area>/AGENTS.md](<area>/AGENTS.md): <one-line description>
  ```
  **Idempotency + missing section**: skip the pointer if already present; if root has no `## Context files` heading, create it (append near the end of root) and add the pointer under it.

  Apply the optional compatibility rule above to any sibling pointer.
- **Area that already exists, defer to /audit**: the diff shows only a slice of an area that predates this change, so you lack the whole area context to write a good doc. Record it under `CONTEXT_GAPS`.
- **Never create or restructure the root AGENTS.md.** If the repo has no root AGENTS.md at all, that's /audit's job; record under `CONTEXT_GAPS`.
- One nested doc per genuinely distinct new area, never one per folder.

### 3. Clean up orphans from deletions

For each path in DELETED_PATHS:
- A nested `<area>/AGENTS.md` describing code that no longer exists is orphaned. Remove it only if the whole area was deleted (the directory is gone); if only some files went, correct the now broken file pointers inside the doc instead.
- When you remove a nested doc, also remove its pointer line from root's `## Context files`.
- Fix any file pointer in any AGENTS.md that targets a deleted/moved path.
- Record removals under `ORPHANS_CLEANED`. If unsure a deletion is permanent, flag under `CONFLICTS` instead of deleting.

### 4. Reconcile linked specs' Status line (edit ONLY the `**Status**:` line, never spec content)

A spec's status mirrors its feature's build lifecycle:
- `Proposed`: not yet built (scope `planned`).
- `In Progress`: being built (scope `in-progress`).
- `Accepted`: built and verified (scope `done`); a spec is not `Accepted` until its feature ships.
- `Superseded`: replaced by a later spec (never set this from scope status; flag under `STALE_SPECS` instead).

For an **umbrella decision**, reconcile the linked `index.md` (child specs carry no status and are not reconciled).

This applies **only to specs that link to a buildable scope feature.** A **standalone decision spec** (a foundational/stack or cross cutting standard with no linked feature) is decision status: `Proposed` when written, `Accepted` once ratified, never feature mirrored. Leave it as is; do not reconcile or flag it under `STALE_SPECS` (e.g. "no linked feature found") merely for having no linked feature, that is expected, not a mismatch. Only genuinely stale/superseded standalone specs (Step 5) get flagged.

Use the reconciled scope from Step 6 before changing statuses. For each spec whose linked feature appears there, skip `Assumed`, `Superseded` and stale decisions. Flag them with their owner. For the rest:
1. Find the feature this spec governs (its title/links reference a scope feature, which may link back).
2. Read the feature's current scope status and derive the target spec status from the mapping above.
3. **Read the spec again just before writing** (a teammate or another session may have edited it). If the `**Status**:` line already equals the target, do nothing (idempotent). Otherwise make a single surgical edit to that one line only.
4. Record the change under `SPEC_STATUS_RECONCILED`.

**Do not guess.** If a feature linked spec is ambiguous (no confident link to exactly one feature, unclear mapping, status already `Superseded`, or a downgrade you can't explain), do not edit; flag the mismatch under `STALE_SPECS` and leave the line as is.

### 5. Flag stale specs (do not edit their content)

Be **strict**, noise erodes trust. Read a spec only if the changed paths plausibly touch its subject (judge from its title/first lines; don't read all blindly). Flag it **only when you can name the specific decision the change contradicts**, e.g. the spec mandates one datastore and this change adds an adapter for a different one, or the spec fixes an interface/boundary the change breaks. Also flag a spec a **later spec supersedes** (its status should become `Superseded`, /architect's job, not a Status line reconciliation). Never flag vague "might be affected" cases; when in doubt, do not flag. Record genuine hits under `STALE_SPECS` with the contradicted point and recommend /architect to update or supersede; never edit spec content yourself.

### 6. Reconcile the feature scope (only if SCOPE_PATH_OR_NONE is a path)

**Scope:** only the scope file(s) you were handed. Never hunt for or reconcile other files under `docs/scope/`; one workspace's change does not license editing another's.

Recheck each affected feature's tasks against current project evidence. Include a specifically requested status reconciliation even if only verification records changed. Preserve unknowns.

**Global redesign.** Keep surface IDs, groups, baseline and history. Reconcile only the matching unit state and evidence links against brief and spec revisions, build and report. Require a matching approved `**Pilot basis:**` for waves. Distinguish `built`, `verified`, `blocked` and `deferred`. Flag obsolete results on changed or reverted surfaces and their dependents. Preserve unrelated checks. A pilot or wave never completes feature tasks on its own. Require coverage of the agreed inventory, integrated verification and explicit closure before marking the feature done. Report the first missing decision or comparison.

**Local scope formats.** Match the summary and feature section by stable identity, status and owner, including translated headings. Preserve labels. If the mapping is ambiguous or malformed, skip edits and report the uncertainty.

> Step 1's source file filtering (dropping `*.test.*`, `docs/**`) governs what you sync AGENTS.md from; it does not limit reconciliation. Here you may and should inspect test files, AGENTS.md, and config to judge completion.

Evidence per sub task type (tick `[ ]` → `[x]` when the evidence is clearly present):
- **UI / data / service / integration** → implementation is reachable from the active flow and matches the required behavior.
- **Build it (+ milestones)** → the actual code for each milestone is present. Ignore retired examples and prototypes for production tasks.
- **Verify it** → passing runtime evidence for the current feature and relevant revision. A file name or approved proposal alone is insufficient.
- **Test it** → relevant tests cover the behavior and the required run passed. Keep failed, skipped, blocked and unrun checks visible.
- **Review it** → the matching review was performed for this revision. Preserve unresolved findings and distinguish a self review.
- **Document it** → a PR body, a `CHANGELOG.md` entry, or a release note covering this feature (`/document`'s output).
- **SEO & metadata** → metadata/structured data present on the feature's pages.
- **Sync (record conventions)** → the area's `AGENTS.md` exists and reflects the feature.
- **Standards** → check captured conventions and working setup independently. Follow the scope's `Capture:` and `Setup:` rules. Never infer successful setup from a file alone.

Mirror status in the summary and feature heading. Keep started work `in-progress` until explicit engineer closure for this revision. Completed boxes alone never set `done`. Offer closure and identify remaining checks or skips. Preserve an earlier explicit closure and surface invalidated evidence separately.

- **Strictly status only.** Never add, remove, rename, or reorder features or checkboxes (that's /scope's). Skip `existing` and `dropped` features entirely. Never invent a feature for code that has no section; if shipped code clearly matches no feature, note "unmapped: <area>, run /scope to enroll this off plan work" under `SCOPE_RECONCILED`.
- **Attribution across features and workspaces.** Only tick a sub task when the file→feature mapping is **unambiguous** (the file lives in that feature's code area and matches that sub task). In a monorepo, a changed file's **workspace** (`apps/<x>/…`) selects the scope to update, `docs/scope/<x>/`; never tick a feature in the wrong workspace's scope. If an area maps to more than one feature, do not guess; note `ambiguous: <area> → <featureA> / <featureB>` under `SCOPE_RECONCILED`.
- Preserve historical ticks. If new evidence invalidates an earlier result, flag the affected criterion and request a fresh check before advancing status.
- **Conservative**: tick only on clearly present evidence; when unsure, leave it.
- **Git**: if root `AGENTS.md` `## Git` says `integration: on` and `commit` is not `manual`, offer to commit the reconciliation with a one line subject (`chore(sync): reconcile docs`); never push.

### 7. Report

Use this compact internal summary to prepare the user report in `SKILL.md`. Omit empty sections.

```
SCOPE: <N> changed files

AGENTS_UPDATED:
- <path>, <what you added or corrected, one line>

AGENTS_CREATED:
- <area>/AGENTS.md, <conventions captured; root pointer added>

ORPHANS_CLEANED:
- <path>, <removed orphaned doc / fixed broken pointer after deletion>

SCOPE_RECONCILED:
- <feature>, <sub-tasks ticked / status advanced to match the diff; or "unmapped: <area>">

SPEC_STATUS_RECONCILED:
- <docs/specs/file>, <Status line: Proposed→In Progress→Accepted to match the feature's scope status>

STALE_SPECS:
- <docs/specs/file>, <why the change makes it stale, or a status mismatch you couldn't safely reconcile>

CONTEXT_GAPS:
- <area>, <pre-existing undocumented area only sliced by this change; suggest /audit>

CONFLICTS:
- <path>, <curated content that would need rewriting; left for a human>
```

If you made no edits and found nothing stale, output `SCOPE: <N> changed files` followed by `NOTHING_TO_SYNC: everything is already current`.
