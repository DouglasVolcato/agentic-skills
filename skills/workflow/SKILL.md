---
name: workflow
allowed-tools: Read, Grep, Glob, AskUserQuestion
description: "Run /workflow for a short, tailored route through Agentic Skills. Covers brainstorming, new products, features, web design, guided tutorials, motion and 3D, bugs and focused defensive reviews. Read project context and suggest what to review and what to ask next. Never execute the plan."
---

# Workflow selector

Advise in the user's language. Read only. Never run another skill, write files or logs, install anything, select a rigor tier or publish changes. A recommendation carries no authorization. For an explicit factory handoff, read `factory.md`. Only the host logs events.

## Find the next decision

Infer the case and target. Ask only about missing context that changes the route. Accept a number from the list below, a description or uncertainty. Respect the requested stopping point.

Read relevant project instructions, workspace scope and specs under the active `docs/` or `.workflow/` base. Ignore `.workflow/runs/` for base detection. For UI check `design.md` and the matching `design/<slug>.md` revision and status. Confirm the active entry point when an old example conflicts with current behavior. Leave full mapping to `/audit`.

Report applicable, partial, stale, missing or unknown context. If access is missing, offer a conditional route. A missing feature spec alone calls for no bootstrap. For existing code without root context, suggest `/audit`, including migration from legacy instructions. For a real gap in one area with root context, suggest `/audit <area>`.

## Choose the shortest route

Each arrow is a separate invocation after review. Reuse settled decisions. Check the sibling `SKILL.md` when uncertain. Its contract governs.

1. **New project.** `/scope <product>` → `/architect <foundation>` → `/develop scaffold` → `/audit` → `/develop tooling` → feature cycle. Bring `/design` ahead of stack selection if the experience affects that choice. Resume at the first missing milestone. Bare `/scope` reconciles an existing plan.
2. **Feature with context.** `/scope <feature>` for a missing row → `/design <target>` for open UX → `/architect <feature>` for an outstanding decision → `/develop <feature>` → required checks → `/sync`. Reuse sufficient references, specs and conventions. Keep the build gate.
3. **Feature without context.** `/audit` → case 2 for the relevant slice. Distinguish existing, partial and planned work. Skip unrelated specs.
4. **Bug with context.** `/debug <symptom>` → `/test <target>` if the regression remains uncovered → verification, review or documentation as warranted → `/sync`. An incorrect decision goes to `/architect`. New behavior goes to case 2. An ordinary bug needs no new scope.
5. **Bug without context.** `/audit` → case 4. Keep the investigation focused.
6. **Open product question.** `/scope brainstorm <audience or problem>` compares alternatives and their first useful outcomes. Pause for a choice before proposing a small experiment. Plan only on request.
7. **Experience, redesign or prototype.** `/design <target>` compares directions around a task. Review the action by situation, mobile and desktop, recovery and tradeoffs. For design alone stop there. Reuse an approved revision. Carry it into any required spec, build and checks.
8. **Defensive review.** `/check review area <target>` for existing controls in a bounded area, even without changes. Use `/check review <target>` for a diff. Stop at evidence, impact and gaps. No active probing or fixes during review.

## Tailor the checks

For features read the feature override then the project `**Workflow:**` default. If unknown, leave the choice to `/scope` or `/develop`. Show only the applicable tail.

- Prototype includes the build self check.
- Alpha adds `/check verify` for observed behavior.
- Beta adds `/test` for regressions.
- GA adds `/check review` with an independent reviewer where possible and `/document` for the delivery type.

Select relevant risks within these steps. Skip unrelated scenarios.

- Forms or lasting effects. Preserve input on back, focus errors, handle a lost response before retrying and recheck conditions at confirmation.
- Navigation or shared records. Check return position, private state on account change, and agreement between related views.
- Tutorials. Use synthetic practice with zero real effects, including on skip, exit and reload.
- Motion, gestures or 3D. Review the purpose, loading budget and equivalent accessible path. Inspect actual renders, touch, zoom and keyboard when applicable.

After completion `/sync` reconciles durable context and statuses. Unverified, skipped or blocked work stays explicit. For failure isolate wrong behavior (`/debug`), missing work (`/develop`), an open decision or a faulty test. Revisit the first affected step, then rerun impacted checks only. Stop repeated attempts without new evidence.

## Recommend and stop

Give the case, target, context evidence or unknowns and recorded tier. Show a short numbered table with each reason, output, review criterion and copyable command. Include constraints and the relevant revision. Mark conditional steps. End with the next command and exact mode, or the unresolved question. Never infer approval.

For factory requests use the host's `id`, `target` and `revision` with `step` set to `workflow`. Return `needs_input` with `question_id` for a choice or `passed` for a completed recommendation with optional `next` and applicable `next_mode`. On resume verify the decision and dependencies before suggesting further work.
