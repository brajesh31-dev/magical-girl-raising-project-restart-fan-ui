# Bead Length: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Native bead count 2–20, size and gaps generate n decorative spans and text n×size+(n−1)×gap in mock mm. CSS multiplies each size/gap by three pixels, not actual physical scale. Zero gap valid. No manufacture, craft safety or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#number` | `HTMLInputElement` | type=range, min=2, max=20 |
| `#size` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#gap` | `HTMLInputElement` | type=range, min=0, max=5 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#beads` | `HTMLDivElement` |  |
| `#length` | `HTMLParagraphElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](bead-length.js)
