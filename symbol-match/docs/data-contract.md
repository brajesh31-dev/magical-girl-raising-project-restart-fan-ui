# Symbol Match: actual DOM state and data contract

[Implementation](../symbol-match.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary revealed indices |
| `#reset` | button; no declared attributes | click: clear matched/revealed fixed deck |

No native select options.

## Declared outputs

- `#summary` (span)
- `#match` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Eight fixed symbols (four pairs) with private shown and done arrays. Click hidden allowed card reveals; if second revealed matches, both move to done, shown empty. Nonmatching pair stays open and all cards disabled until Hide unmatched. Every shown or matched card disabled. Summary matched pair count; Reset clears arrays fixed deck. No time/score, external game service or randomization.

## Edge behavior

Hide enables even after first reveal, allowing one-card conceal. Correct pair disables permanently until Reset. Wrong pair does not clear automatically. Native disabled guards raw shown callback; do not bypass. Fixed sequence not random, no scoring records or file output.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
