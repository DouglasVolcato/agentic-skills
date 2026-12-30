# UI Source: generated

### B1: Read the approved direction

Use the brief or spec's agreed mood, hierarchy, density, brand and reference. If a site or design guide is the stated source, read its relevant styles when accessible and verify contrast. An unavailable source needs a reported gap or an agreed substitute. If the experience still needs direction, suggest `/design <feature>` before changing the theme.

### B2: Derive the tokens, do not recall them

Derive values from the chosen direction and the project's constraints. The following defaults apply only where those leave room.

**1. Accent.** Choose ONE accent hue that fits the direction. Name the exact hex. A second accent is a decision, not a default; a system with one accent and a good neutral ladder looks more designed than one with three.

**2. Neutrals.** Build one lightness ladder for the whole system, from canvas to ink. Six steps, each a clear visual step from the last, all sharing a slight hue tint from the accent so the greys feel intentional rather than default:

| Token | Role | Light mode | Dark mode |
|---|---|---|---|
| `--color-canvas` | page background | lightest | darkest |
| `--color-surface` | card, panel, raised area | one step in | one step up |
| `--color-border` | hairline, divider | subtle against surface | subtle against surface |
| `--color-muted` | captions, placeholders | mid | mid |
| `--color-body` | secondary text | dark | light |
| `--color-ink` | primary text, headings | darkest | lightest |

Then the semantic pair `--color-success` and `--color-error`, and `--color-on-accent` for text sitting on the accent.

**3. Verify contrast before you write a single line of CSS.** This is the step that separates a derived system from a guessed one. Compute the WCAG ratio for each pair and state it:

- `--color-body` on `--color-canvas`: **4.5:1 minimum**
- `--color-ink` on `--color-canvas`: 4.5:1 minimum (it will pass easily; check anyway)
- `--color-muted` on `--color-canvas`: 4.5:1 if it carries meaning, 3:1 if purely decorative
- `--color-on-accent` on `--color-accent`: **4.5:1 minimum**. This is the one that usually fails.
- `--color-border` against `--color-surface`: **3:1** when the border is the only thing marking a control (an input, a button outline, a focus ring). A purely decorative divider may go lower.
- Large text (24px, or 19px bold) and icons: 3:1

Check each supported theme separately. Adjust failed pairs and recompute. Record verified ratios in the guide.

**4. Type.** One sans for the whole system unless the direction demands a display face; then two, never three. Use a modular scale rather than picked numbers, so the sizes relate to each other:

- Base 16px. Ratio 1.200 (minor third) for product UI, 1.250 for marketing, 1.333 for editorial.
- Line height 1.5 for body, 1.2 for display sizes. Tighter as size grows, never the reverse.
- Weights: three at most (regular, medium, bold). Letter spacing negative only above about 32px.

**5. Space.** A 4px base unit, an 8px rhythm. Every gap, pad, and margin is a multiple. Section spacing is its own larger step, not a random number.

**6. Radius and motion.** Three steps each, no more. Radius: small (inputs, buttons), medium (cards), full (pills, avatars). Motion: instant (about 80ms), base (about 160ms), slow (about 240ms), with one standard ease and one spring. Zero radius and zero motion are valid choices for a brutalist direction; say so deliberately.

**7. Write the values into the project's styling/theme system** (its token or theme file), per B3. That is the single source of truth for colors, typography, spacing, radius, shadows, and motion.

**8. Write `design.md` as art direction.** Use the actual theme path and omit unmeasured ratios.

```yaml
---
name: <style>-design-system
source: derived              # or agreed source and brief revision
character: "<2 to 3 sentences: the visual personality and mood>"
tokens: "<path to the actual theme>"
contrast: "<the ratios you verified, e.g. body 7.1:1 light / 8.4:1 dark; on accent 5.2:1>"
---

## Build mandate
<primary task, visible action, essential context, useful states, what to leave out>

## Character & direction
<what makes this system distinct: the mood, the personality, the one or two moves that define it>

## Composition patterns
<how pages are assembled here: app shell, section rhythm, how auth / landing / list / detail pages lay out>

## Component & usage rules (do's and don'ts)
<accent usage (primary actions only, never decoration), elevation (hairline borders vs shadows), spacing rhythm, button and card conventions>

## Responsive & accessibility direction
<any project specific direction beyond the implementation defaults>
---
```

Fill the relevant sections with project specific direction. Omit placeholders and raw values.

### B3: Write the token file

Write the token values into the project's styling/theme system, however this platform expresses tokens (CSS custom properties in a stylesheet on web; the theme or token object elsewhere). Define:
- All colours (light theme): canvas, surface, ink, body, muted, accent, on accent, border, success, error
- Icon sizes: small, medium, large
- Typography: the type family, a size scale, a weight scale
- Spacing: the scale from the smallest step to the section step
- Radius: the steps from small to full
- Motion: the durations from instant to slow, plus the easings

Where dark mode is supported, use the platform's existing theme mechanism. Override only the tokens that differ.

---
