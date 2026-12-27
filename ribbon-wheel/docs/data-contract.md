# Ribbon Wheel: actual DOM state and data contract

[Implementation](../ribbon-wheel.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=range; min=1; max=10; value=3 | input: Raspberry toy weight |
| `#b` | input; type=range; min=1; max=10; value=3 | input: Lavender toy weight |
| `#c` | input; type=range; min=1; max=10; value=4 | input: Mint toy weight |

No native select options.

## Declared outputs

- `#summary` (span)
- `#wheel` (div)
- `#ratios` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three independent ranges1–10 determine shares as100×each/total, no zero denominator under native bounds. Builds conic-gradient with first two cumulative percentage stop boundaries; textual three percentages independently rounded to one decimal. Default3,3,4 produces30.0/30.0/40.0. Decorative CSS ratio visualization only, not real materials, color mixing, physical properties or measurements.

## Edge behavior

Displayed rounded proportions can sum99.9 or100.1. CSS uses unrounded cumulative stop values. Native inputs supply positive integer bounds; no separate validation or real color/material model. No file output.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
