# Mosaic Painter: actual DOM state and data contract

[Implementation](../mosaic-painter.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#paint` | select; no declared attributes | read selected decorative paint on tile click |
| `#undo` | button; no declared attributes | click: previous array |
| `#clear` | button; no declared attributes | click: snapshot then white all |

- `#paint`: Rose (`#dc87b7`), Lavender (`#a799e2`), Mint (`#79cabb`)

## Declared outputs

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private 25-cell array initially white; activating tile assigns selected native paint color and pushes previous full array snapshot. Summary counts nonwhite cells (not distinct colors or number of strokes). Clear saves snapshot then empties to white; Undo pops previous state. No per-cell white option; no physical mosaic manufacture, pigment recipe or file output.

## Edge behavior

Changing paint does not mutate existing cells. Repainting same current color records history even if count unchanged; Clear empty also records snapshot and is undoable. Undo restores array only not selected paint. Native disabled guards empty history; no actual tile construction or download.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
