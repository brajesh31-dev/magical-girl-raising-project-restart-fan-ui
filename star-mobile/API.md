# Star Mobile: native DOM API

[Source](index.html) · [Runtime](star-mobile.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#spacing` | input; type=range; min=25; max=80; value=55 | input: horizontal decorative spread |
| `#drop` | input; type=range; min=30; max=150; value=90 | input: mock drop coordinate |
| `#rot` | input; type=range; min=0; max=180; value=0 | input: glyph rotation |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#stars` (g)
- `#status` (p) role=status

Native spacing25–80, drop30–150, rotation0–180 update three fixed abstract stars and lines. Summary selected spacing only. Each group x differs by −spacing/0/+spacing; middle drop has decorative extra20. Rotation applies to text glyphs only, not lines. This is static vector ornament, not real sky, suspension, physical construction or measurements.

The angle parameter only rotates glyphs around their own toy centers. Middle extension fixed20 local units. Spacing is abstract difference, not real measurement or safe mounting parameters. No animation, fabrication, scientific instruction or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
