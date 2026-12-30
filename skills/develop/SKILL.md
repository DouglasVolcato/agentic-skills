---
name: develop
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Use /develop to implement a web screen, component, API, service or data change. Apply the relevant spec, approved design brief and project conventions. Build and inspect the change, then update progress and report any missing decision."
---

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use the user's language and plain words. No dashes or hyphens in prose. Keep code and identifiers intact. Recommend one next step or ask the pending question and stop. Ignore `.workflow/runs/` when selecting the docs base.

Only for a factory handoff, return a final JSON event with host `id`, `target`, `revision`, skill `step`, known `mode` for scope, check or document, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Use an opaque host `question_id` for decisions. Include relative `artifact`, `evidence` paths and prior event IDs in `depends_on` when available. Only finished work may suggest `next` with applicable `next_mode`. Only the host logs or records explicit approval.
<!-- OUTPUT-STYLE:END -->

## What this skill does

Build the agreed UI, logic or both. Follow the spec and project conventions. Route unresolved decisions through Step 0.

## Asks vs acts

Infer from decisions and code. Ask only about a real gap. Never ask again about an approved source, visual direction or business rule.

## Artifact ownership

- Writes app code, the real theme and shared `design.md` when relevant. Leave the design brief to `/design`.
- In the existing scope only update progress, milestones, the build box and pointers. Never tick verification or test boxes. Leave later checks to `/check verify` and `/test`. Only mark `done` at the engineer's direction after self check, showing any skipped steps or unratified decision.
- Never writes spec content or deliberates a decision (flags the need, defers to `/architect`); never restructures root `AGENTS.md` (that's `/audit`); new area conventions go via `/sync` afterwards. **One narrow exception:** on `Build now, record it as an assumed spec` (Step 0), `/develop` may *create* a spec, but only in `Status: Assumed`, and only the assumption record fields (owed decision, assumption built on, authorized by, code area, requirements seeds). It never writes rationale and never advances an `Assumed` spec past that state; `/architect` owns clearing it. This is the only spec `/develop` creates.
- In an existing spec, tick verified `## Build plan` tasks and update the `**Status**:` line (umbrella decisions use the index). Advance `Proposed` to `In Progress` when building, then `Accepted` when the feature is marked `done`. Reread before editing. Preserve `Assumed` through completion and flag unexpected status without overwriting.
- Artifact base: `docs/` by default, `.workflow/` if `docs/` is a published docs site. Read from whichever exists (paths here assume `docs/`).
- Shared scope: read it again right before ticking, edit only the specific checkbox, status, or pointer line (never rewrite the file); feature not as expected (already `done`, reworked) → flag, don't overwrite.

---

## Portability (any OS, any agent)

Use available cross platform tools. Paths to bundled guides resolve from this skill. Build inline. Steps 2.5 and 2.6 may delegate read only exploration or research where available. Present choices in text when no question picker exists.

## Execution

### Before any UI work, including a resumed build

Read the target's design brief when linked by request, scope or spec, or present for this task. Follow project conventions, else check `docs/design/<slug>.md` or `.workflow/design/<slug>.md`. In a monorepo use `design/<workspace>/<slug>.md` or `design/_root/<slug>.md` under that base. No applicable brief → keep the normal spec gate.

A brief needs `**Status:** Approved` and a matching `**Revision:** vN`. Missing brief link target, proposal, stale revision or unresolved visual choice → stop before writes and point to `/design <feature>`. Never approve or edit a brief. For UI requiring a spec, check that `## Decision` references that exact path and revision, with applicable `UX-N` checks covered by ACs. Missing or conflicting spec → stop for `/architect <feature>`. Neither gap can be bypassed through the spec options.

### Before you build: the project must already exist (except the scaffold task)

For a scaffold task, follow the agreed `## Proposed stack`. Use its setup process, install only what the first slice needs and confirm it runs. Keep any repository created by an initializer. Defer other dependencies to the tasks using them.

Otherwise work in the existing project. A static site can have source files without a package manifest. If there is no source or scaffold, point to the stack decision and scaffold task first.

### Before you build: freshness & collaboration (don't build on stale state or over a teammate)

For collaboration, inspect local changes and compare with the project's actual base branch when available. Refresh remote refs only if permitted. Skip remote comparisons offline. Preserve unrelated work.

Surface stale branches, overlapping edits or signs of another contributor working on an active feature. If work might collide, confirm how to proceed before touching that area. Keep independent work moving.

**Git integration:** if the nearest `AGENTS.md` `## Git` says `integration: on`, read `flow/git.md` and follow it (branch before building, commit as milestones land); absent or `off` → do no active git.

### Step 0: The spec gate

Apply the input coverage test before building.

> **Enumerate every value this build must produce, compute, or display (from the acceptance criteria and the spec's design). For each, does the spec name where it comes from (an input, a DB column, a derivation from a named value, a prior decision)? Any required value with no named source is an owed decision.**

If any source is unnamed, stop and route to the gate (`/architect`, or record an `Assumed` spec; `/develop` implements decisions, it doesn't make them). A decision is also owed when you'd have to invent:

- **A provider, library, integration, data model, or cross cutting pattern** (e.g. auth provider, DB/ORM, caching strategy).
- **A whole UI page or screen** needs a page spec covering behavior, composition, components and assets. Use its linked brief or agreed design source. A new system can be defined in the spec before `design.md` exists.
- **A feature's behavior** (search, a wizard: "what exactly should it do?" is open; `/architect` asks those questions). Owed unless a spec defines it.

A local detail is a choice among options the spec already permits. A small fix, a copy tweak or a component matching existing conventions may need no new spec. Choosing a timezone for an acceptance criterion is a data source decision. If unsure, flag it.

Read only this feature's scope, governing spec (umbrella index and relevant child if split) and applicable brief.

**Check, in order:**
1. **Locate this feature's scope file (only that one).** Monorepo → `docs/scope/<workspace>/` for the task's package. Pick the file (`scope.md`, or the matching `<epic>.md` in a split) from the At a glance table alone; read just this feature's section. `needs a decision` with no spec pointer yet → decision owed and missing. Malformed → flag and ask, don't guess.
2. **Open the governing spec via the feature's `spec` pointer**, reading only its build spec sections as defined in the build flow (`flow/build.md`), Step 2 item 1. Found → it's the spec; proceed. No pointer and no linked spec → targeted look in `docs/specs/<workspace>/` for one matching this feature's scope, never a blanket read.
3. The **nearest** `AGENTS.md` (workspace/area) may already capture the decision, synced from an earlier feature (e.g. "the auth provider is already chosen") → proceed without a new spec.

Missing decision → name it and offer these options in the user's language with free text.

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
to deliberate and ratify it. Until then it stays flagged as an owed decision; it does not block marking the feature `done`.
```

If a scope row exists, point its `spec` line at the file. Keep the ratification reminder through completion.

On `Architect it first`, suggest `/architect <feature>: <the specific decision to settle>` and stop.

No decision owed (pure implementation) → skip the question, proceed.

### Build flow (Steps 1-4)

Once the gate clears (no decision owed, or the engineer chose `No, not needed` / `Build now, record it as an assumed spec`), read `flow/build.md` and follow its Steps 1-4: classify the track, load the decision and conventions, explore, optional doc check, build, then update the scope and report. Do not read `flow/build.md` when the gate ends the run (`Architect it first`, no build).

---

## Reference files

- Build flow after the gate (Steps 1-4): `flow/build.md`
- UI build track: `ui-guide.md`
- Logical build track: `logical-guide.md`
- Accessibility checklist (UI track, Phase 5): `checklist.md`
- Project design system (UI track): `./design.md`
