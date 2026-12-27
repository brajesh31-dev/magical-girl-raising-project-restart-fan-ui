# Picnic Layout: native DOM API

[Source](index.html) · [Runtime](picnic-layout.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#pattern` | select; no declared attributes | read selected pattern when activating empty place |
| `#clear` | button; no declared attributes | click: empty all9 slots |

- `#pattern`: Flowers (`Flowers`), Stars (`Stars`), Hearts (`Hearts`)

Declared output nodes:

- `#summary` (span)
- `#mat` (div)
- `#status` (p) role=status

Nine toy places start empty. Native selected pattern Flowers/Stars/Hearts determines symbol added when empty button activated. Clicking any occupied place clears it rather than replacing with currently selected pattern. Summary occupied count over9. Clear empties all, keeps current selector. No real venue, seats, reservation, external event or food guidance.

Choice does not mutate previously occupied tile. Clearing occupied place followed by second click replaces with chosen pattern; not direct overwrite. No undo or persistence. Decorative layout only, no real planning, availability or purchase.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
