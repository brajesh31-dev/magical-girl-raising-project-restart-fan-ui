# Symbol Match: native DOM API

[Source](index.html) · [Runtime](symbol-match.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary revealed indices |
| `#reset` | button; no declared attributes | click: clear matched/revealed fixed deck |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#match` (div)
- `#status` (p) role=status

Eight fixed symbols (four pairs) with private shown and done arrays. Click hidden allowed card reveals; if second revealed matches, both move to done, shown empty. Nonmatching pair stays open and all cards disabled until Hide unmatched. Every shown or matched card disabled. Summary matched pair count; Reset clears arrays fixed deck. No time/score, external game service or randomization.

Hide enables even after first reveal, allowing one-card conceal. Correct pair disables permanently until Reset. Wrong pair does not clear automatically. Native disabled guards raw shown callback; do not bypass. Fixed sequence not random, no scoring records or file output.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
