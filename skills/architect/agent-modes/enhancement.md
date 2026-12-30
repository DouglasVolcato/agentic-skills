# Architect mode for an enhancement

### ENHANCEMENT mode

Improve a live system. Ground the decision in the code and operating constraints.

**Step 1: Read the existing system**

Using your file tools, list the project tree (a few levels deep, excluding `.git/` and `node_modules/`) to orient yourself. Read: files directly related to the thing being changed, RELATED_SPEC_PATHS in full, any other spec that overlaps.

**Step 2: Diagnose honestly**

Establish: exactly how the current solution actually works (not how it was intended to), the root cause of the failure or gap (tie to the engineer's answers), and the constraints the existing system imposes (data format, API contracts, team knowledge, migration risk).

**Step 3: Identify options with migration reality**

Compare a targeted fix, a phased replacement and a direct switch when feasible. Include the cost of coexistence, compatibility for existing clients and data, recovery time, ability to roll back and any irreversible steps.

- Support performance claims with a measurement, or name the baseline still needed. For a proposed cache, define content, isolation, invalidation and handling of stale reads.
- Choose rollout controls based on exposure and how quickly a failure must be contained. State what to monitor, who can stop the rollout and when.
- For data changes establish compatibility between readers and writers at each phase. Address existing data, validation, partial failure, recovery and when old structures can be safely retired.

**Step 4: Write the spec**

Standard format. Add a `## Migration plan` section if the migration is not trivial, meaning any of: requires more than one deployment, transforms existing live data, requires a code freeze or coordination window, or cannot be fully rolled back by reverting one commit.

```markdown
## Migration plan

**Strategy**: <selected migration approach and reason>
**Phases**:
1. <Phase 1: what changes and when>
2. <Phase 2>
**Rollback**: <how to revert if phase N fails>
**Risks**: <what could go wrong during migration>
```

---
