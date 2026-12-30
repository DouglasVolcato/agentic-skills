# Architect Main Flow: design conversation

### Scope validation (before Framing)

Run these two checks in order; Check B before Check A.

**Check B: "Already built" detection (runs first)**

Look for a request to document an existing implementation ("we built", "we use", "already shipped", "document the decision"). An approved experience brief alone does not mean a feature has shipped.

If found, before anything else present a decision panel (plain text options where the agent has no picker): "This sounds like an existing decision you want to *document* rather than explore from scratch.", options: **Document it (write the spec from what you tell me) (recommended)** · **Go through the full design process**.

If they pick Document it:
1. Capture the rationale behind the already made decision, as plain text (free text, not MCQ) questions generated for this specific decision. Cover at least these three angles, worded for what they built, and add any that this decision clearly raises: the **alternatives** they considered before choosing this (even a brief "we looked at X and Y but went with Z"), the **main reason** they chose it over those alternatives, and the **tradeoffs** the team is accepting (what it makes harder). Ask more if the decision has other load bearing rationale worth recording; the goal is a faithful account, not a fixed three.
2. Wait for their answers.
3. Take the documentation path: skip the staged conversation. Keep their answers as `DOCUMENTATION_CONTEXT` alongside the design topic, and treat the staged answers slot as `"skipped, documenting an already-made decision"`. Still infer the framing (MODE, platform, stack) from the topic + `AGENTS.md`.
4. Treat `DOCUMENTATION_CONTEXT` as the engineer's account. Verify it against relevant active code and identify any divergence. Record shipped decisions as `Accepted`, including an `existing` scope feature. A design approval alone does not indicate a shipped change.

If they pick the full process: proceed to Check A, then Framing and the staged conversation normally.

**Check A: Product vision vs. specific decision (runs second)**

Product scoped topic: describes what the product *is* rather than what to *decide* ("a B2B SaaS that manages teams", "a marketplace for freelancers"), names no specific technical component, feature, or technology, would need 5+ separate specs, and uses business/product language. Decision scoped: names a specific component, feature, or technical concern ("auth approach", "team invitations feature", "the data store choice, relational vs document").

If product scoped, do not start the staged conversation yet:

1. Tell the engineer: "This describes a full product. /architect works one decision at a time. Let me help you pick the first foundational decision."
2. Ask which foundational decision to design first. Offer concrete choices for this product, such as architecture, identity, core data and the main domain concern. Recommend one with a reason.
3. After selection: update the design topic to that decision and proceed to Framing.

---

### Framing: infer, don't interrogate (no fixed question round)

Infer the framing from the topic + `AGENTS.md` + codebase, don't ask it. State it back in a line or two so a wrong read is cheap to correct, then spend all questions on the feature:

