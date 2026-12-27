# Picnic Layout: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated native buttons named Place N: empty or selected pattern, aria-pressed occupancy. Entire grid replaced on activation without explicit focus restoration; clear and select persist. Text summary and accessible labels independent of symbols/color.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Choice does not mutate previously occupied tile. Clearing occupied place followed by second click replaces with chosen pattern; not direct overwrite. No undo or persistence. Decorative layout only, no real planning, availability or purchase.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
