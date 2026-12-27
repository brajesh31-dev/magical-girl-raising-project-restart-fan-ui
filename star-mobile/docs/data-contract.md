# Star Mobile: actual DOM state and data contract

[Implementation](../star-mobile.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#spacing` | input; type=range; min=25; max=80; value=55 | input: horizontal decorative spread |
| `#drop` | input; type=range; min=30; max=150; value=90 | input: mock drop coordinate |
| `#rot` | input; type=range; min=0; max=180; value=0 | input: glyph rotation |

No native select options.

## Declared outputs

- `#summary` (span)
- `#stars` (g)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native spacing25–80, drop30–150, rotation0–180 update three fixed abstract stars and lines. Summary selected spacing only. Each group x differs by −spacing/0/+spacing; middle drop has decorative extra20. Rotation applies to text glyphs only, not lines. This is static vector ornament, not real sky, suspension, physical construction or measurements.

## Edge behavior

The angle parameter only rotates glyphs around their own toy centers. Middle extension fixed20 local units. Spacing is abstract difference, not real measurement or safe mounting parameters. No animation, fabrication, scientific instruction or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
