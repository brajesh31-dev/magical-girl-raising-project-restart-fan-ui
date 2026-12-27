# Rosette Studio: actual DOM state and data contract

[Implementation](../rosette-studio.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#petals` | input; type=range; min=4; max=16; value=8 | input: number of decorative ellipse nodes |
| `#size` | input; type=range; min=20; max=65; value=47 | input: abstract geometry size |
| `#alt` | input; type=checkbox; checked=None | input: alternate colors checkbox |

No native select options.

## Declared outputs

- `#summary` (span)
- `#rosette` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native count4–16, size20–65 and alternate checkbox. Rebuild n original ellipses with size-derived radii/center and evenly spaced decorative rotations around middle, then separate fixed center circle. Alternate enabled colors every odd index mint, others pink; disabled all pink. Summary petals only, no physical floral shape, measurement, fabrication or material guidance.

## Edge behavior

Center circle excluded from petal count; size is abstract SVG coordinate parameter, not physical measurement or actual petal length. Alternate changes fill only. No real botanical, material or jewelry crafting, no artwork export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
