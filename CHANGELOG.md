# Changelog

## 1.2.0

All 11 skills remain available. You can use them manually without a specific provider or runtime.

- Instructions, prompts, skill outputs and user guides now use English, even when the request is in another language. Existing project locales and identifiers stay intact.
- The package excludes the inherited GitHub Actions workflow. Every skill keeps checks local and stops before publication if the operation could trigger a remote run.
- `/workflow` recommends a path for product discovery, a new project, a feature with or without a plan, diagnosis, a bug fix, a visual review, a change to a user journey, a global redesign or a technical refactor.
- New projects separate foundation decisions, scaffolding, recording conventions and optional setup. Existing projects reuse local documents and decisions that still apply.
- A global redesign keeps the screens, pilot and rollout waves in one plan. First, approve the visual direction. Once the pilot passes verification, decide whether to expand it. Each pilot or wave includes evidence, an alternative without visual effects and a rollback plan. The final check covers the whole system.
- New and revised specifications record the revision and its approval. Existing projects can reuse documented approval for the same revision. The person responsible decides when to close the work after verification.
- The optional run log records answers and rejections, retains the mode and unit, and blocks progress when dependencies are stale. When resuming from older logs, the host asks for missing details. Integrations must handle `review_answer` and supply `next_mode` when applicable.

## 1.1.0

All 11 skills kept their names. The update preserved work already recorded in the project.

- `/scope` separated product decisions from visual choices. `/workflow` identified where to resume and which risks to consider.
- `/audit` and `/sync` distinguished active flows from outdated examples. `/architect` considered expected volume, the cost of failure, conditions that could change and the effects on related records.
- `/design` and `/develop` addressed uncertain responses, recent drafts, accessibility, account switching and alternatives to gestures or 3D. Tutorials used isolated practice or static instructions.
- `/check` presented its four modes in the language of the request. `/test` covered risky scenarios and checked that different views of the same data agreed. `/debug` reconstructed the sequence of events behind intermittent failures.
- `/document` distinguished observed outcomes, hypotheses and known limitations.
- The optional run log added `mode`, `next_mode`, `question_id`, `evidence` and `depends_on`. The adapter could read older events and ask for clarification when a decision or the next mode was unclear. Update the reader before sending the new fields.

## 1.0.0

The first release of Agentic Skills included ten commands derived from JS Mastery, the new `/design` command and an optional run log.
