# Supply Split: native DOM API

[Source](index.html) · [Runtime](supply-split.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#count` | input; type=number; min=0; max=100; value=17 | input: effective fictional count clamp/floor |
| `#teams` | input; type=range; min=2; max=6; value=3 | input: fictional team count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#share` (div)
- `#left` (p)
- `#status` (p) role=status

Native count numeric input and teams range2–6. Effective count = floor(+input) fallback0, clamped0–100; per-team floor(count/n), remainder count%n. Cards one per fictional team and text left over. Original count field not rewritten to clamped model (can display decimal/out-of-bound). No actual people, physical supplies, financial distribution, rationing, medical or survival advice.

Blank and nonnumeric effective0; values above100 clamp, negative clamp0, fractions floor. Native valid teams expected. The remainder not redistributed, no per-team manual controls. Fictional arithmetic only, no actual supply, purchase, resource or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
