# Ribbon Wheel: native DOM API

[Source](index.html) · [Runtime](ribbon-wheel.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=range; min=1; max=10; value=3 | input: Raspberry toy weight |
| `#b` | input; type=range; min=1; max=10; value=3 | input: Lavender toy weight |
| `#c` | input; type=range; min=1; max=10; value=4 | input: Mint toy weight |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#wheel` (div)
- `#ratios` (div)
- `#status` (p) role=status

Three independent ranges1–10 determine shares as100×each/total, no zero denominator under native bounds. Builds conic-gradient with first two cumulative percentage stop boundaries; textual three percentages independently rounded to one decimal. Default3,3,4 produces30.0/30.0/40.0. Decorative CSS ratio visualization only, not real materials, color mixing, physical properties or measurements.

Displayed rounded proportions can sum99.9 or100.1. CSS uses unrounded cumulative stop values. Native inputs supply positive integer bounds; no separate validation or real color/material model. No file output.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
