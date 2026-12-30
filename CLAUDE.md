# Agentic Skills

The source for each independently installable skill lives in `skills/<name>/`. Read [authoring conventions](docs/conventions.md) for edits and [the workflow guide](docs/workflow-guide.md) for ownership and examples.

Keep the eleven commands interoperable. Use optional client adapters only when available. Run `npm test` before publishing package changes.

Use plain English for all prompts, replies and generated documents. Keep identifiers and existing product translations intact.

Keep checks local, including delegated work. Never create, copy, suggest, enable, trigger or rerun GitHub Actions. Before publishing check for triggers. If a run is possible or uncertain, stop and report.
