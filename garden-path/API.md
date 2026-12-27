# Garden Path: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Abstract 4×4 puzzle starts fixed position, native direction buttons move one cell if in bounds and not a blocked decorative cell. Only accepted moves increment steps; reached goal changes summary but movement still allowed. Reset returns starting position/counter. No actual navigation, route or targeting advice.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#up` | `HTMLButtonElement` |  |
| `#down` | `HTMLButtonElement` |  |
| `#left` | `HTMLButtonElement` |  |
| `#right` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#path` | `HTMLDivElement` |  |
| `#steps` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](garden-path.js)
