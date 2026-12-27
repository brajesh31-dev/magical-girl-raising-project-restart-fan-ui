# Rosette Studio: native DOM API

[Source](index.html) · [Runtime](rosette-studio.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#petals` | input; type=range; min=4; max=16; value=8 | input: number of decorative ellipse nodes |
| `#size` | input; type=range; min=20; max=65; value=47 | input: abstract geometry size |
| `#alt` | input; type=checkbox; checked=None | input: alternate colors checkbox |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#rosette` (svg)
- `#status` (p) role=status

Native count4–16, size20–65 and alternate checkbox. Rebuild n original ellipses with size-derived radii/center and evenly spaced decorative rotations around middle, then separate fixed center circle. Alternate enabled colors every odd index mint, others pink; disabled all pink. Summary petals only, no physical floral shape, measurement, fabrication or material guidance.

Center circle excluded from petal count; size is abstract SVG coordinate parameter, not physical measurement or actual petal length. Alternate changes fill only. No real botanical, material or jewelry crafting, no artwork export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
