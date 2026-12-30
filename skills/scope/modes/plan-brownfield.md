# Scope Plan Route: brownfield

Brownfield: read root `AGENTS.md` (and any existing scope) to plan the next slice on top:
1. Map existing features from project instructions and a light scan of reachable code. A read only helper may summarize large areas. Record a `Code area` pointer per feature. Mark shipped work `existing` and partial work `in-progress`. Flag uncertainty rather than inferring completion from documentation.
2. Plan the next slice as `planned` rows; don't plan `existing` features again. No root `AGENTS.md`: note in the report that `/audit` should run first for real context.

Run again (scope exists): read the union, don't duplicate or fragment:
- Read the whole scope (single file, or `index.md` + every epic file); all features at any status (`planned`, `in-progress`, `done`, `existing`, `dropped`) are the dedup baseline.
- Never add back a feature present at any status; request overlaps an existing `planned` row → extend it (sharpen intent/seeds).
- Reconcile drift: shipped work or specs no row covers get enrolled (completed as `existing`/`done`, unfinished as `in-progress`); note as "drift enrolled".
- Report: counts already there / new / drift, files written. Full reconcile after shipping → prefer replan mode.
