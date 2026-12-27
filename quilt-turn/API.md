# Quilt Turn: native DOM API

[Source](index.html) · [Runtime](quilt-turn.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore six fixed indices |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#quilt` (div)
- `#status` (p) role=status

Six fixed orientation indices [1,2,3,1,2,3], each click increments index modulo4. Triangle span CSS rotate index×90 degrees. Summary counts indices0 aligned; not an actual quilting alignment or physical direction. Reset fixed initial set (none aligned). No undo, no completion lock or physical sewing.

Rotation index wrap, not unconstrained angle. Alignment count is local check for zero only; solved state remains editable. Re-render creates replacement triangle nodes so CSS transition may not compare prior transform on same DOM element. No claim of actual animation continuity, physical orientation or craft instruction.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
