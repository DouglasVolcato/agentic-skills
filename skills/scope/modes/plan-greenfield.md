# Scope Plan Route: greenfield

Greenfield: decompose the whole MVP from scratch, foundations first. Apply the foundations first sequencing below at Step 4 of `plan.md`, after the build approach is chosen in Step 3.

## Foundations first sequencing (a principle every build approach obeys)

No approach starts a feature slice before the ground it stands on exists (working skeleton before features). Lead with these explicit foundation features (never buried sub tasks), default order below (cheaper foundation precedes what depends on it). Stack decided + project scaffolded before `/audit` runs: `/audit` seeds root `AGENTS.md` conventions + tooling from the real project.

1. **Standards preferences**: light preferences that can't be inferred (architecture style leanings, formatting taste). Keep light; may fold into the stack feature rather than its own row. Heavy convention + tooling capture is `/audit`, after scaffold. `Needs spec: no`.
2. **Stack and architecture**. One row with two boxes in order, `Decide the stack (spec)` via `/architect <foundation>` and `Scaffold from the decision` via `/develop scaffold`. The spec records the decision. The scaffold installs only what the first slice needs. Confirm it starts before capturing conventions.
3. **Coding standards and tooling**. First `/audit` captures conventions. Then `/scope` reconciles `Capture:` and `Setup:` on that row. Use `/develop tooling` only for pending setup. `Needs spec: no`.
4. **Data model**: for stored domain data, cover core entities, relationships and persistence explicitly (`Needs spec: yes`). For a static site without such data, skip storage and database work.
5. **Design system / UI foundation**: for meaningful UI, suggest `/design` if direction is open. Reuse an approved concept. `/architect` specifies the foundation, then `/develop` establishes `design.md`, theme and base components before dependent pages (`Needs spec: yes`).
6. **Walking skeleton slice**: a thin path through the actual layers doing one useful thing (e.g. DB → API → UI for an app, content → contact link for a static landing page). Tier `Beta`; usually leans on the foundation specs. Under Tracer Bullet it merges with the first real slice (below).

Then the feature slices, ordered and phased per Step 3. Phasing column: `Foundation`, `Skeleton`, the slice/journey (e.g. `Slice 2`), or `Deferred`; Order column: integer build sequence across the whole scope.

Shape the slices exactly as the chosen approach's persona directs (`approaches/<name>.md`, already read in Step 3 of `plan.md`, whose role you have adopted). The approach changes WHAT the slices are, not just labels: every capability as its own fully built feature with `Slice 1 … Slice N` stapled on has NOT honored the approach. Follow the persona's decomposition rule, its first slice or deliverable, its real vs deferred split, and its sequencing, and let its worked example calibrate the shape.

Whatever the approach, most rows do NOT each need their own spec: the early slice rests on the foundational specs (data model, auth), and later slices usually extend a decided pattern. Still apply the invent test per row, but expect far fewer `Needs spec: yes` rows than a flat feature list; nearly every row needing one means you decomposed into full features, slice again.
