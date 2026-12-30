---
name: workflow
allowed-tools: Read, Grep, Glob, AskUserQuestion
description: "Use /workflow to choose or resume the shortest route for an idea, new product, feature, bug, visual change, global redesign or defensive review. Account for context, shared UI, motion and 3D. Suggest the next command and what to review. Never execute the plan."
---

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

# Workflow selector

Use plain English for all prompts, replies and generated documents. Read only. Never run another skill, write files or logs, install anything, select a rigor tier or publish changes. A recommendation carries no authorization. For an explicit factory handoff, read `factory.md`. Only the host logs events.

## Find the next decision

Infer the case and target. Ask only about missing context that changes the route. Accept a number from the list below, a description or uncertainty. Respect the requested stopping point.

Read relevant project instructions, workspace scope and specs under the active `docs/` or `.workflow/` base. Ignore `.workflow/runs/` for base detection. For UI check `design.md` and the matching `design/<slug>.md` revision and status. Confirm the active entry point when an old example conflicts with current behavior. Leave full mapping to `/audit`.

Determine what is usable, missing, stale or unknown for this task. Follow links from project instructions and the README to equivalent plans and acceptance criteria. Missing access means a conditional route. Missing a standard file alone never proves a gap. For read only requests, stay inline and skip setup. If an established project lacks essential conventions, suggest `/audit` or `/audit <area>` for a local gap with root context. Keep the original request after mapping.

## Choose the shortest route

Each arrow is a separate invocation after review. Reuse settled decisions. Check the sibling `SKILL.md` when uncertain. Its contract governs.

1. **New system.** `/scope <product>` → `/architect <foundation>` → `/develop scaffold` → `/audit` → `/scope` to reconcile `Capture:` and `Setup:` → `/develop tooling` only if pending → feature cycle. Move `/design` earlier if UX changes the foundation. Check the first open task against active code before resuming.
2. **Feature with context.** Keep an existing row. For a missing row in a living plan use `/scope <feature>`. Without a plan, use a small `/scope <feature>` only if planning is needed. Then `/design` for open UX, `/architect` for missing decisions, `/develop`, relevant checks and `/sync`. Reuse approved sources.
3. **Feature without context.** Map necessary gaps with `/audit` then resume case 2 on the same target. No unrelated backlog.
4. **Bug with context.** `/debug <symptom>` → `/test` only for missing regression coverage → relevant checks → `/sync`. For diagnosis only, stop before edits. A new behavior follows case 2.
5. **Bug without context.** For a local reproducible failure begin with case 4 when evidence suffices. Otherwise `/audit` for the missing context, then return to the same bug.
6. **Unclear feature or product.** Identify the user, obstacle and desired result. If an existing workspace is unclear, ask one question that changes the route. `/scope brainstorm <problem>` compares options and pauses before an experiment or plan.
7. **Design.** Ideas or review only → `/design <target>` and stop. Open UX → compare directions and request approval of the resolved revision before building. A precise visual edit covered by the current design or conventions → `/develop <target>` with a focused visual check. A regression against established behavior → case 4. Resolve stale or conflicting decisions with their owner first.
8. **Defensive review.** `/check review area <target>` for existing controls in a bounded area, even without changes. Use `/check review <target>` for a diff. Stop at evidence, impact and gaps. No active probing or fixes during review.
9. **Global redesign.** A new direction or shared interaction affecting several groups takes the staged route below, even if the request names one shared shell. For ideas alone stay in case 7. A predetermined spacing fix alone needs no rollout.
10. **Technical refactor.** Map consumers and observable contracts. Use `/architect` for changed boundaries, `/develop` for bounded replacements and `/check verify` for equivalence before removing a working path. Keep visual changes separate unless requested.

## Global redesign

1. Reuse a current map or suggest `/audit global redesign <target>` for a read only inventory. Then `/scope global redesign <slug>` records one phased plan with baseline evidence, representative pilot and dependent waves.
2. `/design <slug>` compares directions and accessible alternatives, then pauses for approval of one brief revision. `/architect <slug>` defines shared rules, budgets, rollout boundaries and rollback. Resolve outstanding decisions before code.
3. `/develop pilot <slug>` builds an isolated sample. `/check verify <slug> P1` compares real behavior and visuals. On PASS suggest `/design <slug> pilot` for the explicit human decision to expand. Pending, rejected, unverified or stale pilot → stop migration. Correct only the affected layer and verify again.
4. After matching pilot approval suggest `/develop wave <slug> W1` for the first eligible unit, then `/check verify <slug> W1`. Substitute actual IDs. Resume existing work from the plan, build and evidence. Reconcile interruptions before retrying. Hold dependent waves after failure.
5. Finish with integrated `/check verify <slug>`, relevant `/test`, review, documentation and `/sync`. Keep rollout acceptance separate from explicit feature closure. Never trade away the pilot gate for a lower tier.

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

State the target and stopping point, what proves the current state, and the next command with its review criterion. For a longer route, add a compact numbered table of outputs and conditions. Name one unresolved decision instead of guessing. Keep the original constraint, revision and any required mode in the prompt. Never infer approval.

For factory requests use the host's `id`, `target` and `revision` with `step` set to `workflow`. Return `needs_input` with `question_id` and `input_kind` for a choice or `passed` for a completed recommendation with optional `next`, applicable `next_mode` and `next_unit`. For a wave include the pilot approval in `depends_on`. Check actual evidence and authority before resuming.
