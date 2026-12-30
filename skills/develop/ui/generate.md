# UI Source: generated

### B1: Read the approved direction

Use the brief or spec's agreed mood, hierarchy, density, brand and reference. If a site or design guide is the stated source, read its relevant styles when accessible and verify contrast. An unavailable source needs a reported gap or an agreed substitute. If the experience still needs direction, suggest `/design <feature>` before changing the theme.

### B2: Derive and verify theme roles

Start from the chosen direction, current components and real content. Define only the roles the UI needs.

1. Choose the emphasis for the primary action. Build a hierarchy of canvas, surfaces, borders, text and muted text. Provide matching foregrounds for accent, success, warning, error and selection states.
2. Check rendered contrast for each text and control pair, including focus, error and selection, against `checklist.md`. Include both themes if supported. Adjust failed pairs and recompute. Record only measured ratios.
3. Choose fonts that cover the supported scripts. Size and space sample labels, long translations, numeric values and body copy in representative layouts. Use a consistent scale for rhythm, grouping and readable line lengths.
4. Derive radius, elevation and motion from component purpose. Preserve a nonvisual state signal as appropriate. Ensure focus and selection survive removal of shadow, gradient and animation.
5. Apply values in the real theme per B3. Record shared direction in `design.md` with actual source and theme paths.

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

### B3: Write the theme

Follow the project's styling system. Define semantic colors, icon sizes, type, spacing, geometry, elevation and motion as needed. Use existing theme switching and override only differences. Preserve explicit preferences when system appearance changes. Check native controls, dialogs, overlays, menus and charts alongside the main screen.
