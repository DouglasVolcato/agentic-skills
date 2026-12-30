# Scope Mode: add

## Add (enroll one ad hoc feature, lightweight)

Use `/scope <feature>` to track one agreed outcome in an existing product. If there is no plan and the engineer requested one feature, create only a minimal workspace plan with this row. Reuse the local structure when clear. No full inventory or product interview.

1. Check for the feature in the active workspace. Reuse an active row. Confirm a change of intent before reopening closed or dropped work. If the local structure is unclear, propose a mapping and wait before writing.
2. Capture profile, situation, useful action and observable outcome. Ask only about missing decisions that affect this request.
3. Inherit approach and tier where defined. Offer alternatives only for a material difference. Never repeat an inherited choice as another option.
4. Set `Needs spec?` with the invent test: would building it require a decision the engineer has not made? Yes for a provider/library choice, a data model, a cross cutting pattern, the design system, a whole page/screen with no spec yet, or behavior that is not trivial (search, filtering, recommendations). No only for pure implementation an existing `design.md`/spec/convention covers. Unsure → yes; `GA`/`Beta` tier → almost always yes. Resolve open UX in `/design <feature>` before `/architect <feature>`. Reuse current approvals.
5. For a new feature append one numbered `planned` row and section with intent, `Done when:` and its entry task. For an active feature update that section only. Reconcile the appropriate epic summary.
6. Report briefly (mode: add): the row, tier (inherited or overridden), approach (inherited or overridden), Needs spec, next command.
