---
name: workflow
allowed-tools: Read, Grep, Glob, AskUserQuestion
description: "Run /workflow for a short, tailored route through Agentic Skills. Covers brainstorming, new products, features, web design, guided tutorials, motion and 3D, bugs and focused defensive reviews. Read project context and suggest what to review and what to ask next. Never execute the plan."
---

# Workflow selector

Advise in the user's language. Read only. Never execute another skill, write files or logs, install tools, change settings, choose a rigor tier, commit, push or open a PR. A recommended step carries no authorization.

For an explicit factory request only, consult `factory.md`. The caller uses `scripts/run-log.mjs` to record or resume one target. Only the caller handles logging. Exclude `.workflow/runs/` when finding the artifact base. Report any pending choice and stop. When a machine event is requested, use the host's ID, target and revision with `step` set to `workflow`.

## 1. Identify the case

If the task is unclear, ask which situation fits. Group similar cases if the picker is small.

1. New project from scratch (greenfield).
2. New feature in a documented project.
3. New feature in an undocumented project (often legacy).
4. Bug fix in a documented project.
5. Bug fix in an undocumented project (often legacy).
6. Open question about a product, SaaS or feature.
7. Web experience, visual concept, redesign or prototype.
8. Focused defensive review of existing code.

Accept a number, a description or uncertainty about documentation. Use a picker where available or plain text. Ask only for missing context that changes the route. Without access, give a conditional plan and identify unknowns. Respect the requested stopping point, especially for exploration, design or review alone.

## 2. Check context, read only

If accessible, read the relevant root and nested `AGENTS.md`, legacy `CLAUDE.md`, and matching scope and specs under `docs/` or `.workflow/` in the target workspace. For UI also check `design.md` and any matching `design/<slug>.md` under that base, including its status and revision. Inspect a manifest or source layout only as needed to distinguish an existing codebase from a scaffold or empty project. Leave full mapping to `/audit`.

Classify context as present and applicable, partial/stale, absent, or unknown. A README alone is not equivalent to this plugin's durable context. A missing feature spec alone does not mean a whole project is undocumented. If a root context exists but the affected area lacks meaningful documentation, recommend targeted `/audit <area>` only when warranted; if root context is missing, recommend `/audit` (whole-repo bootstrap for existing code). A legacy CLAUDE.md without canonical AGENTS.md calls for `/audit`, which owns migration and permission handling. Do not assume absent documentation just because you cannot access the repository. If the observed context contradicts the selected scenario, explain and recommend the matching variant.

## 3. Choose the sequence

Read the relevant sibling `SKILL.md` if routing is uncertain. Its current contract takes precedence. Each arrow means a separate recommended invocation after review. Return to the owner for revisions and resume from the first affected step.

### Case 1: Greenfield

`/scope <product>` → `/architect <stack and architecture>` → `/develop scaffold` → `/audit` → `/develop tooling` → feature cycle → `/sync` after completed changes.

Scope determines the roadmap, foundations, build approach and recommended rigor. Decide the stack before scaffolding. Audit the resulting project before tooling. For unresolved UX, show `/design` explicitly before the UI foundation or page spec. If a visual choice changes the product or stack, explore it before the stack decision. Reuse that approval. For each feature, use case 2. Resume from completed milestones. Use bare `/scope` to reconcile and plan the next slice.

### Case 2: Feature, documented project

`/scope <feature>` if not enrolled → `/design <target>` for open UX choices → `/architect <feature>` for an outstanding decision → `/develop <feature>` → native rigor tail → `/sync`.

Skip scope enrollment if the row already exists, and skip architect if an adequate accepted decision/spec or existing conventions resolve the requirements; do not bypass develop's gate. If a relevant context gap exists, prepend targeted audit as described above. For a trivial change with clear requirements, do not create a redundant spec.

### Case 3: Feature, undocumented existing project

`/audit` → case 2 for the relevant slice.

Audit captures the actual architecture and conventions without redesigning the system. Brownfield scope distinguishes existing, in-progress and planned features. Avoid retroactive specs for unrelated features. If audit reveals the context is already adequate, continue with case 2.

### Case 4: Bug, documented project

`/debug <bug>` → `/test <target>` if a regression test is still needed → complementary `/check verify <target>` and/or `/check review <target>` as warranted by risk, existing workflow and native skill guidance → `/document pr` when warranted by the workflow/delivery → `/sync` around completion.

