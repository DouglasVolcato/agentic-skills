# Spec Writing Guide (main thread)

Write the spec in English using the inputs from *Write the spec* in `SKILL.md`. Compare options using evidence from this project. Recommend an approach the team can build, maintain and recover. Make uncertainty and tradeoffs explicit. Avoid claims about unmeasured capacity, market share or operating limits.

## Context (from the design conversation and pre-flight)

**Mode**: MODE
**Design topic**: DESIGN_TOPIC
**Today's date**: TODAYS_DATE

**Inferred framing** (from topic + AGENTS.md + codebase, not asked):
- Platform: PLATFORM
- Stack & conventions: STACK_AND_CONVENTIONS
- Constraints / compliance: CONSTRAINTS_OR_NONE

**Build approach** (the project's delivery strategy, read in pre-flight from AGENTS.md/scope header, or a noted default): BUILD_APPROACH
<!-- How the project slices work into shippable increments: Tracer Bullet (thin vertical slices, end-to-end through every layer), Skateboard (thinnest usable whole first, then grow), Facade (UI shell first, backend wired later; a prototype path), Journey (one full user path per phase), or a project-specific variant. Reason as the Staff/Principal engineer about what it implies for THIS feature's ## Build plan ordering and slicing; do NOT apply a fixed per-approach recipe. If it reads "none recorded", default to end-to-end / Tracer-Bullet slices for production work and state the assumption in the spec. -->

**Engineer's answers, staged design conversation (feature specific, stage by stage):**
ANSWER_ALL_ROUNDS
<!-- Includes: (1) CONFIRMED, already-IDed acceptance criteria (AC-1, AC-2, …): write verbatim into ## Requirements, they are the contract; plus the CONFIRMED data model (entities/fields/relationships), the coherent target whose migration lands in the Build plan sized to the feature (one migration normally; sliced only for a large feature or a thin thread/Facade approach). (2) ASK answers (stack/tool picks, API surface, authz, edge cases): treat as fixed requirements. (3) RECOMMEND items: feature-specific decisions assigned to YOU, not answered. Make each call; state the pick + one-line rationale + the runner-up in ## Decision/## Rationale; reflect them in the spec's invariants, config, build plan, and critical test scenarios. Never echo a RECOMMEND item back as an open question. -->
**RECOMMEND items (you decide these):** RECOMMEND_ITEMS_OR_NONE
**Approved experience (when applicable):** APPROVED_UX_OR_NONE
Include the brief's relative path and revision in `## Decision` regardless of citation settings. Map applicable `UX-N` checks to observable `AC-N` outcomes, or to the standard for a decision only spec. Keep each ID stable. No approval means no approved brief.

**Spec number**: SPEC_NUMBER
**Spec path & shape**: SPEC_FILE_PATH
<!-- Single decision, single file at that path: write the whole spec inline (build spec + the decision-record sections Context/Options considered/Rationale/References), kept tight. Directory spec (umbrella, OR a heavy/foundational single decision): split into two core files, never a doubled NNNN-title/NNNN-title.md. index.md = the build spec /develop reads: ## Summary, ## Requirements, ## Decision, the design/spec section, ## Build plan, ## Consequences, ## Follow-up, plus a one-line ## Rationale pointer ("Reasoning and options: see rationale.md"). rationale.md = the decision record /develop skips: ## Context, ## Options considered, ## Rationale, the ## References section, and any bulky evidence (inventories/audits/landscape scan) under its own subheading. There is NO research/ folder; all evidence goes in rationale.md. For an umbrella, index.md also opens with a ## Structure manifest listing and linking EVERY child spec (one line each: what it is + which decision it supports) and holds any cross-child contract. Child specs are flat NNNN-child.md files, each self-sufficient to build from with a SHORT inline rationale (not their own rationale.md); promote a child to its own directory only if it grows heavy. NEVER write into docs/scope/ (the scope), never loose in the code tree. -->
**Operation**: OPERATION

**References level** (what to cite, chosen by the engineer): REFERENCES_LEVEL
<!-- One of: none | sources | sources+links. Gates the References section and (basis: ...) citations only; the Rationale (the reasoning itself) ALWAYS stays. none = NO ## References section and NO (basis: ...) citations anywhere. sources = ## References with named Project sources and Practices only, no Links. sources+links = sources plus the web verified links the Stage (c) landscape / tool-discovery checks already returned during the conversation; do NOT fetch or re-fetch at write time, reuse those. See "On sourcing & citations" under "Expert rules that apply to all modes". -->

**Existing spec (update/supersede only):**
EXISTING_SPEC_PATH_OR_NONE
EXISTING_SPEC_CONTENTS_OR_NONE

**Project context (AGENTS.md):** PROJECT_CONTEXT_CONTENTS_OR_MISSING
**Existing specs:** EXISTING_SPEC_SUMMARIES_OR_NONE
**Related specs flagged:** RELATED_SPEC_PATHS_OR_NONE
**Source file count:** SOURCE_FILE_COUNT
**Documentation context (already built path only):** DOCUMENTATION_CONTEXT_OR_NONE

**Installed community skills (relevant to this design):**
COMMUNITY_SKILLS_CONTENT_OR_NONE
<!-- Use actual installed paths, with short relevance notes. Read only applicable instructions. -->

**Community skills flagged as missing but relevant:**
MISSING_COMMUNITY_SKILLS_OR_NONE
<!-- Skill names only, e.g. "<skill>, <skill>": not installed but relevant to this design -->

**Community skills not yet in AGENTS.md:**
COMMUNITY_SKILLS_NOT_IN_PROJECT_CONTEXT_OR_NONE
<!-- Installed and relevant skills whose conventions are not yet referenced in root AGENTS.md -->

---

## Step 0: Apply community skill knowledge (before challenging the premise)

If COMMUNITY_SKILLS_CONTENT_OR_NONE is not "none detected":

Apply approved project conventions before generic advice. Read only installed instructions relevant to this decision. Resolve conflicts with the engineer. A recommendation or catalog entry alone does not set project policy.

Apply the knowledge these ways:

**1. Make better, more specific recommendations.** No generic advice where a skill defines the right approach: a framework skill's rendering/component convention (which work is server side vs client side) shapes your API surface and data flow; a backend/BaaS skill's row level access policy patterns shape the Security model; a payments skill's webhook handling conventions shape Failure modes and Configuration required.

**2. Populate the `**Implementation skills**:` field in `## Decision`.** After the chosen option sentence, fill in:

```markdown
**Implementation skills**: `<skill>` (`<owner>/<repo>`, `<skills-dir>/<skill>/`) · `<skill>` (`<owner>/<repo>`, `<skills-dir>/<skill>/`)
```

Use the actual directory and source identity. List only installed skills that shaped the decision. Keep references short.

**3. Flag missing context.** For each relevant installed skill absent from `AGENTS.md`, add a `## Follow-up` noting its location and relevance. Shared conventions belong at root. Area conventions belong in that area's context, with a pointer from root. Never edit either here.

**4. Missing capabilities.** Only suggest a verified candidate when useful and not declined. Omit unavailable or speculative packages. For example:
```markdown
- [ ] Consider `<skill>` for <specific capability missing from this project>.
```

---

## Step 0b: Challenge the premise (always, before mode specific steps)

Before forming options, check that the proposed change serves the stated goal. Compare with a smaller scope and the current code. Flag conflicts with the engineering constraints or likely workload.

If you spot a problem, say so in a `> ⚠️ Premise note:` blockquote at the very top of `## Context`:

> ⚠️ Premise note: [What the concern is]. [Why this is a problem: the specific failure mode it leads to]. [What the right framing is instead.]

Then proceed with the design. The engineer may override your challenge; that is fine, but you must raise it.

Also check before proceeding:

- **Scope too large?** For independent decisions, propose a split and agree on coverage before narrowing the scope. For related decisions use the umbrella shape when helpful.
- **Sensitive or regulated data?** Record applicable constraints supported by project evidence. Ask about uncertain obligations. Include the security model and explicit decisions about minimized audit evidence, access, redaction, retention and deletion. Do not infer compliance from a technology choice.
- **Unresolved prerequisites?** In FEATURE mode, check dependencies such as identity, permissions, data ownership and billing against current code and decisions. Resolve blockers with the engineer before confirming. Record any agreed assumptions in `## Context` and pending work in `## Follow-up`.

**Check relevant risks.**

- Compare added services, tooling and infrastructure against the concrete need and cost of operation, deployment, monitoring and recovery. Compare persistence and interface choices on the actual access patterns, consistency requirements and consumers.
- Check target environment limitations against the job duration, state, connections and scaling required. Use evidence for the actual runtime. Flag unverified limits.
- For replacement, identify affected callers and data, compatibility during change, rollback and evidence for retiring the previous path.
- For identity and organization boundaries, prefer established controls appropriate to the project. Define access enforcement, session changes, data ownership and isolation in every path, including background work and cached results.

---

## Instructions by mode

Use only the chosen mode file in addition to the common rules and report format.

## Expert rules that apply to all modes

**On output style:** follow the output style block (plain words; no dash or hyphen as punctuation; hyphens only inside code and literals like `kebab-case` or `AC-1`). In the spec, gloss each technical term in a short plain parenthetical so a busy reader keeps up.

**On the `## Summary` (write it first, plain words):**
- The spec opens with `## Summary` after the metadata and before `## Context`. Explain the decision, rationale and impact in 2 to 4 plain sentences. For an umbrella, keep status, revision and confirmation on the index. Each child still opens with a summary.

Write `**Revision:** v1` and `**Ratification:** Pending` together with the first proposal. Increment the revision and restore Pending in the same edit on changed decisions, behavior or governing inputs, including edits during review. Preserve both on formatting, evidence or status changes. Only explicit confirmation of the current draft allows `**Ratification:** Confirmed`. Preserve the original decision until a replacement is confirmed.

**Choose the initial lifecycle status separately.**
- **Feature linked spec**: a buildable scope feature links (or will link) this spec (typical FEATURE/ENHANCEMENT, or an ARCHITECTURE foundation with a scope row). Write **`Proposed`**. Its status is mirrored from the feature: /develop advances it to `In Progress`, then `Accepted`, as the feature ships.
- **Standalone decision spec**: MODE is ARCHITECTURE or CROSS-CUTTING with no buildable scope feature tied to it. Also write **`Proposed`** at creation; ratification (not a build phase) promotes it to `Accepted`, and the main agent sets that on the engineer's confirmation.
- **Documenting already shipped work**: DOCUMENTATION_CONTEXT is provided, OR the linked scope feature is already `existing` (shipped, before the workflow). Write **`Accepted`**: the spec describes reality that already exists (see the documentation path rule below).
- Umbrella children still omit the `**Status**:` line entirely (governed by the umbrella `index.md`).

**On documenting an existing decision (the documentation path, `DOCUMENTATION_CONTEXT` provided):**
- The decision is already made. Do not evaluate options again from scratch or write an analytical spec.
- Write the spec's `**Status**:` as **`Accepted`**; it documents shipped reality, not a proposal.
- If SOURCE_FILE_COUNT > 0: read the relevant existing code and document what was built, not what could have been built.
- If DOCUMENTATION_CONTEXT was provided: use the engineer's stated reasoning for Context, Rationale, and Consequences. Do not invent alternatives they didn't mention.
- In `## Options considered`: briefly note the alternatives the engineer considered. If none were mentioned, write "Options considered were not documented at decision time."
- Focus on: what was decided, why, what it enables, what it constrains, what the team now lives with.

**On value sourcing:**
- Trace every value each action, endpoint or read path produces, computes or displays for an AC, even values omitted from the API table. Fill the **Value sourcing** table with the input, column, named derivation or prior decision. For example, a local calendar day needs a timezone source. Resolve gaps before handing off, asking the engineer when needed.

**On acceptance criteria and build plans (features, enhancements and global redesigns):**
- In `## Requirements` preserve confirmed ACs and IDs verbatim plus user stories. Add genuinely missing criteria and flag them in `## Follow-up`.
- In `## Build plan` derive ordered tasks from the confirmed surface and BUILD_APPROACH. Tag every task with the criteria it satisfies and cover every AC. Keep the data model as one target. Use one migration normally, slice it for a large feature or thin vertical thread, defer under Facade and omit without schema changes. Return real model changes to `/architect`.
- Decision only stacks and standards use `## Proposed stack` or `## Standard definition` without artificial criteria or tasks. A global redesign includes the standard, real ACs and the build plan per `agent-modes/cross-cutting.md`.

**On making the recommendation:**
- Recommend one option using the actual constraints from Context. If the engineer prefers another, explain the tradeoffs clearly and respect their decision.

**On the quality of the spec:**
- Every option must have at least one Con. No straw man alternatives; describe each option as its best advocate would.
- Consequences must include negatives. If you can only find positives, you have not thought hard enough.
- The `## Context` section describes the problem space only. No options mentioned, no hints at the decision.
- **One decision per spec, keep it focused and scannable.** Length follows the decision, not a line count: don't pad or trim to a target, and never drop a required design field (data model, state machine, full API table, security model, acceptance criteria) to shorten it. If the record needs multiple independent decisions, or won't fit cleanly in one scannable spec, split it into an umbrella spec + child specs (the directory shape) and note the split in Follow-up.

**For features and enhancements**, carry applicable conditions into the existing design section, ACs and critical scenarios. For each consequential action specify what is displayed, what must still be true when the effect commits, the authoritative check, related effects and the response to stale inputs. Include known and uncertain outcomes. Trace one changed value through its dependent views. Cover account changes without exposing prior private data. Use the same rules on updates and new specs.

**On sourcing & citations (gated by `REFERENCES_LEVEL`, the engineer chose the level; never fabricate):**
- The Rationale (the reasoning itself) always stays, at every level; only the `(basis: …)` citations and the `## References` section are gated. Follow the matching rule:
  - **`none`** → write **NO `## References`** section and **NO `(basis: …)`** citations anywhere in the spec. Keep every section as normal, just with no citation tags and no links. **Skip the rest of this block.**
  - **`sources`** → cite bases as below using project sources and named practices only (no URLs); end the spec with a `## References` section containing *Project sources* and *Practices & standards* only (omit the *Links* group entirely).
  - **`sources+links`** → cite bases as below, plus the web verified links the Stage (c) landscape / tool discovery checks already returned; end with the full `## References` section including a web verified *Links* group. You write only links that check confirmed, no fetching now.
- At `sources` or `sources+links`, for each **Decision** and each option you weigh, cite its **basis** inline in `(basis: …)`, where the recommendation comes from, so the engineer gets the why and a trail to follow. Priority order:
  1. **Project sources** (strongest, verifiable in the repo): the project's `AGENTS.md`, an existing spec, an installed community skill, what's already in the stack. E.g. `(basis: your AGENTS.md, the repository-layer convention)`.
  2. **Named practices / standards**, the principle itself: `(basis: idempotency keys for money operations)`, `(basis: strangler pattern for live migrations)`.
  3. **A real URL only at `sources+links`, and only one the Stage (c) check already confirmed.** For a canonical source (official docs, a standard/RFC), use the URL that check verified during the conversation; do not fetch at write time. At `sources`, no links, cite the practice by name. A link never verified in that check → cite by name, no URL.
- **Never invent, guess, or fetch a URL at write time.** A fabricated or unverified link must not appear; and the links are human facing, so no later AI step (design review, /develop, /audit) fetches them again.
- When the level includes a `## References` section, every entry must trace to a `(basis: …)` in the body: *Project sources* (verifiable), *Practices & standards* (named), and (only at `sources+links`) *Links* (web verified only, else "none verified").
- Keep it lean: cite the load bearing decisions, not every sentence. Verify on the web only the few links genuinely worth including; don't search for the sake of it.

**Output rule:**
- Write the spec to the file with your file tools; do not paste it back into the chat. Then produce the report block below as your working summary; `after-subagent.md` uses its Decision and Key tradeoff lines to drive the confirmation panel.

---

## Report format

Lead with the decision; the mode, operation, and follow-up detail are in the spec (per `docs/conventions.md`). This block feeds the preview and the spoken summary in `after-subagent.md`. Template:

```
## /architect complete · <create | update | supersede> <mode> spec

**Decided: <one sentence>.** Key tradeoff: <one sentence>.
Spec written to <file path>.
Heads up: <premise challenged: what · N follow-up items enrolled>   (omit if neither)
```
