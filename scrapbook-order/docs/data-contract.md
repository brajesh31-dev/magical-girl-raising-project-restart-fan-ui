# Scrapbook Order: actual DOM state and data contract

[Implementation](../scrapbook-order.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: previous page array |
| `#reset` | button; no declared attributes | click: fixed original order/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pages` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed toy scrapbook page labels. Each Up/Down moves one position by adjacent swap, saves prior order; first Up and last Down disabled. Undo restores prior full array; Reset original sample clears history. #summary never updated. No actual book creation, publication, file output or external account.

## Edge behavior

Native boundary disabled is only guard before raw adjacent-swap handler; preserve it. Undo restores prior array, not a separate move counter. Reset deletes history. No drag gesture or file sorting external to local array.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
