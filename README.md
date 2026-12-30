# ![Agentic Skills](docs/agentic-skills.svg)

<p align="center">
  <strong>11 skills to help your coding agent plan features, design interfaces, fix bugs and verify changes.</strong>
</p>
<p align="center">
  <a href="#quick-start">Quick start</a> &nbsp;·&nbsp;
  <a href="#choose-a-workflow">Choose a workflow</a> &nbsp;·&nbsp;
  <a href="#all-11-skills">All 11 skills</a> &nbsp;·&nbsp;
  <a href="#installation">Installation</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Version 1.2.0</a>
</p>

## Quick start

**Give [`/workflow`](skills/workflow/SKILL.md) your goal.** It reads the project, suggests the shortest route and shows you which command to run next and what to review. Your files stay untouched until you choose a step that edits them.

```text
/workflow Add a status filter
to Orders. Keep it selected
when I go back to the list.
```

If the app already has a filter pattern, the next step may be `/develop`. If a decision is missing, expect a question like **“Should the filter also survive a page reload?”**

Already know the next step? Call that skill directly. In Codex, use `$workflow` or select the skill by name.

## Choose a workflow

Each command is a separate request. Reuse decisions that still apply and review the result before continuing.

| Your goal | Where to start and what comes next |
| :--- | :--- |
| **Explore an idea** | `/scope brainstorm repair tracking` compares options. Pick one experiment before planning. |
| **Build from scratch** | Plan with `/scope`, choose the foundation with `/architect`, then run `/develop scaffold` and `/audit`. Revisit `/scope` for any remaining setup. |
| **Add a feature** | `/workflow add saved filters` checks the current plan. Resolve open choices before `/develop`. |
| **Work without docs** | `/audit orders` maps the relevant code. Return to the original feature or bug with that context. |
| **Fix a bug** | `/debug duplicate orders` reproduces the failure and checks the fix. Add missing coverage with `/test`. |
| **Polish one screen** | `/develop apply the agreed spacing` makes a focused change. Check it on mobile and desktop. |
| **Simplify a flow** | `/design simplify checkout` compares screens, validation and recovery before you approve a design. |
| **Redesign the app** | `/workflow redesign all screens` plans a pilot. [Review it before expanding](#how-a-global-redesign-works). |
| **Refactor code** | `/workflow replace the date formatter` identifies affected callers. Verify equivalent behavior with `/check verify`. |
| **Review access** | `/check review area order history` reports which controls exist and what remains unverified. |

[Follow a feature from idea to delivery](docs/workflow-guide.md#tracking-a-repair) · [Try the test scenarios](docs/test-scenarios.md)

### How a global redesign works

Suppose you want a dashboard with 3D depth, while keeping forms, navigation and filters easy to use. You make **two separate decisions** about the design.

1. **Approve a direction.** Map the screens, group shared patterns and compare mobile and desktop designs. Agree on performance limits, a static alternative and a way to roll back.
2. **Approve expansion.** Build one isolated pilot. Compare it with the original using the same data, devices and tasks. A passing check leaves the decision with you. If you decline, the other screens stay untouched.
3. **Migrate in waves.** Check each group before starting dependent work. Finally, verify the entire app and decide when to close the rollout.

[See the exact commands for a global ERP redesign →](docs/workflow-guide.md#global-erp-redesign)

## All 11 skills

| Skill | What you get |
| :--- | :--- |
| [`/workflow`](skills/workflow/SKILL.md) | A recommended route, the next command and a review criterion |
| [`/scope`](skills/scope/SKILL.md) | Product ideas, a focused plan or an update to an existing plan |
| [`/audit`](skills/audit/SKILL.md) | A map of the current code, conventions and missing context |
| [`/design`](skills/design/SKILL.md) | A design brief covering screens, interactions and accessible alternatives |
| [`/architect`](skills/architect/SKILL.md) | A technical decision with tradeoffs and testable acceptance criteria |
| [`/develop`](skills/develop/SKILL.md) | A working change and the checks performed during implementation |
| [`/debug`](skills/debug/SKILL.md) | A reproduced problem and, when requested, a verified fix |
| [`/check`](skills/check/SKILL.md) | Observed behavior, a code review or a focused review of existing controls |
| [`/test`](skills/test/SKILL.md) | Regression tests, execution results and any remaining gaps |
| [`/document`](skills/document/SKILL.md) | A pull request description, changelog entry, release note or incident report |
| [`/sync`](skills/sync/SKILL.md) | Project notes and progress reconciled with the evidence |

## Installation

Copy the skill folders you want from [`skills/`](skills/), including their supporting files, into your agent’s skills directory. You can use any skill independently. Manual use requires no additional runtime or plugin.

If you use the Agent Skills installer and have repository access, run `npx skills@latest add DouglasVolcato/agentic-skills` from your project.

For Claude Code, append `-a claude-code`. Codex users can also use the [plugin manifest](.codex-plugin/plugin.json). If you have both JS Mastery and Agentic Skills installed, choose **Agentic Skills** when names overlap.

## Working across sessions

Plans, design decisions and verification results stay in your project. Another agent can [resume from the last verified step](docs/workflow-guide.md#resuming-work). Prompts, replies and generated documents are in English. The skills preserve existing identifiers and product translations.

For agent loops and software factories, the [optional local run log](skills/workflow/factory.md) tracks decisions, interrupted work and evidence. The host controls execution. All checks run locally. The package excludes GitHub Actions.

---

[Workflow guide](docs/workflow-guide.md) · [Authoring guide](docs/conventions.md) · [Changelog](CHANGELOG.md) · [MIT license](LICENSE)

Adapted from [JavaScript Mastery](https://github.com/DouglasVolcato/jsmastery-skills/tree/4a3503b12e407e24febfd82b65c31a08db08a5cc) with a dedicated design skill, product discovery and staged redesign workflows.
