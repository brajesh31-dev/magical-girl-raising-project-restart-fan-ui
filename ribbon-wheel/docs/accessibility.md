# Ribbon Wheel: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Labelled native ranges, textual percentages independent of wheel colors. Static ratio paragraphs rebuild, fields persist. #summary/status unmodified, use #ratios. Color wheel not an interactive input or accessible chart with direct data labels.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Displayed rounded proportions can sum99.9 or100.1. CSS uses unrounded cumulative stop values. Native inputs supply positive integer bounds; no separate validation or real color/material model. No file output.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
