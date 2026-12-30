# Audit Mode: gap-fill (Phase 4: root AGENTS.md already exists)

Trigger: no area argument, codebase exists, AND root AGENTS.md already exists (including right after a legacy `CLAUDE.md` migration). Audit the whole codebase against what's written and fill the holes, conservatively.

Pre-flight additionally: note root `AGENTS.md`'s path, and list all nested `AGENTS.md` paths (excluding `node_modules` and `.git`) to pass inline.

Use the evidence rules in `SKILL.md` to compare current paths with the documents. Follow GAP-FILL in `agent-prompt.md` with `PHASE=gap-fill`, root and nested context paths.

After the scan:
- Present warranted new nested files, their parent pointers, `ROOT_GAPS` and `PROPOSED_ADDITIONS` together. Offer `Add them now`, `Show me the diff` or `Skip for now`. Apply only approved additions, preserving the exact text and existing content. Verify before reporting a write.
- `CONTRADICTIONS` (docs the code disproves) → surface to the engineer, do not auto fix (these touch possibly curated lines). Relay each as "`<doc>` says *X*, but the code/spec shows *Y*" and let them decide (correct it, or update the code). Never silently overwrite.
