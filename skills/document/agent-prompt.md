# Evidence and writing guide

Write in English for the intended audience. Use the chosen template and local structure. Use existing release and incident directories when defined. Keep the useful parts brief. Remove empty optional sections.

- **Observed.** Tie each result to the relevant revision, source and actual check. A changed file establishes an implementation change. A passing journey establishes behavior under the tested conditions. A click alone proves no conversion.
- **Hypothesis.** Name an unconfirmed explanation or expected benefit and the observation needed to test it. Never invent a timeline, cause, impact or metric. For an incident use the confirmed order of action, effect, response and recovery where known.
- **Known limitation.** Name the affected condition and available recovery. Distinguish a demonstrated limitation from a skipped, blocked or missing check. Flag contradictions between proposals, old examples and the active flow.

For technical handoffs link the relevant decision, checks and remaining risks. In public notes describe the change people can use. Exclude speculative claims, private findings, internal links, raw logs, credentials and personal data. Flag any sensitive source privately without quoting it.

Keep the changelog idempotent. Read the existing file before editing. Update an equivalent entry or skip it. If absent, start a concise Keep a Changelog file. Use the appropriate unreleased or named version section.
