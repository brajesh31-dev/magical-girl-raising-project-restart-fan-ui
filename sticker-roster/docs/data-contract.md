# Sticker Roster: actual DOM state and data contract

[Implementation](../sticker-roster.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: prior slot permutation |
| `#reset` | button; no declared attributes | click: reset indices, selection, history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#slots` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed existing franchise portraits and four fictional role slots, permutation indices. First click selects slot, second same deselects without history, second distinct swaps entries and saves old array. Summary history length (un-undone swaps). Undo restores prior permutation and clears selection; Reset original permutation clears history and selection. Original JS has named characters plus CSS fixed WebP, entire control held from strict code-only distribution.

## Edge behavior

Selecting even occupied slot is normal; no real role assignment. Duplicate click deselects rather than no-op snapshot. Accepted swap status can be stale after undo/reset, count authoritative. No actual staffing, portrait extraction, images or exports. Source-gallery-only due named runtime and fixed WebP.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
