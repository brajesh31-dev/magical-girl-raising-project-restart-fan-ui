# Mosaic Painter: native DOM API

[Source](index.html) · [Runtime](mosaic-painter.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#paint` | select; no declared attributes | read selected decorative paint on tile click |
| `#undo` | button; no declared attributes | click: previous array |
| `#clear` | button; no declared attributes | click: snapshot then white all |

- `#paint`: Rose (`#dc87b7`), Lavender (`#a799e2`), Mint (`#79cabb`)

Declared output nodes:

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p) role=status

Private 25-cell array initially white; activating tile assigns selected native paint color and pushes previous full array snapshot. Summary counts nonwhite cells (not distinct colors or number of strokes). Clear saves snapshot then empties to white; Undo pops previous state. No per-cell white option; no physical mosaic manufacture, pigment recipe or file output.

Changing paint does not mutate existing cells. Repainting same current color records history even if count unchanged; Clear empty also records snapshot and is undoable. Undo restores array only not selected paint. Native disabled guards empty history; no actual tile construction or download.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
