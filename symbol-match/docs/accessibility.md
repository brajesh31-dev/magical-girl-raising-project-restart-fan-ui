# Symbol Match: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated card buttons names Card N plus shown symbol when revealed. Native disabled for shown/matched and all during mismatch; persistent Hide and Reset recover. Draw rebuilds without explicit focus restoration; verify Tab after reveal. Text summary independent of symbol color.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Hide enables even after first reveal, allowing one-card conceal. Correct pair disables permanently until Reset. Wrong pair does not clear automatically. Native disabled guards raw shown callback; do not bypass. Fixed sequence not random, no scoring records or file output.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
