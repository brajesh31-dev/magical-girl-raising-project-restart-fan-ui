# Picnic Layout: actual DOM state and data contract

[Implementation](../picnic-layout.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#pattern` | select; no declared attributes | read selected pattern when activating empty place |
| `#clear` | button; no declared attributes | click: empty all9 slots |

- `#pattern`: Flowers (`Flowers`), Stars (`Stars`), Hearts (`Hearts`)

## Declared outputs

- `#summary` (span)
- `#mat` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Nine toy places start empty. Native selected pattern Flowers/Stars/Hearts determines symbol added when empty button activated. Clicking any occupied place clears it rather than replacing with currently selected pattern. Summary occupied count over9. Clear empties all, keeps current selector. No real venue, seats, reservation, external event or food guidance.

## Edge behavior

Choice does not mutate previously occupied tile. Clearing occupied place followed by second click replaces with chosen pattern; not direct overwrite. No undo or persistence. Decorative layout only, no real planning, availability or purchase.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
