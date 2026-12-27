# Event Overlap: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Four sliders model same fixed 180-minute track. Overlap max(0,min(endA,endB)-max(startA,startB)); touching endpoints zero. Track inline percentage offset/width, no real event booking, timeline calendar, notifications or actual scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#timeline` | `HTMLDivElement` |  |
| `#overlap` | `HTMLParagraphElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](event-overlap.js)
