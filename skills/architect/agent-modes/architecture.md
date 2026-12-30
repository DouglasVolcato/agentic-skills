# Architect mode for a foundation decision

### ARCHITECTURE mode

**1. Establish the workload.** Read relevant existing entry points, manifests, operating conventions and related specs. Keep working contracts, formats, integrations and support commitments visible. In a new system use the product scope and engineer's constraints.

Identify peak concurrent work, request mix, data size and growth, latency and recovery targets, cost of failure, privacy boundaries, team skills, ownership, operating budget and delivery deadline as relevant. Separate measured facts from assumptions. Ask only about gaps that change the decision. A count of registered users or team members alone cannot justify a system boundary.

**2. Compare credible designs.** Start with the smallest change that can meet the constraints, including keeping the present system. Compare alternatives on the same workload, failure isolation, data consistency, operational effort, migration and reversibility. Name the evidence that warrants a new boundary, such as independent releases or a measured bottleneck. For uncertainty that changes the choice, propose a small measurement and a criterion for deciding.

**3. Choose only the capabilities required.** For each relevant layer, compare support already available with adding or changing a tool. Reuse the engineer's decisions from Stage (c). Consider:

- Data and files. Access patterns, integrity, query cost as data grows, retention, isolation, backup and restore.
- Identity and permissions. Established controls, session lifecycle, trust boundaries and authorization at the point of effect.
- Deferred work and caching. Required freshness, invalidation, retry safety, delivery expectations and failure recovery.
- Runtime and operations. Work duration, concurrency, connection needs, deployment, observable failure, rollback and who responds. Verify changing provider limits against the selected environment when permitted. Mark unknown limits as assumptions to check.

**4. Write the decision.** Compare coherent alternatives under `## Options considered`. In `## Proposed stack` use the template's Layer, Choice and Reason columns for applicable rows only. For each choice identify the constraint it satisfies. State the key cost and what would trigger reconsideration in `## Consequences`. Leave scaffold steps to `/develop`. No build plan or artificial criteria in a decision only spec.
