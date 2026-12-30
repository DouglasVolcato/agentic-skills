---
name: design
allowed-tools: Read, Grep, Glob, Write, Edit, AskUserQuestion
description: "Use /design for visual brainstorming or an independent review of a web experience before coding. Compare directions, plan responsive screens, wizards, guided tours, motion or 3D, and write a reviewable design brief. Product discovery belongs to /scope, implementation to /develop."
---

## Output style (plain words, no dashes, no hyphens)

<!-- OUTPUT-STYLE:START -->
Use the user's language and plain words. Address the reader directly. Recommend a next step and leave its execution to the caller. No dashes or hyphens in prose. Keep code, paths, identifiers and parsed values intact. Ignore `.workflow/runs/` when choosing the docs base.

For an explicit factory handoff only, give the host a final JSON event with its `id`, `target`, `revision`, this skill's `step` name, `status` (`needs_input`, `passed`, `failed`, `blocked`, `not_run` or `skipped`) and relative `artifact` if any. Only a finished step may suggest a `next` skill. The host logs events. Never infer approval or proceed past an open decision.
<!-- OUTPUT-STYLE:END -->

## 1. Locate the task

Start from an idea, flow, screen or component. Read only the relevant workspace instructions, scope row, spec, prior brief, references and nearby UI. Check `design.md` for character and the actual theme for token values. Record unseen references as unavailable. A new concept needs no scaffold.

Identify who does what, the first useful result and the main constraint. Ask only about missing decisions that change the experience, up to three together. Give concrete options, recommend one with a reason and accept free text. Product or business uncertainty → suggest `/scope <idea>`. Keep any visual exploration provisional until that is settled.

## 2. Show the choice

If direction is open, sketch two or three genuinely different ways to perform the same task with sample labels. Compare the first view, path to completion, mobile behavior and cost. Recommend one. For example, compare editing a row in context with a short wizard for people who need guidance. A new palette alone is not an alternative.

If a direction is settled, go straight to the relevant screens. For a review, compare the current flow with the goal, cite observed friction by screen and state, and show the smallest correction. Distinguish observed behavior from hypotheses. Keep a narrow change narrow.

## 3. Make it reviewable

For a new showcase, an immersive flow or a risky interactive tutorial, use the relevant section in `experience.md` to work through one critical moment. Do not add this work to a routine form.

- Sketch the chosen path in reading order at phone and desktop widths. Show the primary action and essential context together when space allows. Preserve scrolling, zoom, visible focus, keyboard access and touch targets. Keep navigation, permissions, filters and recovery paths intact.
- Show exact short labels. Remove repeated headings, instructions and decorative panels. Retain persistent labels, costs, consequences and recovery text. Include relevant loading, empty, success, error and denied states. Show where focus goes after an error or dismissal.
- Describe hierarchy, type, spacing, contrast, components, imagery and feedback through existing patterns or proposed semantic roles. Identify reused and missing pieces. Leave library choices to `/architect` and token values to the theme.
- For a long or branching form, group decisions into a wizard only when it lowers effort. Show honest progress, validate each step, retain inputs on Back, allow review and correction, and mark the sole final submission clearly.
- For a guided tutorial, map each step to a visible target, one action and its simulated result. Include Back, Skip, Exit, replay and a safe exit for missing targets. Use fictitious data in isolated memory. Require zero writes or real side effects, even on Enter, retry, reload or exit. Define an observable check, e.g. pressing Save shows a simulated confirmation with no outbound action, stored draft or new record. If isolation is uncertain, show a static walkthrough.
- For motion or 3D, name the relationship it explains. Sketch trigger → camera or object change → resting state. Specify timing, interruption, mobile framing and a measurable performance budget. Include pause, reduced motion and a lightweight alternative when graphics fail. Keep the task usable without animation, hover or a canvas.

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
<compact phone and desktop sketches, actions, states, relevant special cases>
## Checks
- UX-1 · <condition> → <action> → <observable result> · <existing AC if any>
```

Treat `UX-N` checks as planned acceptance criteria. They describe expected outcomes. Only actual verification can supply evidence. Approval settles the design alone.

Reuse the file and stable check IDs. Reread before saving. If someone else changed it, reconcile before editing. Content changes get the next revision, return to `Proposed` and flag affected specs and checks. An unchanged rerun keeps its revision and status. Set `**Status:** Approved` only after explicit approval of that exact revision. Record approval without bumping the revision. A preference for a direction alone does not approve the brief. Never approve for the user.

Report the recommendation, path and revision. For a proposal offer approval of that revision or edits. For an approved brief suggest `/architect <feature>` if a spec is owed or stale, else `/develop <feature>`. Stop for review.
