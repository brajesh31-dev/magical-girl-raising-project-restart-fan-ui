# Paper Fold: native DOM API

[Source](index.html) · [Runtime](paper-fold.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#folds` | input; type=range; min=3; max=12; value=6 | input: decorative motif count |
| `#angle` | input; type=range; min=12; max=55; value=30 | input: path spread parameter |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#fold` (svg)
- `#status` (p) role=status

Native folds3–12 sets number of identical decorative SVG paths rotated around fixed center by i×360/n. Angle range12–55 changes permitted mock geometry parameter on path horizontal offsets; not actual physical fold angle or crease measurement. Alternating fixed fills. Summary count of paths. No fabrication, physical technique or materials.

Fold count is number of illustrative shape nodes; geometry parameter labelled angle changes base x spread, not measured angle. Rotation spacing independent of parameter. No physical folding method, real paper calculation or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
