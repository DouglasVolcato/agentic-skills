# Global redesign

Infer from a request to change a shared experience across existing surfaces. Use factory mode `redesign`. Keep one outcome in the current workspace scope under the active base. Reuse the matching section and local format or create the smallest compatible plan with a single row. Keep existing features, unrelated decisions and history. Never create an epic or file per page.

1. Reuse current evidence. Reconcile live routes, shared patterns, roles, states, contracts, references and baseline gaps. Suggest `/audit` only for missing or stale context you cannot resolve. State exclusions and uncertainties. Keep raw findings out of scope.
2. Capture intent and `Done when:` for the affected journeys. Set `Needs spec: yes`. Add a compact rollout table inside this section. Give each surface, group and unit a stable ID. Preserve IDs through renames and reordering. Track shared dependencies and affected consumers outside the rollout.

`Surface ID + route | Group + pattern | Unit | Dependencies | Baseline | State | Evidence or blocker`

3. Choose a reversible pilot `P1` that exercises a shared pattern, real action and meaningful failure or denied state. Explain why it represents the product. Allocate remaining surfaces to small waves `W1`, `W2` by dependencies and risk. Example: `S1 /orders | G1 list | P1 | shell | missing | planned | capture pending`. Require comparable baseline evidence before touching each surface.
4. Keep one `Decide rollout (spec)` box for `/architect <slug>`. Require the matching `/design` brief in workspace `design/<slug>.md` with `**Status:** Approved` and `**Revision:** vN`. After spec confirmation, suggest `/develop pilot <slug>`, then `/check verify <slug> P1`.
5. Only `/design <slug> pilot` may record explicit expansion approval. Require `**Pilot:** Approved` and `**Pilot basis:**` matching the brief revision, spec revision, pilot build identifier and passing evidence path. Pending, rejected or stale decisions block waves. Approval never closes the feature.
6. Resume the first eligible unit. Suggest `/develop wave <slug> W1` then `/check verify <slug> W1` with the actual ID. Require passing evidence before dependent work. Finally use `/check verify <slug>` on the integrated build across included surfaces, account for tier checks and request explicit closure for this revision.

At each checkpoint link revisions, build, evidence, blockers and next action. Reconcile with `/sync`. Surface states are separate from feature status. Start `planned`. A partial diff means `in-progress`, completed self checks mean `built`, current passing verification means `verified`. Mark `blocked` or explicitly `deferred` with reasons. Resolve partial work before replay. Reopen affected checks on material changes and keep unrelated results. When suggesting a wave in factory mode, include the human pilot approval event in `depends_on`.
