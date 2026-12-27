# Star Mobile: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native ranges with labels, static SVG and textual spacing summary. Drop and rotation need read native values, not summary. Inputs persist while SVG children rebuilt. No per-star interactivity, no audio or real orientation inference.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: The angle parameter only rotates glyphs around their own toy centers. Middle extension fixed20 local units. Spacing is abstract difference, not real measurement or safe mounting parameters. No animation, fabrication, scientific instruction or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
