---
name: audit
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Run /audit after scaffolding or when project context is missing or stale. Trace live paths, map gaps before a global redesign or inspect an area such as /audit src/auth. Record durable conventions in AGENTS.md and preserve curated content."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## What this skill does

Map project context for later work. Use the established artifact base and workspace, including `.workflow/` in projects with published docs. Paths below illustrate `docs/`.

- Greenfield after a runnable scaffold: capture standards, tooling decisions and the scope's build approach. Reuse existing decisions.
- Brownfield, undocumented (code, no `AGENTS.md`): scan the whole project, write root `AGENTS.md` and nested `<area>/AGENTS.md` files, judging what is global (root) vs area specific (nested).
- Brownfield, partially documented: check existing root and nested docs against the whole codebase; add only what is missing (new global facts, nested docs for undocumented areas); never clobber curated content.

Does not create specs (/architect owns those), maintain files after changes (/sync owns that), or write the feature scope (/scope owns `docs/scope/`).

## Context file convention (AGENTS.md is canonical)

Write durable knowledge to root and relevant nested `AGENTS.md` files. A sibling `CLAUDE.md` is an optional compatibility pointer only when already used or explicitly requested. See `agent-prompt.md`. Preserve existing files. Ask before migrating legacy content or updating a document.

## Scope

Infer a global redesign inventory (e.g. `/audit global redesign <target>`) before considering area paths. Otherwise use Phase 3 for an area and preflight signals for the project. A legacy context requires permission to migrate.

## Acts vs asks

Phase 1 asks about unresolved coding standards and tooling. Phase 2 infers current conventions from evidence. Both offer optional skill and connector discovery. Phases 3 and 4 explore first. Present additions to existing files and any proposed Phase 4 nested files before applying them with permission.

## Artifact ownership

Create missing context at root or for an area with distinct conventions. For each nested document include one pointer in the parent's `## Context files`, e.g. `- [<area>/AGENTS.md](<area>/AGENTS.md) (<description>)`. Include the pointer in any proposed edits to existing files. Recheck before writing to protect concurrent work.

## Portability (any OS, any agent)

- Use available file and history tools. Treat shell snippets as examples. Missing history alone never decides whether a project is new.
- Bundled files live in this skill's folder: `agent-prompt.md`, the phase mode files (`modes/*.md`), and the pattern presets (`patterns/*.md`). Resolve the folder to an absolute path. Read the matching phase mode file when routing, then `agent-prompt.md` plus the SELECTED pattern preset at write time. Its ALL_CAPS placeholders (PHASE, AREA, ADDITIONAL_STANDARDS, MONOREPO_OR_NO, INSTALLED_SKILLS, DECLINED_TOOLS, and so on) are the inputs you gathered in pre-flight and the question rounds; apply each as you read.
- No interactive question support? Ask any multiple choice question as plain text with the same options.

## Execution

Keep questions and writing on the main thread. Read small areas directly. For a large scan a read only helper may return a compact map of active paths, stack, commands, conventions, risks and evidence. Verify the key links yourself. Read `agent-prompt.md` at write time. Only Phase 1 may need an explicitly chosen pattern preset.

### `Pre-flight` (main thread does this before anything else)

Gather several signals (a file count alone misleads: a scaffold inflates it, an unfamiliar language zeroes it):

1. Root `AGENTS.md` present → `ROOT_EXISTS`. Only legacy `CLAUDE.md` with substantive content → `ROOT_LEGACY`. Otherwise → `ROOT_MISSING`, including a pointer with no target.
2. Inspect actual sources and entry points, excluding generated, vendor and configuration files. Check manifests, tooling, workspace declarations, feature history when available and project specific directory structure.
3. Look for a stack decision under `docs/specs/` or a foundation step in `docs/scope/`. Record `WORKFLOW_SETUP` only for a new scaffold without live features. Historical setup docs alone cannot classify a mature codebase as new.
4. When mapping an existing feature, trace the active route or entry point to the current component, handler, permission rules and data source. Check flags, configuration and relevant tests. Separate reachable code, proposals, mocks and retired paths. Report uncertainty when a runtime condition cannot be established from source.

For a global redesign with an existing product, use `modes/redesign.md` here and return. For ordinary context work pick the first matching phase:

| Condition | Phase |
|---|---|
| Area path supplied | Phase 3 |
| `ROOT_EXISTS` or successful legacy migration | Phase 4 |
| `ROOT_MISSING` with `WORKFLOW_SETUP` or an empty project | Phase 1 |
| `ROOT_MISSING` with real feature code | Phase 2 |
| Unclear scaffold or history | Phase 0, ask |

Before new project capture, verify the scaffold and startup evidence. If missing, stop at the earliest gap. Suggest `/architect` for an undecided stack or `/develop scaffold` to create or verify the foundation.

Monorepo (`MONOREPO=yes`): write shared conventions at root and add a light stub per workspace from its manifest, linked from root. A full scan follows on `/audit <workspace>` or first build there. Give each workspace a context file at its root and link any deeper area files from it. If a nested file exists without a workspace root file, ask whether to move it up or keep it and add a parent. Apply the legacy migration rule when needed.

For a legacy root or area document, explain the exact migration and ask for permission. On approval copy the original content verbatim into a missing `AGENTS.md`, verify the copy, then replace the legacy file with the pointer. If both contain material, preserve both and surface any conflict. On refusal leave both untouched and report proposed gaps only. After a root migration use Phase 4 or resume the requested area.

### Route to the selected phase

Phase 0 (ambiguous) is handled inline below. For Phases 1 to 4, read only the matching mode file, then follow it:

- Phase 1 (greenfield setup) → `modes/greenfield.md`
- Phase 2 (whole-repo scan) → `modes/whole-repo.md`
- Phase 3 (area scan) → `modes/area.md`
- Phase 4 (gap-fill) → `modes/gapfill.md`

Do not read the other mode files. The greenfield and whole-repo modes additionally read `modes/tool-skills.md` for the Agent Skills / MCP sweep (skip it for area and gap-fill runs).

### Phase 0: Classify (only when `pre-flight` is ambiguous)

Ask once using a picker or plain text. Recommend one option based on the stronger signal and allow free text.
- question: "I can't tell if this is a new project or an existing codebase (<state why: e.g. 'a manifest exists but I see no source in a language I recognise', or 'files look like untouched scaffolding'>). Which is it?"
- header: "Project state"
- options: 1. `New project`, "I'll ask for your coding standards and seed the context." → Phase 1 (read the manifest/scaffold for the stack; still ask standards). 2. `Existing codebase`, "I'll scan what's here and document it." → Phase 2.

### After all phases

Verify actual changes. Report discoveries, writes, proposals and skips. A missing required file or unresolved choice leaves capture open. Respect refused or pending edits. For a scaffold use the capture handoff in `agent-prompt.md` even when current context needed no changes.

## Pattern presets

See `patterns/` for the four coding style presets used in Phase 1 (greenfield mode).

## Writing guide

See `agent-prompt.md` (the main thread reads it at write time; its per phase instructions and `AGENTS.md` templates).