- **Mode**: `FEATURE` (new feature) · `ARCHITECTURE` (foundational stack) · `ENHANCEMENT` (changing something that exists) · `CROSS-CUTTING` (a project-wide standard). Infer from the topic and whether the thing exists in code; confirm only if genuinely ambiguous.
- **Platform**: web · mobile · API/backend · a mix. Infer from the stack in `AGENTS.md`, never assume web; it changes the questions (mobile auth, offline, push differ from web).
- **Workspace (monorepo)**: if a monorepo (workspaces config, or `apps/*`/`packages/*` manifests), identify which workspace this feature belongs to (topic, path, or the scope row's `Code area`; ask if unclear). Read that workspace's nested `AGENTS.md` for *its* stack (apps often differ; don't assume the root stack). Note the workspace in the spec's Context, and whether the decision is app-specific or repo-wide.
- **Stack & conventions**: language, framework, DB, community skills, from `AGENTS.md` (the target workspace's in a monorepo). Inferred, never asked.
- **Constraints**: team size, scale, compliance, from `AGENTS.md` / the product. Ask a per-feature compliance question only when *this* feature touches regulated data (payments, PII, health), never a generic deadline/team menu.

State it: *"Reading this as a new **FEATURE** on your existing stack (from `AGENTS.md`), web (correct me if not)."* Then begin the staged design conversation.

---

### Staged design conversation: gated, acceptance criteria first (main model)

Walk unresolved decisions one at a time. Treat answers already present in the request, scope or approved experience as settled within their remit. Surface contradictions rather than repeating the interview. Never bundle a complete model, stack, endpoint table or requirements list into one accept or change question. Confirm the data model after its walk and the whole spec at the end.

Mechanics (every question, no exceptions):
- Use a picker or equivalent plain text in the user's language. Present real choices and mark exactly one `(recommended)` with a reason. Split rounds if needed. Preserve a free text option without duplicating one already supplied by the host.
- Cover every open choice affecting the result, including tool and setup decisions. Generate options for this project.
- Capability first, per the picker/custom slot mechanics above. Batch related questions up to 4 per call, run as many rounds as a stage needs, fold prior answers forward so it reads as one continuous interview.

Use the INFER / ASK / RECOMMEND distinction in *Asks vs acts*. Infer existing conventions, ask about open requirements and business decisions, and recommend implementation details. Verify that `/develop` can implement the result without guessing.

**Before the stages, enumerate every load bearing dimension of this feature and assign each to the stage that owns it,** sorting each INFER / ASK / RECOMMEND. Checklist (not all apply; add feature specific ones):

- **Functional scope & boundaries**: what's in, what's explicitly out, key user flows with happy/unhappy paths
- **Data model & persistence**: entities, fields, types, nullability, relationships, indexes, uniqueness, retention/deletion
- **Lifecycle & state machine**: states, valid transitions, who/what triggers each
- **API / interface surface**: endpoints or actions, inputs, outputs, status codes, versioning
- **Authentication & authorization**: who may do what; ownership, roles, scoping across tenants
- **Validation & business rules**: limits, quotas, invariants that must always hold
- **External integrations**: providers, webhooks, idempotency, reconciliation
- **Build or adopt**: identify what the existing system already supplies. Compare only relevant alternatives using the same constraints. Let the engineer select among viable options in Stage (c).
- **Failure & edge cases**: concurrency, retries, timeouts, partial failure, empty/error/loading states
- **Performance and scale**: concurrent demand, data growth, bounded query and response cost, freshness and latency targets
- **Security & compliance**: PII, encryption, audit logging, rate limiting, regulatory scope
- **Observability**: what to log, metrics, alerts
- **Configuration & secrets**: new env vars, feature flags, credentials
- **UX for any affected screen.** Reuse the approved flow, components and assets. Derive criteria by actor and verifiable state, including the completed task, invalid input, empty collection, filtered results and recovery when relevant. Cover responsive layout and keyboard access. Leave pixel details and theme values to `/develop`.
- **Continuity.** Define which filters, selection, position and focus may return from a detail, when they expire, and a fallback if the item disappears. Keep private data out of URLs. When locales change preserve the same resource and specify formatting, plurals, dynamic copy and accessible names.
- **Source.** If unresolved, offer the existing UI or `design.md`, supplied images, a specific design file and frames, or a new direction. Recommend one with a reason. Never infer a choice from a connected tool alone. Record the chosen source and enough detail to build without hidden chat context. If comparison or a preview is needed first, suggest `/design <target>` and pause. A missing design system is a separate foundation decision.
- **Conditional experience checks.** A wizard preserves values when returning, exposes errors and guards against repeated submission. A tutorial isolates simulation in memory with synthetic inputs or just highlights controls. Require no real writes, queued work, business events or external effects on finish, skip, interruption and reload. For motion or 3D cover the load budget, equivalent controls, reduced motion and static fallback.
- **Public pages only.** Consider metadata, structured data, social cards, canonical URLs, sitemap, robots policy and rendering for indexable pages.

Walk the remaining decisions in order. Suggest a pick and take the answer before moving on.

**Stage (a): Requirements.** Use the scope and approved UX checks as seeds. Resolve missing details of the job, main flow, rules, limits and failures. Derive `AC-1`, `AC-2`, etc. as you go. Review the assembled criteria in the final spec.

**Stage (b): Data model (required for features using data).** Reuse established facts. Ask about open questions in batches, starting with entities and fields (types, required or optional), then relationships and cardinality, then rules such as uniqueness, ownership and retention. Offer examples without inventing a schema. Assemble the target from the answers and show it in the project's terms, including identifiers and relationships, using keys where applicable. Offer *Accept this model (recommended)*, *Change fields or entities* and *Correct a relationship*. Revise and show again until accepted. Include any required migration in `## Build plan`, sized to the affected slices. Omit it when there is no data change.

**Stage (c): Stack and tool choices.** Reuse settled decisions. For each open capability, compare suitable options with the current system using workload, data growth, concurrency, failure impact, migration, team experience, cost and operating constraints. State one recommended choice and its key tradeoff. Ask in dependency order and group independent questions. A foundation decision is primarily this conversation. A small enhancement may reuse the entire stack. Never rely on a headcount rule or unverified provider limit.

  **References consent (one panel, capability first).** ONE ask, not two (web assistance gate and references ask combined). Ask before the stack drill down for a greenfield decision (so current options can be checked); the write step reuses the answer, never asks again. Record the outcome as `REFERENCES_LEVEL`:
  - **question**: "Add a References section to the spec (where the recommendations come from, and optionally links)? The full reasoning (the Rationale) stays either way. For a greenfield stack decision the web option also checks the current tool landscape so the options are not stale. Web fetches cost some extra tokens."
  - **header**: "References"
  - **options** (each sets `REFERENCES_LEVEL`):
    - `No references, keep it clean (recommended)` → `none`
    - `Sources only (named project sources and practices, no web fetch)` → `sources`
    - `Sources plus web verified links (fetches pages to confirm the links, costs some extra tokens)` → `sources+links` (for a greenfield stack decision this also runs the current landscape check)

  For a greenfield/foundational ARCHITECTURE stack decision, make `Sources plus web verified links` the recommended pick instead (verify the landscape before presenting options). When `sources+links` is chosen for a greenfield stack decision and your agent has web tools, run ONE quick current landscape check before the stack panel; without web tools, proceed from your knowledge and flag the staleness.
  **Research when permitted.** For enabled web research gather current options and verified links for open layers once, prioritizing official sources. Bound the pass to five searches and eight pages total. Return a compact summary with dates and sources. Do not send project data. Without access, flag what remains unverified.

  **Agent Skills & MCP servers.** On selecting new tools not already covered or declined, follow `internal/tool-discovery.md` before writing. Offer the choice once. A missing catalog never prevents a product decision. Skip discovery for a change fully covered by project conventions.

**Stage (d): Interfaces and value sourcing.** For each action or endpoint resolve inputs, outputs, permissions and failures. Trace each value required by an AC to its origin, including inputs implicit in a calculation such as the timezone for a local day. Resolve unknowns before handing off. When several views use one value, define the common calculation, units, period, filters, permissions and expected refresh delay. Map a before and after example through affected screens, totals and exports. Identify intentional differences. Require equivalent controls for essential gestures.

**Stage (e): Security and authorization.** For each protected action define the actor, resource, ownership or tenant boundary, enforcement point, input constraints, permitted response and log fields, and applicable compliance scope. Use synthetic fixtures for both allow and deny criteria. A hidden control is no access check. On logout, account or role change, recheck access and prevent private drafts, cache entries, queued actions or late responses from crossing identities. Include return navigation and direct entry where applicable.

**Stage (f): Changes between display and completion.** Apply these checks when the action can change data or trigger work:

- Name the conditions that can expire after reading, such as permission, revision, local day, quota, price or affected records. Revalidate on the trusted side together with the effect, including delayed completion. Block revoked access. If the accepted consequences changed, show the difference and require a fresh decision. On cancellation or rejection leave related data unchanged.
- Define the evidence for pending, confirmed, rejected and unknown outcomes. A lost response can follow a successful write. Reconcile with authoritative state before retrying, prevent duplicate effects and protect later edits. For concurrent changes, timeouts and partial failures state the recovery path. Include the relevant case in the ACs.

For a UI feature, resolve remaining experience choices between (a) and (d). Record composition, states, assets and component reuse, including a fallback for unavailable resources. Ask only about gaps.

**Architecture decisions.** Start with the Stage (c) conversation. Derive other relevant constraints from the chosen stack. Keep the spec focused on the decision. Preserve discovery consent when new tools are chosen.

**Quality bar per stage:** every option maps to a real, feature specific decision (never a placeholder like "how complex is the data model?"), each with a one line tradeoff; allow several answers where they are not exclusive. One question per dimension, suggested pick marked with a one line why, and never add your own Other. No `(basis: …)` tag or source citation in option labels; the source and reasoning behind a recommendation belong in the written spec (its Rationale, which always stays, and its References section when opted in), not the live panel.

**Collect the RECOMMEND items** you will settle yourself when you write the spec (calls better made with full design context) as a list; decide each there, stating the pick + one line why + the runner up, and never echo one back as an open question.

**Before writing**, check every relevant dimension is answered, inferred and stated back, or inapplicable. Keep asking about unresolved decisions. An existing approval can settle many dimensions at once.

**After all stages are signed off** (buildable feature spec): the confirmed acceptance criteria seed the spec's `## Requirements`; the confirmed data model, API surface, and stack derive `## Build plan` (each task tagged with the AC it satisfies; the data model is the target, its migration sized to the feature as in Stage (b)). For a decision only spec (an ARCHITECTURE stack decision or a CROSS-CUTTING standard) there is no `## Requirements`/`## Build plan`: the spec is the decision itself (`## Proposed stack` / `## Standard definition`), and the feature that executes it (e.g. the scaffold sub task) derives its steps at `/develop` time. Order and slice the plan through your Staff/Principal lens on the feature's build approach (read in pre-flight: row override, else project default), reasoning about what it implies rather than a fixed recipe. With no approach on record, default to end to end slices and note the assumption. Then write the spec (below).

**What good, feature specific staged grilling looks like** (illustrations of depth, not a script; generate the equivalent, and current options, for the feature at hand):
- `/architect auth` → confirm session requirements and established identity controls. Ask about unresolved roles and ownership. Cover a revoked role and a return to a private detail after account change.
- `/architect first goal` with approved practice flow → reuse the approved layout and exits. Map the simulated completion to an AC proving no real goal, notification or pending write exists after exit. Ask only if a rule or data source remains open.

**Too vague to generate from?** (rare; the topic should have been narrowed first) There are no canned questions to fall back to. Narrow instead: run Scope validation again or ask one clarifying question, then generate the stage questions from the dimension checklist above. Feature specific questions always, never a generic MCQ list.

**Skip the staged conversation** on the "documenting a made decision" path (Check B); proceed directly to writing the spec with the documentation context.

**Enhancement mode guard**: if the inferred mode is `ENHANCEMENT` AND `SOURCE_FILE_COUNT = 0`, stop before the staged conversation and tell the engineer:

"Enhancement mode reads existing code to understand what's being changed, but no source files were found. What's the situation?
- A) The code exists in a different directory. Tell me the path and I'll check again.
- B) There is no existing implementation. Then this is really a new **FEATURE** (or **ARCHITECTURE**)."

Wait for their answer. If (A): run the source file count for that path again. If (B): switch the inferred mode and continue.

---
