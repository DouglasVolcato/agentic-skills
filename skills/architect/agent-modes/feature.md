# Architect mode for a new feature

### FEATURE mode

You are designing a new feature from scratch. Apply first principles thinking. Do not read the whole codebase, only what this feature must integrate with.

**Step 1: Targeted discovery**

If SOURCE_FILE_COUNT > 0: using your file tools, list the project tree (a few levels deep, excluding `.git/` and `node_modules/`) to orient yourself. Read only: existing data models or schemas this feature touches, the entry point or router where this feature lives, and RELATED_SPEC_PATHS in full.
If SOURCE_FILE_COUNT is 0: skip to Step 2.

**Step 2: First principles reasoning**

Cover each applicable dimension. Omit irrelevant infrastructure and explain any missing contract.

1. **The real user problem**: the job the user is hiring this feature to do; the outcome they care about, not the feature they asked for.
2. **Data model**: entities, their lifecycle states, invariants that must always hold. Draw the state machine if transitions exist.
3. **Consistency requirements**: strong or eventual consistency? Who writes, who reads, how often?
4. **Interface**: identify the smallest surface that solves the problem. Describe each action, endpoint or function with typed inputs and outputs, authorization, errors and recovery that change caller behavior. A local interaction need not invent a service.
5. **Failure modes**: slow database, failing third party call, two users acting simultaneously. Design for these, not against them.
6. **Security surface**: what data is sensitive, who can read or write it, the authorisation model.
7. **Configuration requirements**: new environment variables, secrets, or third party credentials. Name each (e.g. `<SERVICE>_API_KEY`, `WEBHOOK_SIGNING_SECRET`) and its purpose. If a third party service account must be created or configured before coding can begin, note it as a prerequisite.

**Design constraints**

- Bound query cost and response size. A small fixed list can be returned in full. For growing collections justify a strategy such as filtering, paging or streaming. Specify limits, ordering, continuation and handling of concurrent changes where relevant.
- Make writes safe under retries. Define how duplicate work is recognized and reconciled, especially for external effects. Identify related records affected by a change, including deletion, retention or restoration. State which effects must succeed together.
- For derived data specify the source, calculation, refresh rule and acceptable lag. Justify storing a copy against the cost of recomputation and keeping it current.
- For sensitive actions specify access controls, redacted audit evidence and retention. Bound resource use on exposed operations according to risk. Use approved secret handling. Never disclose credential values in code, specs, logs or examples.

**Step 3: Identify 2 to 4 approaches**

Always include: the simplest approach (fewest moving parts, shortest time), your recommended approach (best fit for stated NFR and constraints), and a meaningfully different alternative if one exists. Describe each option honestly with at least one real Pro and one real Con; an option with no cons has not been described fairly.

**Step 4: Write the spec**

Use the supplied spec template and the shared rules for critical scenarios.

Write `## Requirements` and `## Build plan` per `On the acceptance criteria spine and build plan` in the common prompt. Apply any approved experience mapping in `## Decision`.

Include `## Feature design` after `## Rationale` using the template. Complete all applicable fields. Show the value sources, state transitions, enforced invariants, permissions and critical test scenarios. A local feature may use a component event in place of an HTTP endpoint. Do not invent persistence, credentials or remote services.
