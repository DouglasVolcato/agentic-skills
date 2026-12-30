# /check review [target]

Review changes only. Never edit application code or run the application. For an explicitly requested `review area`, follow `modes/area.md` instead.

## 1. Establish the diff

- Use the requested comparison, supplied patch or accessible change set. For `uncommitted` or work on the project base, include staged, unstaged and relevant untracked files. For a local feature branch, compare from its common ancestor with the actual target branch through the working copy. Honor narrower scope.
- With Git, examples are `git diff --name-status HEAD`, `git merge-base <base> HEAD`, `git diff --name-status <merge-base>` and `git ls-files --others --exclude-standard`. A hosted comparison or two authorized revisions work too. If no base can be established, ask for one. For a first commit, include new source files.
- Confirm the base, revision and file list, including deletions and renames. Exclude generated output from source counts, but inspect relevant generated or dependency changes. If empty, report nothing to review (`not_run`) and stop. Never silently expand scope.

## 2. Choose the reviewer

Prefer an authorized independent reviewer with strong reasoning, ideally a different model from the author when known and selectable. Honor `with <model>` only when available and permitted. Use confirmed authorship or host metadata. Do not infer authorship from the current model or inspect private settings.

If independent review is required but unavailable or unconfirmed, report the missing capability and pause. Otherwise use a fresh context when available or review inline. Disclose shared authorship or uncertainty. Never claim independence without evidence or transmit code to another service.

## 3. Supply the context

Locate applicable project conventions, governing spec, approved brief and related tests by affected behavior. Include only relevant sections. For each package identify its test signal.

- `configured` when a test runner is in use, including one documented without preferences.
- `none-by-design` for an explicit alternative gate in project instructions or `test-preferences.json` with `tool: null` and a named `gate`.
- `none-yet` only when no runner or alternative is specified. If evidence is unavailable or contradictory, state the uncertainty.

Use `review-agent-prompt.md` and `review-guide.md` from this skill. For delegation, give the reviewer their accessible paths or contents, allowed scope and revision, comparison, file list, relevant context, test results, the English output requirement and the report path. A reviewer without write access returns findings inline. Inline review follows the same rubric.

## 4. Relay and stop

Use `docs/reviews/<YYYY-MM-DD>-<branch>.md` under the selected artifact base. Check the findings against the supplied revision. If delegation failed, complete an authorized inline review where permitted or state the block. Never report an empty response or partial diff as approval.

For a completed review only, tick the matching `Review it` box when permitted, even when changes are requested. The tick records that the review ran. It grants no approval. Leave scope untouched on incomplete review, unresolved input or changed revision. Report whether the box changed.

Lead with the verdict. List each blocker and major with location, consequence and next action. Give remaining counts, coverage limits, independence and the findings path. Stop at assessment. In a factory, confirmed blockers or requested changes mean `failed`. Missing evidence preventing a verdict means `blocked`.
