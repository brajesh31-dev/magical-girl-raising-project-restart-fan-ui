# Quilt Turn: actual DOM state and data contract

[Implementation](../quilt-turn.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore six fixed indices |

No native select options.

## Declared outputs

- `#summary` (span)
- `#quilt` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Six fixed orientation indices [1,2,3,1,2,3], each click increments index modulo4. Triangle span CSS rotate index×90 degrees. Summary counts indices0 aligned; not an actual quilting alignment or physical direction. Reset fixed initial set (none aligned). No undo, no completion lock or physical sewing.

## Edge behavior

Rotation index wrap, not unconstrained angle. Alignment count is local check for zero only; solved state remains editable. Re-render creates replacement triangle nodes so CSS transition may not compare prior transform on same DOM element. No claim of actual animation continuity, physical orientation or craft instruction.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
