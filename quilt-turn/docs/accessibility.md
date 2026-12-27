# Quilt Turn: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated native tile button named Quilt tile N rotated degrees; inner triangle visual separate. Rebuild all buttons without explicit focus restoration, including when tile rotates. Reset persistent. Text alignment count and degrees in accessible name.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Rotation index wrap, not unconstrained angle. Alignment count is local check for zero only; solved state remains editable. Re-render creates replacement triangle nodes so CSS transition may not compare prior transform on same DOM element. No claim of actual animation continuity, physical orientation or craft instruction.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
