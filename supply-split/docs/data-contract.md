# Supply Split: actual DOM state and data contract

[Implementation](../supply-split.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#count` | input; type=number; min=0; max=100; value=17 | input: effective fictional count clamp/floor |
| `#teams` | input; type=range; min=2; max=6; value=3 | input: fictional team count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#share` (div)
- `#left` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native count numeric input and teams range2–6. Effective count = floor(+input) fallback0, clamped0–100; per-team floor(count/n), remainder count%n. Cards one per fictional team and text left over. Original count field not rewritten to clamped model (can display decimal/out-of-bound). No actual people, physical supplies, financial distribution, rationing, medical or survival advice.

## Edge behavior

Blank and nonnumeric effective0; values above100 clamp, negative clamp0, fractions floor. Native valid teams expected. The remainder not redistributed, no per-team manual controls. Fictional arithmetic only, no actual supply, purchase, resource or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
