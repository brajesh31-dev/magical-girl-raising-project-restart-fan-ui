# Seat Plan: actual DOM state and data contract

[Implementation](../seat-plan.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#guest` | select; no declared attributes | read neutral host-owned value on empty seat activation |

No native select options.

## Declared outputs

- `#summary` (span)
- `#seats` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four private empty toy seats. Clicking occupied seat clears it; clicking empty reads current host-owned guest select value and rejects duplicate if already assigned elsewhere, else stores selected string. Summary occupied count. Source HTML contains four existing fictional presets but generic JS has no embedded names. Supply neutral fictional unique nonempty options in independent code-only host; no actual reservation, personal information, event seating or availability.

## Edge behavior

Selected guest changes only future empty assignment; occupied click always clears rather than replacing. Duplicate rejection sets status, subsequent successful click writes Updated seating. No reset except clearing seats/reload. Existing source-only labels omitted from new contracts/examples; generic candidate requires host-owned neutral values. No actual personal roster or data export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
