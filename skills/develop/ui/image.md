# UI Source: image

Use the supplied image or project file. If it is missing, ask for that reference or an agreed substitute before building. Preserve its composition, including minimal screens. Infer responsive and accessible behavior missing from the reference and label estimates. Compare renders at matching dimensions.

### A0: Multiple images?

If more than one image, identify what each represents before analysis:
- **Same UI at different widths** → responsive breakpoints: extract layout changes per width, feed Phase 3
- **Same UI in different states** → default/hover/active/error: extract the visual diff per state, feed Phase 4
- **One light and one dark** → identify corresponding roles in each supported theme.

Then run A1 on the primary (default/light) image.

### A1: Extract tokens from the image

Separate measurements from estimates. Use tools when available to sample exact values.
- **Colors**: canvas, surfaces, ink, body, muted, accent, pressed state, border, semantic colors
- **Typography**: family if recognizable, measured scale, weights, line heights and letter spacing
- **Spacing**: observed unit, padding, gaps, section rhythm and container width
- **Geometry**: radius per element type, border widths, shadows (`x y blur spread color/opacity`), gradients, backdrop blur
- **Motion**: follow the brief or theme. A still image cannot establish timing.
- **Mode**: light or dark, contrast level, sharpness

### A2: Resolve conflicts before writing

Compare observed values with existing tokens and verify contrast. For a material conflict, offer to extend the local theme, update a shared token or retain the current value. Recommend the smallest compatible change and explain its impact.

Apply values using the project's token names. Record shared direction and the theme pointer in `design.md` when establishing or changing the system.
