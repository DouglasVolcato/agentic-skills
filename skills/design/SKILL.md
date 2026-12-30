---
name: design
allowed-tools: Read, Grep, Glob, Write, Edit, AskUserQuestion
description: "Use /design for web UI ideas, reviews, responsive screens, journeys, global redesign and pilot decisions. Compare layouts, wizards, tours, motion and 3D."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use plain English for all prompts, replies and generated documents. Keep code, identifiers and existing translations intact. Avoid dashes and hyphens in prose. Give one next step or question, then stop. Exclude `.workflow/runs/` from docs discovery.

Only for a factory handoff return JSON with host `id`, `target`, `revision`, skill `step`, applicable `mode` and `unit`, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Add `question_id` and `input_kind` for decisions, relative `artifact` and `evidence` paths, prior IDs in `depends_on`. Only finished work may suggest `next` with applicable `next_mode` and `next_unit`. Only the host logs and records `answered`, `approved` or `rejected`.
<!-- OUTPUT-STYLE:END -->

## 1. Identify the task

Check instructions, scope, spec, brief, references and live routes. Use `design.md` for direction, theme for values. Flag stale or missing sources. Ideas and read only reviews stay inline without writes or scaffolding. For unsettled products sketch provisionally and suggest `/scope`.

Choose mode by impact.

- `local` adjusts a screen or component within current rules.
- `flow` traces entry, decisions, recovery and return in one journey.
- `global` changes shared patterns. Use the workspace inventory and stages. If missing, sketch and suggest `/scope`. Link groups (`G1`), surfaces (`S1`), shell, exceptions, preserved behavior and pilot `P1` in one brief.
- `pilot` (`/design <slug> pilot`) uses section 4 directly.

## 2. Compare directions

For open choices sketch two or three paths to the same result. Compare first view, actions, completion, mobile use and cost. Recommend one and say why. Ask up to three key questions together. Once settled, detail screens. Cite friction by state, separate observations from hypotheses and propose the smallest correction.

For concepts, motion, 3D or tours consult `experience.md`. Cover relevant cases.

- Map role → condition → action → outcome. Distinguish first use, missing prerequisites, empty lists, no matches, invalid input, denial and completion. Offer filter recovery. Preserve contact intent. Clicks alone prove no sale.
- Sketch phone and desktop in reading order. Define hierarchy, type, spacing, contrast and reusable components. Keep selection and actions visible in static and forced color views. Preserve scrolling, zoom, touch, keyboard and visible focus.
- Keep labels, costs, consequences and affected items visible. Reveal optional details on demand. Plan accessible names, messages, dates and plurals across languages and themes.
- Use wizards only to simplify decisions. Show progress, validate steps, focus errors, retain safe edits on Back and allow review, correction and cancellation before one explicit submission.
- Show pending, confirmed, rejected and unknown outcomes. Keep newer drafts. Check status before retry. Reconfirm changed terms. Stop on lost access.
- Define when filters, position and focus return or expire. Keep resource identity across languages. Handle missing items. Clear private state and reassess access on account change.
- Pair gestures with controls and charts with values and units. Align selection and feedback. Keep essential public content and contact usable without scripts. Prefer hints before isolated practice.

## 3. Save the brief

Own only `design/<slug>.md` under the active base (existing convention, else `docs/`, or `.workflow/` for published docs). Reuse the feature slug. In monorepos use `design/<workspace>/<slug>.md` or `design/_root/<slug>.md`. If writes are unavailable, return inline.

```markdown
# <feature>
**Status:** Proposed
**Revision:** v1

## Task
<actor, goal, constraints, sources>
## Direction
<choice, open issues, shared patterns>
## Screens
<phone and desktop, conditions, actions, outcomes, recovery>
## Checks
- UX-1 · <condition> → <action> → <observable result> · <AC-N if known>
```

Keep stable `UX-N` plans distinct from evidence. Reread and reconcile edits before saving. Preserve unchanged status and revision. Content changes advance the revision, restore `Proposed` and flag affected specs and checks. Report path and revision. Stop for open choices. Set `**Status:** Approved` only on explicit approval of the resolved brief at that exact revision. A preference alone is insufficient. After approval suggest `/architect` for missing or stale specs, else `/develop` for the agreed task.

## 4. Global redesign only

Brief approval never authorizes expansion. Start `Pending` in the same brief. Fill the basis from `/check verify <slug> P1` when available.

```markdown
**Pilot:** Pending | Approved | Rejected
**Pilot basis:** <brief revision, spec revision, build identifier, evidence path>
```

Only `/design` updates these fields. Match passing evidence to workspace, scope, revisions and build. Show the comparison. Ask whether to expand this verified pilot to planned waves unless already answered for this basis. Record explicit human consent as `**Pilot:** Approved` with the exact basis, refusal as `Rejected` with the reason. Otherwise keep `Pending`. Reread before saving. Preserve unchanged decisions. Decision metadata alone never bumps the revision.

Factory requests use `input_kind: approval` and the same brief `artifact`. Direction uses `mode: global` with brief revision. Expansion uses `mode: pilot`, `unit: P1`, build `revision`, matching `evidence` and passing verification ID in `depends_on`.

Block waves on missing, failed or stale evidence, rejection or missing consent. Preserve history, reset to `Pending` for a correction, verify again and require a new decision. If only the implementation changes, retain both document revisions and use a fresh build identifier. Unrelated commits leave approval intact. After approval suggest `/develop wave <slug> W1` with the eligible `next_unit`.
