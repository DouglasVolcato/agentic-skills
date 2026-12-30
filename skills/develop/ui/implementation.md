# UI Implementation Phases

## Font installation

Read the actual theme's font tokens. System fonts need no action. For proprietary fonts check for usable local files and rights. If missing, follow the agreed substitute or disclose the proposed swap.

| Proprietary | Substitute |
|---|---|
| Futura / Futura ND | Jost |
| Circular | DM Sans |
| Helvetica Now | Inter |
| Söhne / Graphik | Inter |
| GT Walsheim | Nunito |
| Canela | Playfair Display |
| Tiempos | Libre Baskerville |
| SF Pro | Inter |

A proprietary font not in this table: substitute the closest free font of the same classification (geometric sans → Jost/Poppins, grotesque/neo grotesque → Inter/Manrope, humanist sans → Source Sans, transitional/old style serif → nearest free serif) and say what you swapped.

**Loading:** load the family through the platform's font mechanism (its font loader or bundler on web, its font registration/asset system elsewhere), then point the type token (e.g. `--font-sans`) at what loaded.

---

## Asset resolution (run before Phase 1 if the UI needs imagery)

Resolve where hero images, avatars, product/gallery photos, logos, illustrations, and background media come from before building markup, so you don't hardcode broken paths or invent files.

**Step 1: Does this build need image/media assets at all?** Pure form, table, or text layout: skip this section.

**Step 2: Look for matching project assets** (your file tools): search (ignoring `node_modules`, `.git`) for directories named `assets`, `images`, `img`, `media`, or `public`; scan them for filenames plausibly matching what the UI needs (hero, avatar, logo, product, …). Also check `design.md`/the design reference for named or pictured assets.

**Step 3**. Follow the agreed source or fallback. If required assets are missing and no fallback is authorized, ask once. Recommend real approved assets for release. Keep placeholders to agreed prototypes.
- **question**: "This UI needs <list what, e.g. a hero image + 3 product photos> but I found no matching assets in the project. How should I source them?"
- **header**: "Assets"
- **options**:
  1. `I'll add the assets`: "Stop and let me drop real files in. Tell me the exact paths/filenames to reference and I'll wire them when they're added." → list the precise paths you'll expect (e.g. `public/hero.jpg`, `public/products/{1,2,3}.jpg`), then pause for the engineer.
  2. `Use placeholder service`: "Wire dynamic placeholders from a stock/placeholder service so the layout is real now; swap later." → use a reputable service (below), correct dimensions, descriptive `alt`.
  3. `Local solid/gradient placeholders`: "No external requests, use CSS gradient/blocks at the right aspect ratios as stand-ins." → design tokens, never raw hex.

The tool appends "Other" automatically.

