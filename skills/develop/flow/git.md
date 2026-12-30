# Develop: git handling (read only when git integration is on)

Use this guide only with `integration: on` in the nearest `AGENTS.md` Git settings. Otherwise leave branch and commit operations to the engineer. If Git is unavailable, report the missing integration and continue independent work.

Read the setting: `integration`, `branch prefix` (default `feat/`), `commit` (`per-milestone` default, `end-of-build`, or `manual`). Local ops (branch, commit) are offers with a recommendation; **push and PR always confirm** (outward) and PR is `/document`'s job, not this skill's.

If integration is enabled but there is no repository, offer initialization. Stage only approved paths for this task. Never include unrelated files or secrets.

## Branch (before building, in the freshness & collaboration check)

- On the project's default branch, offer a feature branch such as `<prefix><feature-slug>`. Follow the project's branch policy and respect the engineer's choice.
- On a feature branch already → reuse it; do not create another.
- On resumption, verify the intended branch and any outstanding edits before an authorized switch.
- Use the change type for the prefix when it is not a feature (`fix/`, `refine/`), else the setting's default.

## Commit (as milestones land, per the `commit` setting)

- `per-milestone` (default) → when a milestone lands and its typecheck is green, **offer to commit** just that milestone's files.
- `end-of-build` → one commit when the build lands.
- `manual` → never commit; the engineer does.

Use a one line Conventional Commit subject with type, optional scope and imperative summary, e.g. `feat(auth): add session persistence`. Follow the project's attribution policy using only accurate identities. Commit only complete, checked work for this change. Never push here.

## Report

Add one line to the `/develop` summary: the branch you are on, and what you committed (`feat(auth): … · 3 commits`) or that commits are `manual`. If integration is off or absent, say nothing about git.
