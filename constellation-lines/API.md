# Constellation Lines: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Four fixed ornamental points. Connect reads unordered endpoint pair, identical endpoint and duplicate/reversed pair rejected without mutation; accepted pairs append, Undo removes latest. No actual astronomy, navigation, targeting, real coordinate calculations or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLSelectElement` |  |
| `#to` | `HTMLSelectElement` |  |
| `#connect` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sky` | `SVGSVGElement` | aria-label=Star map |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](constellation-lines.js)
