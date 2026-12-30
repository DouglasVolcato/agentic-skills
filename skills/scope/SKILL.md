---
name: scope
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Run /scope to explore web products, SaaS ideas or features, compare MVPs, plan a global redesign with a pilot and waves, or turn a chosen idea into a living plan. Add one feature or run with no argument to reconcile existing work."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## What this skill does

Help choose what to build and in what order. For each relevant profile, link a verifiable situation to the first useful action and observable completion. Carry these into intent and `Done when:` in `scope-template.md`. Keep each feature small with one entry command. `/architect` adds the spec and milestones.

## Asks vs acts

Infer what follows from the request. Ask only what changes the choice, up to four questions per round. Recommend an approach, build order, default workflow tier, exceptions and missing decisions. Reuse prior answers.

Never pick tools: no provider, library, ORM, host, or BaaS chosen or named; that is `/architect`'s job per feature in the spec. A feature implying a tool choice is exactly `Needs spec: yes`. Keep the scope tool agnostic so it doesn't rot.

## Decision panels (every user facing choice)

For open choices, compare two to four concrete options in English, recommend one with a reason and allow a custom answer. Use a picker when available or plain text. Never infer approval.

## Artifact ownership

`docs/scope/` is the feature scope, owned by this skill; `/architect` owns `docs/specs/`. Other skills find a feature by scanning `docs/scope/` for its row. Living document: `plan`, `replan`, `add` all edit in place (reconcile and append, never a new dated file). Writes nothing else: no specs, code, or `AGENTS.md`. `docs/scope/` holds scope files only; inventories, analyses, research docs live with the spec in its `rationale.md` (owned by `/architect`).

File shape:
- Small product: one file, `docs/scope/scope.md` (At a glance table + phase grouped sections + legend).
- Large product: epic split: `docs/scope/index.md` (At a glance table across epics + one line status rollup per epic, each linking its epic file) + one file per epic named by area (`docs/scope/auth.md`, …).
- Promote on demand: start single file; when `scope.md` outgrows a comfortable scan (roughly a dozen plus features across clearly distinct areas), rename to `index.md` (keep table + per epic rollup), move each area's sections into its own `<epic>.md`. Never split it early. Names semantic (`scope.md` / `index.md` / `<epic>.md`), never numbered.
- Keep every file coarse and small; a long epic file needs finer features and tighter intent, not a build task dump.

Status lifecycle (`/scope` sets initial status; the pipeline advances it):
- New features start `planned`. Brownfield: also enroll features that are already there as `existing` (complete) or `in-progress` (partial), the only other statuses `/scope` writes.
- `/develop` advances pipeline built work (`planned` → `in-progress` → `done`); `/sync` reconciles against the diff. A feature built on an **assumed decision** (its governing spec is `Assumed`, recorded by `/develop` when the engineer chose to build before deciding) carries an `assumed decision (spec NNNN)` note until `/architect` ratifies the decision; the note does not block `done`, it is decision debt that stays surfaced until ratified.
- `existing` predates the workflow. `done` records engineer closure. Keep any omitted checks explicit.
- `replan` may set a feature dropped from scope to `dropped`, never deletes rows; `dropped` keeps history, excluded from active counts and work; `/develop` and `/sync` skip it.

Workflow tier (one rigor dial per feature, `Prototype` · `Alpha` · `Beta` · `GA`): how much process a feature warrants. ONE project default (recommended once, plan Step 5b, recorded on the scope header `**Workflow:**` line) and a per feature override (a tag beside the heading, e.g. `· GA`, only when a feature differs from the default; no tag = inherit). What the tier drives:
- **Design time**: higher tier → more likely `Needs spec: yes`. `/architect` offers an independent critique, recommended at `GA` and `Beta`.
- **After `/develop`** (the verification tail): `Prototype` = nothing (rely on `/develop`'s own build time self check); `Alpha` = `/check verify`; `Beta` = `/check verify` + `/test`; `GA` = adds a fresh model `/check review` + `/document`.
- **When to offer completion**. Prototype after `/develop` and self check, Alpha after `/check verify`, Beta or GA after `/test`. Show outstanding review and documentation. Only mark `done` on an explicit decision for this revision.

Use the established workspace base. Default to `docs/` or use `.workflow/` if docs are published. Examples assume `docs/`.

Concurrency: shared across sessions and teammates. Read again immediately before writing; surgical edits only (append rows in order, reconcile changed cells, never rewrite the file); flag rather than clobber unexpected state; append with the next free numbers so adders don't collide.

## Reference files

- `scope-template.md`: format rules, At a glance table, per feature sections (heading + intent + Done when + checkbox tasks + pointer line), brownfield enrollment and epic split shapes, the `## /scope complete` report block. Read it when writing the scope and the report.

## Portability

Use available file and search capabilities. Work inline if optional helpers are unavailable. Keep discovery conversational.

## Execution

### Step 0: Infer intent & idea check

No subcommand. Check the target workspace's scope under the active artifact base. In order:
- Brainstorming, comparing ideas, an unclear product or feature, or no scope and no idea → follow `modes/explore.md` first. This includes requests for ideas within an existing product. Stop before planning until the engineer chooses a direction and wants to scope it.
- A global redesign or rollout across existing surfaces → `modes/redesign.md` (factory mode `redesign`, inferred from intent). Keep a single local UI change on the ordinary path.
- Scope exists + no argument (or running again, described as "reconcile / what's next") → replan behavior (`modes/replan.md`).
- One clearly named feature in an existing product → `modes/add.md`. Reuse an equivalent plan. For an untracked project asked to plan one feature, keep only that slice.
- New product or a larger slice → plan behavior below.

Ambiguous (a new slice vs a single feature): infer the most likely reading from scope, say which behavior you chose in the report; truly unclear → one line clarifying question.

### Step 1: Load the inferred behavior

After Step 0 read the matching mode. A targeted resume can redirect to the redesign guide.

- `modes/plan.md` for plan behavior (a new product or a larger slice).
- `modes/redesign.md` for a global redesign or its resumption. Follow its gates at every tier.
- `modes/replan.md` for replan behavior (scope exists and no argument).
- `modes/add.md` for add behavior (one named feature in an existing product, including its first tracked row).

After exploration, keep only the approved choice and experiment in the product introduction or feature intent. Use the chosen mode and `scope-template.md` for the write and report. If an experience decision remains open, suggest `/design <target>` before its spec. Keep the decision checkbox for `/architect`. End with the result to review and one next command. Never start it.
