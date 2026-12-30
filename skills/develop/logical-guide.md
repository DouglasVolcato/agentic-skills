# Logical track for /develop

## Phase 1. Ground in the decision

Follow `flow/build.md` Step 2. Read the relevant decisions, ACs, build tasks, data model, interfaces, invariants, permissions and operating constraints. Reuse the exploration map, nearest `AGENTS.md` and neighboring conventions. Keep the recorded build approach. Identify integration points and superseded code.

If the spec is incomplete or cannot work, flag the concrete gap before coding a deviation. Refer business decisions to `/architect`. Decide local details within the spec.

## Phase 2. Data layer

Use the project's data access pattern and naming. Match types, relationships, uniqueness and nullability. Enforce invariants at the data boundary. For populated stores plan a compatible rollout, backfill and validation before tightening constraints.

When a migration is required, apply it only on the authorized target using the project's process. Verify the resulting schema by introspection. A generated file alone leaves the task open. Report any missing access or pending deployment.

## Phase 3. Actions and delayed effects

- Apply one rule and state transition across equivalent inputs, including gestures, buttons, API calls and jobs. Validate inputs at the boundary and reject invalid transitions.
- Authorize the actor for this resource and tenant. Recheck permissions and mutable conditions at the point of effect, including completion of queued work. Bind the approved version, price, quota, effective day or timezone and affected dependents where relevant. Use an atomic check and write or equivalent concurrency control.
- Changed terms or scope → return the change for fresh confirmation without applying it. Expired permission → deny without disclosing private details. Cancellation before commitment leaves related records intact.
- For effects such as payment or messaging, bind a stable operation ID to the actor, intent and payload. Deduplicate repeated submissions. Keep retries bounded and idempotent, including downstream effects. A changed intent needs a new operation.
- Distinguish pending, confirmed, rejected and unknown outcomes. Loss of a response or monitor leaves the outcome uncertain. Recover the authoritative result before replay. If unresolved, expose a safe status check or reconciliation path. Never report a queue receipt as completion.

## Phase 4. APIs and consumers

Implement agreed methods, routes, inputs, result shapes, error codes and authorization. Bound request rate and resource cost for exposed operations using the project's controls.

Bound query work and response size against expected volume, concurrency and growth. A small fixed list can be returned whole. Growing collections need a proportionate strategy such as indexed filters and a capped window or paginated results with stable ordering. Preserve access rules across pages.

Use consistent definitions across lists, totals, charts and exports. Respect filters, units, period, timezone, visibility and refresh timing. Expose meaningful differences such as a delayed snapshot.

## Phase 5. Integration and configuration

Use the agreed providers and protected configuration. Document new settings by name. Fail clearly on missing required configuration. Never commit values or log secrets.

Verify inbound webhook authenticity and deduplicate events before effects. Reconcile missed events as specified. Log outcomes at boundaries and retain required audit records for money, access and regulated actions. Keep private payloads out of logs.

## Phase 6. Replacement

After migrating callers, check references, remove superseded branches, modules and exports and rerun the project's checks. Keep planned transitional paths only for their agreed window. Record what remains and its removal condition.

## Phase 7. Correctness

Use isolated fixtures for affected cases. Race two confirmations, change an assumption in another session, or lose a reply after a write. Check current authorization, invariants, recovery and effect count. Exercise provider timeouts without real external actions. Compare a changed example in each affected consumer, including reload and deletion when relevant.

## Report

Lead with the result and next step. Include only actionable gaps such as pending migrations, new configuration or unresolved outcomes. Supply verification steps per `flow/build.md` Step 4.