**Placeholder assets** (option 2), pick per need, correct dimensions, swappable behind one token/constant: use placeholder sources appropriate to the platform (on web, a reputable placeholder or stock photo/avatar service; elsewhere, bundled placeholder assets or the platform's asset catalog). For logos/illustrations use a neutral local placeholder, never a random remote logo.

Placeholder rules: real `width`/`height` (or aspect-ratio box) to avoid layout shift; meaningful `alt` describing the intended content, not "placeholder"; centralise URLs/paths in one constant or token so the swap to real assets is one edit. Note placeholders and where to replace them in the report.

---

## Placeholder data (Facade / UI shell first builds)

Applies only when the UI stands up before its data source exists: the Facade mode (build the shell, wire it later), or any slice genuinely built ahead of its backend. Under end to end / tracer bullet the data layer lands in the same slice: bind to the real source, skip this. With no real data source yet, bind the page to a clearly marked local mock module so it renders fully; don't block on the backend and don't invent a real data layer here:

- Mock data in one obvious place, e.g. `lib/<feature>.placeholder.ts` (or `mocks/`), exporting typed objects shaped like the real data the spec specifies, so the swap to the real source is a single import change.
- Cover the real states (populated list, empty list, loading, error) so those UI states are built now.
- Mark it unmistakably (a `// PLACEHOLDER: replaced by <feature>'s data-integration sub-task` header) and note it in the report.

When the real source lands, swap the mock for the real query or action in the product flow. Never connect an interactive tutorial to live actions.

---

## Implementation phases

### Phase 0: Compose around the task

Trace the path from entry to outcome against the approved brief and spec where applicable. Preserve hierarchy and brand through the project's typography, spacing and controls. Use concise action labels. Keep instructions only where a choice, consequence or recovery needs explanation. Never add filler, fictitious testimonials, extra panels, secondary calls to action or footers just to occupy space.

Apply these patterns only to the requested flow.

- **Wizard**. Group fields by decision. Keep the current step and attainable progress clear. Validate locally before advancing and focus the first error. Back preserves valid input, including after a failed request. Reconcile dependent fields if an earlier answer changes. Allow review and editing. Guard the final action against duplicate submissions and accidental Enter on earlier steps.
- **Guided tutorial**. Offer a short, skippable path with stable targets and focus management. Reposition on resize or scroll. Missing or inaccessible target → skip safely or exit. Support keyboard, Back and replay. Restore focus and the prior UI on exit without losing a real draft.
- **Tour isolation**. Use fictional data in a separate memory store with simulated actions. Block access to real handlers and transports, including forms, Enter, autosave, queued retries, uploads, analytics, notifications, payments and persistent storage. A visual overlay alone is insufficient. Discard demo state on exit or reload. If isolation cannot be guaranteed, provide a static walkthrough. Never create real records and delete them afterward.

### Phase 1: Semantic structure

Build from the platform's semantic, accessible primitives: for each piece of content use the element or component that most precisely describes it, because that meaning is what assistive tech relies on, not a generic container styled to look right.

- **Landmarks and hierarchy**: one primary content region and one primary title per screen; a correct heading/section order that never skips levels; structure comes from semantics, visual size from styling.
- **Action vs navigation**: use the platform's real action primitive for anything that acts (submit, toggle, open) and its real navigation primitive for anything that navigates; never fake one with a styled tap target.
- **Content primitives**: use the platform's list, table, media, time/date, and disclosure (accordion, modal) primitives for those content types rather than repeated generic containers.

(On web this is semantic HTML: one `<main>` and one `<h1>`, `<button>` vs `<a href>`, `<ul>`/`<ol>`, `<table>` with headers and scope, `<figure>`, `<time>`, `<details>`/`<dialog>`, `<progress>`/`<meter>`; other platforms have their equivalents.)

**Component build type application:** *Component*: props contract first, exported the codebase's way, no layout wrapper, no navigation imports. *Screen*: include the primary content region, integrate with the platform's navigation system, loading / error / empty states at top level.

---

### Phase 2: Token application

Every visual value (colour, font, size, spacing, radius, shadow, duration, easing) comes from a token in the project's styling/theme system. No raw literal that duplicates a token.

Check the changed files against the theme and `design.md`. Replace hardcoded duplicates with token references. Preserve genuine one off constants.

---

### Phase 3: Responsive layout

Adapt the layout to the container/screen size using the platform's layout system.

- Start from the smallest size and layer up. Use the project's breakpoints. Keep the main action reachable with zoom, the virtual keyboard and safe areas. Let long content scroll and reflow. Preserve table actions, navigation and filters when changing layout.
- Path A images at multiple widths: use the layout changes extracted in A0.
- Minimum touch target for any interactive element: about 44 by 44 (points/px); reach it with padding without changing the visual size.
- Keep body text readable (about 16px equivalent) at every size.
- Prefer the platform's layout primitives (grid, stack, flex) over manual margins; constrain the content container's width and center it.
- Constrain long form text line length (about 60 to 75 characters); never let it stretch full width on large screens.

---

### Phase 4: States and motion

Give each applicable state a distinct treatment.
- **Default**: base token styles.
- **Hover** (where a pointer exists): a token driven shift; keep the affordance.
- **Focus visible**: a clear focus ring/indicator using an accent token, on keyboard/assistive focus.
- **Active / pressed**: a deeper token shift.
- **Disabled**: muted token styles, and expose the disabled state through the platform's accessibility API.
- **Loading**: skeleton or spinner, and announce it through the platform's live region/status mechanism.
- **Error**: an error token treatment with the message tied to the field through the accessibility API.
- **Empty**: an informative empty state, never blank space.

Use motion to indicate a change in state or a spatial relationship. Follow theme timings and honor reduced motion. Never rely on hover or animation alone.

For planned **3D or effects**, keep the main action and content usable independently. Render a lightweight frame first. Load expensive layers only as needed, pause offscreen or when hidden, allow interruption, release resources on exit. Measure the agreed budget on the target sizes. Lower resolution or complexity if exceeded and fall back to ordinary controls and a static view when unavailable or reduced motion is requested.

---

### Phase 5: Accessibility (platform native)

Check each supported theme separately.

**This section and `checklist.md` do different jobs.** This is the reference for HOW to build it; `checklist.md` is the pass/fail gate you work through before reporting, and it owns the thresholds (contrast ratios, touch target sizes, focus indicator). Read them there rather than restating them here.

Build accessibility with the platform's own semantic primitives and accessibility API. The requirements are the same on every platform; the mechanics are the platform's (on web that is ARIA over semantic HTML; mobile toolkits expose the same ideas through their own accessibility properties):

- **Operable without a pointer.** Every interactive element is reachable and operable by keyboard (web/desktop) or the platform's assistive navigation (mobile), in reading order. Composite widgets (tabs, menus, dialogs, accordions, listboxes) follow the platform's accessibility guidance for that pattern. Opening an overlay moves focus into it and returns focus to the trigger on close; offer a skip to content affordance where the platform has one.
- **Name, role, state.** Prefer native accessible primitives; supplement with the accessibility API only to fill gaps: an accessible name for a control with no visible label (an icon only button), a description for hint/error text, the expanded/selected/checked/disabled state of a control, and live announcements for dynamic updates at the right urgency (alert for errors, status for non urgent). Hide decorative elements from assistive tech.
- **Images and media.** A meaningful image carries a description of its content and purpose; a decorative one is hidden from assistive tech; a complex visual gets a longer description nearby.
- **Content hidden but announced.** Expose content to assistive tech that is not shown visually using the platform's visually hidden mechanism, never one that also hides it from assistive tech.
- **Screen metadata and direction.** Set the platform's per screen metadata (language, a unique descriptive title/label), and support right to left layouts using the platform's direction aware layout, not hardcoded left/right.

---

### Phase 6: Inspect the result

- Render phone and desktop layouts when possible. Compare with the source, actual theme, agreed ACs and brief revision. Check focus order, touch, overflow, long content, zoom and the relevant failure states. Fix defects within the agreed scope and repeat affected checks.
- Wizard → exercise Back, correction, keyboard submission, error recovery and repeat clicks. Confirm only one final operation in an isolated test fixture.
- Tutorial → in an isolated test harness monitor writes, outbound actions and storage across click, Enter, cancellation, missing targets, completion, reload and replay. Require zero real side effects, including delayed work. Verify baseline data and drafts are unchanged. Never test possible writes against production.
- Effects → exercise reduced motion, unavailable graphics, interrupted transitions and touch navigation. Confirm the same task remains possible.

## Report

Give the outcome, relevant paths and next step. Include the brief revision when used. Mention any defects fixed, substitutions or unresolved checks. Record missing visual or runtime evidence as `NOT_RUN` or `BLOCKED` with the reason. Never infer accessibility compliance or visual fidelity from code alone.
