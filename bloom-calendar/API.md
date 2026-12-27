# Bloom Calendar: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Seven fixed weekday slots empty. Click empty assigns chosen flower, click occupied clears (not immediate replacement), changing flower only affects future empty slot clicks. Clear week resets. Text count nonempty days. No actual calendar, plant prediction or scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flower` | `HTMLSelectElement` |  |
| `#week` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#week` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](bloom-calendar.js)
