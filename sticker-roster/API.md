# Sticker Roster: native DOM API

[Source](index.html) · [Runtime](sticker-roster.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: prior slot permutation |
| `#reset` | button; no declared attributes | click: reset indices, selection, history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#slots` (div)
- `#status` (p) role=status

Four fixed existing franchise portraits and four fictional role slots, permutation indices. First click selects slot, second same deselects without history, second distinct swaps entries and saves old array. Summary history length (un-undone swaps). Undo restores prior permutation and clears selection; Reset original permutation clears history and selection. Original JS has named characters plus CSS fixed WebP, entire control held from strict code-only distribution.

Selecting even occupied slot is normal; no real role assignment. Duplicate click deselects rather than no-op snapshot. Accepted swap status can be stale after undo/reset, count authoritative. No actual staffing, portrait extraction, images or exports. Source-gallery-only due named runtime and fixed WebP.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