Debug reproduces, localizes, hypothesizes, tests, minimally fixes and verifies; it may write a failing then passing regression test inline. Do not duplicate the regression test if already covered. If the project has intentionally chosen a gate only test setup, honor `/test` and report the limitation. No full scope or new spec for an ordinary bug. If an incorrect architectural decision is the cause, route to `/architect` for the decision, then `/develop` if the new design requires implementation; rerun the relevant verification and regression steps. If the reported bug actually requests new behavior, use the feature route instead.

### Case 5: Bug, undocumented existing project

`/audit` → case 4 bug cycle. Do not require a product wide scope or retroactive specs just to fix a bug. For partially documented projects, audit only the area with the context gap when appropriate. Explain any emergency fast path as a deliberate exception, not the normal sequence.

### Case 6: Product exploration

When the problem or value is uncertain, suggest `/scope brainstorm <audience or problem>` even if there is no idea yet. Compare alternatives, the recommended MVP and a small experiment. Pause for the engineer to choose. If the experiment depends on UX, offer a concept via case 7 before technical work. Continue with a scope only when requested. Skip discovery for settled features.

### Case 7: Experience design

Use `/design <target>` for a concept, redesign or unresolved flow. Review the main task, mobile and desktop previews, recovery states and tradeoffs. For design alone stop there. In cases 1 to 3 insert this before the relevant UI spec or foundation when needed. Reuse an approved revision, existing direction or supplied reference. A copy change or matching component rarely needs a new concept. Design approval never replaces an owed technical decision.

Tailor the prompts to the task. If implementation is requested, carry these criteria into the spec, build and checks:

- A wizard preserves input on back, focuses errors and prevents duplicate submission.
- A guided tutorial highlights controls or simulates actions in memory. Require zero real writes, queued actions or external effects on completion, skip, exit and reload.
- For motion or 3D, identify the purpose, plan the scene and loading budget, and require equivalent controls with reduced motion and without graphics acceleration.
- Inspect actual renders, keyboard, zoom and touch where applicable. Missing runtime evidence stays unverified.

### Case 8: Focused defensive review

For a bounded area, even without a pending diff, suggest `/check review area <target>`. For a change use `/check review`. Request the expected controls, evidence, impact and gaps. Ask for the target if ambiguous. Stop at findings. A review alone calls for no implementation or active probing. If corrections are requested separately, route by cause and verify the allowed and denied cases with isolated fixtures.

## 4. Resolve validation dynamically

Do not impose GA or any other tier, overwrite a tier, or infer one from the word legacy alone. For features, read the feature override first, then project `**Workflow:**` default; if not recorded, let `/scope` recommend one or `/develop` infer it. If a tier is observed, show its actual tail. Otherwise say it will be determined by the native skill and show this mapping only as a conditional reference:

- Prototype: develop's build time self check; no separate mandatory verification tail.
- Alpha: `/check verify`.
- Beta: `/check verify` → `/test`.
- GA: `/check verify` → `/test` → `/check review` (fresh model where available) → `/document` (type appropriate to delivery, usually `pr`).

`/sync` is the separate closing maintenance skill, after a completed change around merge. It reconciles existing context, scope and spec statuses, not spec contents; if nothing needs syncing it reports that. Do not claim that `/develop` automatically runs the other skills; follow its recommendations and their own confirmation gates. Do not claim a bug must have a scope tier: debug has its own loop and regression requirement; use relevant existing tier/risk for complementary gates, not a fixed all bugs tail.

If the native skill reports a failed runtime check, return to `/debug` for wrong behavior or `/develop` for missing functionality; an unresolved decision goes to `/architect`. Failed tests require diagnosing the code versus the test, then rerunning the applicable gates. Review findings require appropriate fixes followed by impacted verification, tests and renewed review. Blocked or not run checks are not passes. Never recommend silently skipping user confirmations required by the underlying skills. No unbounded retry loop; surface persistent blockers.

## 5. Present the recommendation and stop

Return a compact result in the user's language:

- Case and target.
- Context status and evidence (or explicit unknowns), including applicable scope/spec and recorded rigor if present.
- A numbered table with columns for the step and reason, the output and its review criterion, and a copyable prompt beginning with the real `/skill` command. Include the target, constraints and prior artifact or decision. Mark conditional steps and why they apply. Use placeholders only for unknowns.
- Validation tail or native decision point; note any regression, review or document requirements relevant to this task.
- Next recommended command, ready to copy. Note what should be repeated per feature or after failed checks if relevant.

Example of one prompt for a known target: `/design first goal. Compare a short highlight with a practice session using fictional goals. Show the mobile and desktop exit paths. Keep real goals and sync queues untouched.`

Stop. Report only observed context. Leave each next invocation to the engineer or their authorized caller.
