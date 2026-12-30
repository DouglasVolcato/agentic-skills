# Audit Mode: area scan (Phase 3)

Trigger: a path or area name was given (e.g. `/audit src/auth`).

Pre-flight additionally:
1. Check the area path exists. If not: stop immediately, tell the engineer "Path `<area>` not found. Check the path and try again.", and do nothing further.
2. Keep an existing root. For legacy content, follow the migration rule in `SKILL.md`. If no root context exists, use `modes/whole-repo.md` to create it before continuing.
3. Check if `<area>/AGENTS.md` exists; note present or missing.

Trace the active path using `SKILL.md`. Follow AREA in `agent-prompt.md` with `PHASE=area`, `AREA=<path>`, root and area context paths or MISSING. Create warranted missing area context. Include a missing parent pointer in the proposed edits. Present any `PROPOSED_ADDITIONS` to an existing area document alongside root gaps, with the same choices below.

After writing, handle the `Root gaps flagged` section:
- Nothing to add → relay the report and stop.
- For proposed additions, offer to add the listed text now, show the diff or skip. Recommend one based on confidence and invite corrections.
- On `Add them now`, reread each destination and apply only the approved lines to the indicated sections. Pause on a concurrent change.
- On `Show me the diff`: print each addition as a fenced markdown block with the target section labelled. Do not write.
- On `Skip for now`: do nothing.

Relay the full report after the choice is applied.
