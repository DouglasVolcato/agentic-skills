# UI implementation

## Sources and assets

- Use the actual theme's fonts. Check usable files, glyph coverage and rights. Disclose substitutions. Load through the project's existing mechanism and update the relevant token.
- Use approved assets with reserved dimensions, responsive sizing and meaningful alternatives. If essential assets are missing, ask once for a source or authorized fallback. Recommend real assets for release. Label any temporary prototype assets and centralize their paths.
- For a Facade awaiting data, use one clearly marked local mock matching the agreed shapes and states. Replace it at integration time. Keep tutorial data isolated permanently.

## Phase 0. Compose around the task

Follow the approved brief and relevant ACs from entry to outcome. Select the primary action by role, permissions and current conditions. Keep the information needed to decide visible, including any cost, consequences and related items. Offer optional detail on demand. Avoid filler, invented proof and redundant instructions.

Distinguish a first visit from a missing prerequisite, a filtered list with no matches, invalid input, denied access and a completed task. Offer the relevant next action such as clearing filters. Let completion stand on its own. Keep contact links faithful to the intended audience and message. A click proves interaction alone.

### Forms and wizards

Use persistent labels, appropriate input types, autocomplete where safe and field specific errors tied to their controls. Validate on the authoritative side too. Move focus to an error summary or the first invalid input on failed submission. Preserve correct values through correction.

Group a wizard by decision. Show attainable progress and validate each step. Back preserves entries. Reconcile dependent values after earlier changes. Allow review, correction and cancellation. Make the final submission explicit and guard against accidental Enter and repeat clicks.

### Guided tutorials

Use stable targets, one simulated action per step and keyboard controls for Back, Skip, Exit and replay. Reposition on resize or scroll. Skip missing targets or leave safely when access changes. Restore the prior UI and focus without losing an authorized draft.

Use fictional data in isolated memory. Block access to real handlers, forms, autosave, retries, queues, uploads, analytics, payments, notifications and persistence. A mask alone cannot isolate a live button. Discard demo state on exit or reload. If isolation is uncertain, provide a static walkthrough. Never create then delete real records.

## Phase 1. Structure and equivalent controls

Use native landmarks, headings, lists, tables, links, buttons and dialogs. Preserve ordinary navigation, modified clicks and direct links. Keep essential public content and contact usable if scripts fail. Only reveal optional controls once they work.

Route drag, swipe, touch, keyboard and visible alternatives through the same operation and authorization checks. Keep the description, selection, visual highlight and accessible state in sync. Give charts a readable equivalent with values, units and period. Keep decorative copies out of the accessibility tree and focus order.

## Phase 2. Theme and language

Reuse actual theme tokens for repeated values. Preserve supported themes, system preference and explicit overrides. Keep action, focus and selection identifiable without color or lighting, including forced colors. Never reset task state on a theme change.

Use the project's locale sources for labels, plural forms, live messages, errors and accessible names. Format dates, numbers, amounts and units using the correct locale and business timezone. Preserve canonical values through formatting. Map a language switch to the equivalent resource even when its URL changes. Respect text direction.

## Phase 3. Responsive layout and return paths

Start narrow, use project breakpoints and follow supplied layouts at matching sizes. Reflow long content without clipping controls or restricting zoom. Account for safe areas, orientation and the virtual keyboard. Preserve available actions and filters when tables change shape.

On return from detail, reload or a direct link, restore only validated, authorized context. Keep private input out of URLs. Restore filters, scroll position and focus by stable item identity after layout settles. If the item disappeared, use the nearest permitted target or list heading and explain as appropriate.

On logout, account or tenant change, invalidate private caches, drafts, pending callbacks and saved navigation state. Recheck access before rendering, including history restoration. Never show a previous user's content during loading.

## Phase 4. Feedback, delayed work and motion

Use distinct default, hover, focus, pressed and disabled treatments. Announce meaningful changes. Bind each request to its account, item, operation and input revision. Ignore obsolete replies and never let a late response overwrite a newer draft.

| Outcome | User feedback and recovery |
| --- | --- |
| Pending | Show progress or receipt and prevent duplicate effects. |
| Confirmed | Show only the recorded result. Clear only the submitted draft revision. |
| Rejected | Explain correction and keep safe input. Changed terms require a fresh decision. Lost access stops the action. |
| Unknown | A lost reply or monitor does not establish failure. Offer a status check, reconcile before retry and reuse the same operation for a safe replay. |

Never assume abandoning a pending view cancels the underlying work. Reconcile affected views after changes. Explain intentional differences in period, filters or refresh delay.

Use motion to clarify state. Honor reduced motion and avoid autoplay under that preference. Keep essential actions independent of hover and graphics. For planned 3D, start with a lightweight frame, load expensive layers on demand, allow interruption, pause offscreen or when hidden and release resources on exit. Measure the agreed budget. Simplify or switch to a static view on slow devices, context loss or missing assets.

## Phase 5. Accessibility

Apply `checklist.md` to the affected states in each supported theme. Prefer native semantics and supplement only missing names, roles or states. Use a unique screen title, language and logical reading order. Offer a way past repeated navigation.

## Phase 6. Inspect the result

Render phone and desktop when possible. Compare to the agreed source and revision. Check keyboard, touch, zoom, long translations, theme changes and relevant failures. Fix defects within scope and repeat affected checks. Use isolated fixtures and intercept external actions before launch.

- Forms → exercise Back, correction, Enter, repeated submission and cancellation. Change a condition in a second session. No old confirmation may apply new terms.
- Delayed actions → lose the response after a write, edit again, reconnect and reload. Verify one effect, preserved newer edits and consistent results across relevant lists, totals and exports.
- Continuity → return to a filtered item, remove it, then repeat after language or account changes. Check focus and private data isolation.
- Tutorials → monitor attempts at real effects, including delayed work, on click, Enter, interruption, missing target, reload, completion and replay. Even a blocked attempt fails. Verify unchanged real data and drafts. Skip execution if isolation is unavailable.
- Alternatives → compare gestures with accessible controls. Disable scripts or graphics as applicable. Check contact destinations and parameters without sending messages. Test interrupted animation and reduced motion.

## Report

Give the result, relevant paths, brief revision if used and next step. Disclose substitutions, defects fixed and unavailable checks with reasons. Use `NOT_RUN` or `BLOCKED` for missing evidence. Never infer visual fidelity or accessibility compliance from code alone.
