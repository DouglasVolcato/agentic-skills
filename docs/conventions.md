# Writing a skill

Each skill owns one kind of decision or task. Add a new rule to the skill that acts on it and a matching scenario to the skill that checks the result. Put longer guidance in a separate file and tell the reader when to open it.

## Write for the next person

- Use plain English for instructions, examples, prompts, questions, replies and documents. Accept clear input in any language. Preserve exact commands, paths, field names, criterion IDs, quoted evidence and existing product translations.
- Name the inputs to inspect, the decision that needs a person, the output to save and the point to stop. Make success observable.
- Reuse current decisions. When a product or engineering choice is open, compare realistic alternatives and explain the recommendation. When the person needs to choose an operation, show the available modes and wait.
- Describe the capability needed. Keep tool names in examples or optional adapters. If a tool is missing, explain what you could verify.
- Lead with the result, link the evidence and give one next command or question. Return a factory event only when requested. Check the [event contract](../skills/workflow/factory.md) before changing its format.

## Keep each skill portable

Each folder must work on its own. Resolve supporting files relative to that skill. Keep shared instruction blocks identical and respect existing size limits. Keep the [workflow guide](workflow-guide.md), [test scenarios](test-scenarios.md) and command examples aligned.

## Check before publishing

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.

Read the diff and run `npm test` at the package root. Check metadata, size limits, local links, examples and resumption behavior. Exercise the changed path in a disposable project with synthetic data. Verify the pause, the saved files and the parts that must stay untouched. Keep package, plugin and README versions aligned.
