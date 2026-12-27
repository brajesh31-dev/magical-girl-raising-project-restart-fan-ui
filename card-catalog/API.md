# Card Catalog: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Four fixed decorative cards filtered by lowercase untrimmed title query and exact kind, sorted A–Z or Z–A by title. All clears category restriction only; query retained. Card symbols and text are static, no real catalog lookup.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#sort` | `HTMLSelectElement` |  |
| `#kind` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#catalog` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](card-catalog.js)
