# Flower Workshops: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Add trims nonempty invented workshop name and native room/time slot; rejects duplicate room+time pair, no date or duration logic. Remove splices chosen row, Add fields retained and previous status may persist after remove. No real reservation, workshop, event booking/payment or external communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` |  |
| `#room` | `HTMLSelectElement` |  |
| `#time` | `HTMLSelectElement` |  |
| `#book` | `HTMLButtonElement` |  |
| `#schedule` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](flower-workshops.js)
