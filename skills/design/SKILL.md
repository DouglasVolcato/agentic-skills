---
name: design
allowed-tools: Read, Grep, Glob, Write, Edit, AskUserQuestion
description: "Use /design for visual brainstorming or an independent review of a web experience before coding. Compare directions, plan responsive screens, wizards, guided tours, motion or 3D, and write a reviewable design brief. Product discovery belongs to /scope, implementation to /develop."
---

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use the user's language and plain words. No dashes or hyphens in prose. Keep code and identifiers intact. Recommend one next step or ask the pending question and stop. Ignore `.workflow/runs/` when selecting the docs base.

Only for a factory handoff, return a final JSON event with host `id`, `target`, `revision`, skill `step`, known `mode` for scope, check or document, and `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run`, `skipped`). Use an opaque host `question_id` for decisions. Include relative `artifact`, `evidence` paths and prior event IDs in `depends_on` when available. Only finished work may suggest `next` with applicable `next_mode`. Only the host logs or records explicit approval.
<!-- OUTPUT-STYLE:END -->

## 1. Locate the task

Start from an idea, flow, screen or component. For existing UI, check the active route and component against relevant instructions, spec, scope, brief and references. Use `design.md` for direction and the real theme for values. Flag stale or unavailable sources. A concept needs no scaffold.

Identify the first useful result and main constraint. Ask only about decisions that change the experience, up to three together. Recommend one concrete option with a reason and accept alternatives. For an unsettled product, suggest `/scope <idea>` and keep sketches provisional.

## 2. Show the choice

Open direction → sketch two or three distinct ways to perform the same task. Compare first view, actions, completion, mobile behavior and cost. Recommend one. Ask before detailing dependent screens. A palette change alone offers no new path.

Settled direction → go straight to relevant screens. For reviews, cite friction by screen and state, separate observation from hypothesis and propose the smallest correction.

## 3. Make it reviewable

Select only applicable cases. For a visual concept, motion, 3D or guided tutorial, use the matching section in `experience.md` for one critical moment.

- **Action**. Map role → observable condition → permitted action → outcome. Distinguish first use, missing prerequisite, empty list, no matches, invalid input, denied access and completion. Let people adjust filters or recognize they are done. Preserve contact intent to the destination. A click alone proves no sale.
- **Composition**. Sketch phone and desktop in reading order. Show selection and primary action with and without expressive effects, including forced colors. Specify hierarchy, type, spacing, contrast and components to reuse or add. Keep scrolling, zoom, visible focus, touch and keyboard access.
- **Content**. Keep labels short and persistent. Leave costs, consequences and affected items visible. Offer optional details on demand. Plan accessible names, dynamic messages, dates and plurals across supported languages. Preserve meaning in every theme.
- **Forms**. Use a wizard only when grouping decisions reduces effort. Show progress, validate each step, focus errors and preserve safe edits on Back. Offer review, correction, cancellation and one explicit submission.
- **Delayed effects**. Sketch pending, confirmed, rejected and unknown outcomes. Keep newer drafts. Offer a status check before retrying. If terms change, show the difference and ask again. If access expires, stop the action.
- **Continuity**. Specify which filters, position and focus return after detail or reload and what expires. Map a language change to the same resource. Provide a fallback for a missing item. On account change, discard prior private state and reassess access.
- **Equivalent controls**. Pair gestures with accessible actions and charts with values and units. Keep selection, text and feedback consistent. For public pages, preserve essential content and contact if scripts fail.
- **First use**. Try a clear screen, then a hint, then guided practice only as needed. Require zero real writes or side effects.
- **Motion or 3D**. State the purpose, performance budget, pause control and static alternative for reduced motion or unavailable graphics.

## 4. Save and stop

Own only the brief. Follow existing paths, else use `docs/design/<slug>.md` or `.workflow/design/<slug>.md` if docs are published. Reuse the feature slug. In a monorepo use `design/<workspace>/<slug>.md` or `design/_root/<slug>.md` under that base. For read only or unavailable writes return the brief inline. Never edit scope, specs, `design.md`, tokens or app code.

```markdown
# <feature>
**Status:** Proposed
**Revision:** v1

## Task
<actor, goal, constraints, source links>
## Direction
<recommendation, choice still open if any, reusable patterns>
## Screens
<phone and desktop sketches, roles, conditions, actions, outcomes and recovery>
## Checks
- UX-1 · <condition> → <action> → <observable result> · <existing AC if any>
```

Treat `UX-N` checks as planned acceptance criteria. Only verification supplies evidence. Approval settles the design alone.

Reuse the file and stable check IDs. Reread before saving. If someone else changed it, reconcile before editing. Content changes get the next revision, return to `Proposed` and flag affected specs and checks. An unchanged rerun keeps its revision and status. Set `**Status:** Approved` only after explicit approval of that exact revision. Record approval without bumping the revision. A preference for a direction alone does not approve the brief. Never approve for the user.

Report the recommendation, path and revision. With open alternatives ask for a choice and stop. Only offer or record approval when the current revision contains a resolved direction. After approval suggest `/architect <feature>` if a spec is owed or stale, else `/develop <feature>`. Stop for review.
