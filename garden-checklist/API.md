# Garden Checklist: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Starts one incomplete invented task. Add trims nonempty title, appends (duplicates allowed), clears field; generated checkbox toggles record. Remove completed filters entire array deleting done tasks; progress max max(1,count), summary complete/total. No account, calendar or actual work order.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#new` | `HTMLInputElement` | maxlength=60 |
| `#add` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#tasks` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tasks` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](garden-checklist.js)
