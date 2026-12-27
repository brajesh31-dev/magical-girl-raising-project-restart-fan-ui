# Paper Fold: actual DOM state and data contract

[Implementation](../paper-fold.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#folds` | input; type=range; min=3; max=12; value=6 | input: decorative motif count |
| `#angle` | input; type=range; min=12; max=55; value=30 | input: path spread parameter |

No native select options.

## Declared outputs

- `#summary` (span)
- `#fold` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native folds3–12 sets number of identical decorative SVG paths rotated around fixed center by i×360/n. Angle range12–55 changes permitted mock geometry parameter on path horizontal offsets; not actual physical fold angle or crease measurement. Alternating fixed fills. Summary count of paths. No fabrication, physical technique or materials.

## Edge behavior

Fold count is number of illustrative shape nodes; geometry parameter labelled angle changes base x spread, not measured angle. Rotation spacing independent of parameter. No physical folding method, real paper calculation or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
