# Audit Mode: greenfield setup (Phase 1)

Trigger: a fresh scaffold without established features, or Phase 0 → `New project`. Check the actual manifest, configuration, chosen stack, scope and installed tools.

Step 1. Ask only unresolved decisions that affect this project. Use panels of up to four questions with one recommended answer per choice, a short reason and a free text option. Match existing language and framework idioms. `/audit` records project tooling and `/develop tooling` installs it later.

- **Code organization.** Keep the existing style when settled. Otherwise offer suitable presets from Clean Architecture, Functional, Domain Driven Design and SOLID OOP, or an engineer supplied convention. A preset is optional. Load only a chosen file.
- **Standards.** Tailor typing, module organization, naming, errors, configuration, accessibility, public interfaces and commit style to the actual project.

Tooling (asked here, installed by `/develop tooling`):
- Recommend lint, format, validation and test coverage that fit the platform, risk and team. Reuse installed tools where practical. Offer relevant local checks, CI or a smaller setup. Identify the chosen test policy, including any deliberate absence of a runner. `/test` handles runner setup.
- Ask whether the engineer wants Git integration (`on` or `off`). When on, record branch prefix and commit preference (`per-milestone`, `end-of-build` or `manual`). If there is no repository, offer initialization and an initial commit separately. Never assume permission to publish. When off, leave Git management to the engineer.

Step 2. Resolve `SELECTED_PATTERNS` to the chosen file under `patterns/` (`clean-architecture.md`, `functional.md`, `domain-driven.md` or `solid-oop.md`), the engineer's exact text, or none.

Step 3. Follow `modes/tool-skills.md` for optional discovery. Read `agent-prompt.md` and any chosen preset. Use `PHASE=greenfield`, `SELECTED_PATTERNS`, `ADDITIONAL_STANDARDS` including tooling and Git, `MONOREPO_OR_NO` and confirmed discovery outcomes. Write root context with stack, build approach, `## Git` and a clear record of agreed tooling. Include workspace stubs when applicable.
