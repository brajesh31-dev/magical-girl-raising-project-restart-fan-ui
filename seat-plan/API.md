# Seat Plan: native DOM API

[Source](index.html) · [Runtime](seat-plan.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read neutral host-owned value on empty seat activation |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#seats` (div)
- `#status` (p) role=status

Four private empty toy seats. Clicking occupied seat clears it; clicking empty reads current host-owned guest select value and rejects duplicate if already assigned elsewhere, else stores selected string. Summary occupied count. Source HTML contains four existing fictional presets but generic JS has no embedded names. Supply neutral fictional unique nonempty options in independent code-only host; no actual reservation, personal information, event seating or availability.

Selected guest changes only future empty assignment; occupied click always clears rather than replacing. Duplicate rejection sets status, subsequent successful click writes Updated seating. No reset except clearing seats/reload. Existing source-only labels omitted from new contracts/examples; generic candidate requires host-owned neutral values. No actual personal roster or data export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
