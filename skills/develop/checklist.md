# UI Accessibility and Token Checklist

Apply in Phase 5 to relevant states. Verify with native semantics and accessibility tools where available. Identify any required check lacking evidence.

---

## Operable without a pointer (required)

- [ ] Every interactive element is reachable and operable without a pointer (keyboard on web/desktop, the platform's assistive navigation on mobile), in reading order
- [ ] Primary activation and dismissal work (activate a control, dismiss/close an overlay)
- [ ] Composite widgets (tabs, listboxes, menus, radio groups) are navigable per the platform's guidance for that pattern
- [ ] Trap focus only in modal dialogs. Keep nonmodal panels escapable.
- [ ] After an action removes the focused element, focus moves to a logical next target, never lost

## Focus visibility (required)

- [ ] Every focusable element has a visible focus indicator in all states
- [ ] A default focus indicator is never removed without a custom one replacing it
- [ ] The focus indicator is visually distinct: clearly thick and at least 3:1 contrast against adjacent colour

## Semantic structure (required)

- [ ] Headings/sections reflect content hierarchy, never chosen for visual size, and never skip a level
- [ ] Actions use the platform's real action primitive; navigation uses its real navigation primitive; never a styled generic container faking one
- [ ] Repeated item sets, tabular data, and landmark regions use the platform's real list, table, and landmark primitives, not generic containers
- [ ] Related form fields are grouped the platform's way

## Labels and accessible names (required)

- [ ] Every input control has an associated, persistent label (a placeholder is not the only label)
- [ ] Icons, counts and repeated controls have meaningful accessible names including item context where needed.
- [ ] Meaningful images carry a description of content and purpose (not the filename, not "image of"); a linked image describes its destination
- [ ] Decorative images and icons are hidden from assistive tech

## Name, role, state (use the accessibility API only where native semantics fall short)

- [ ] Genuinely custom widgets expose their role
- [ ] Toggle/disclosure controls expose their expanded/collapsed state and, where supported, what they control
- [ ] Regions that update dynamically announce through the platform's live region mechanism, at the right urgency (alert for errors, status for non urgent)
- [ ] Controls that are disabled, required, or invalid expose that state, and an invalid field is tied to its error message
- [ ] Visual copies do not repeat focus stops or announcements. Every original destination stays reachable.

## Colour contrast (required)

- [ ] Normal text (< 18pt / < 14pt bold): contrast ratio ≥ 4.5:1 against background
- [ ] Large text (≥ 18pt / ≥ 14pt bold): contrast ratio ≥ 3:1 against background
- [ ] Control boundaries (input borders, button outlines, focus indicators): ≥ 3:1 against adjacent colours
- [ ] Placeholder text remains readable and never replaces an input label.
- [ ] Selection and feedback survive forced colors and missing visual effects. Provide a visible cue beyond color.

## Modal dialogs (required when applicable)

- [ ] The overlay exposes its dialog role and an accessible name (its visible title), and a description if present
- [ ] Focus moves into the overlay when it opens, to the first control or the dialog itself
- [ ] Focus is trapped inside while open
- [ ] It can be dismissed the platform's way (e.g. Escape on web)
- [ ] Focus returns to the trigger on close, or to the next logical target if it disappeared.

## Token discipline (required)

- [ ] Repeated values use real theme tokens. No raw colors in components. Tokens may define literal values.
- [ ] Missing roles are resolved in the actual theme. Unresolved conflicts are reported, never hidden behind a placeholder.

## Responsive (required for responsive UI)

- [ ] No unintended overflow at the smallest supported screen width
- [ ] Touch targets ≥ 44 by 44 at that size
- [ ] Body copy readable (about 16px equivalent) at that size
- [ ] Images do not overflow their container
- [ ] Data heavy content has a small screen strategy (scroll, card layout, etc.)

## States and recovery (when applicable)

- [ ] Loading, rejection, success and unknown outcomes have distinct accessible feedback.
- [ ] Empty data, no matches and invalid input offer the right recovery. Completed tasks signal completion.
- [ ] Returning, switching themes or changing language preserves permitted context. Changing accounts clears private state.
