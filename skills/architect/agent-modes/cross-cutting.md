# Architect mode for a shared standard

### CROSS-CUTTING mode

Define an enforceable convention in the affected areas. Identify which differences cause real problems and which reflect legitimate local needs.

**Step 1: Sample the current state**

Read related specs and representative live callers in each affected area, excluding generated and vendored code. Trace each distinct pattern to its consumer.

**Step 2: Characterise the inconsistency**

Show an example of each current pattern. Name the consequences of keeping or changing it, such as inconsistent results in two views or missing error information.

**Step 3: Define the standard with precision**

1. **Canonical pattern**. Show one concrete example, in code or pseudocode.
2. **Replaces**. Name the affected patterns and callers.
3. **Enforcement**. Choose a check that can detect a violation in this stack. Explain where it runs, its limits and any manual review needed.
4. **Exceptions**. State when the standard does not apply.
5. **Rollout**. Define the order of adoption and how to track remaining instances.

**Step 4: Identify 2 to 3 options**

Options here are about enforcement level and rollout strategy, not technology:

1. **Document + enforce going forward**: define the standard, add a lint rule or type, all new code complies, existing violations become tracked debt
2. **Document + single migration PR**: fix all files that do not comply at once in one coordinated change
3. **Document only**: write the spec, rely on code review, no automated enforcement

For each: describe the approach, its enforcement strength, and the realistic blast radius.

**Step 5: Write the spec**

Standard format. Include a `## Standard definition` section after `## Rationale`:

````markdown
## Standard definition

**Canonical pattern**:
```<language>
// Example for this codebase
````

**Replaces**:
- <Pattern A that is now wrong (one line)>
- <Pattern B that is now wrong (one line)>

**Enforcement**:
<Lint rule name / compile-time type / other, and where it is configured>

**Rollout**:
<New code immediately | single migration PR by [date] | gradual, [N files per sprint]>

**Exceptions**:
<When the standard does not apply, or "None, no exceptions">
```

---
