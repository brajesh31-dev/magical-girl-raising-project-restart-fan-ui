# Scrapbook Order: native DOM API

[Source](index.html) · [Runtime](scrapbook-order.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: previous page array |
| `#reset` | button; no declared attributes | click: fixed original order/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#pages` (div)
- `#status` (p) role=status

Four fixed toy scrapbook page labels. Each Up/Down moves one position by adjacent swap, saves prior order; first Up and last Down disabled. Undo restores prior full array; Reset original sample clears history. #summary never updated. No actual book creation, publication, file output or external account.

Native boundary disabled is only guard before raw adjacent-swap handler; preserve it. Undo restores prior array, not a separate move counter. Reset deletes history. No drag gesture or file sorting external to local array.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
