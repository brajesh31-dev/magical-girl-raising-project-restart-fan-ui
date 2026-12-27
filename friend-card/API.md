# Friend Card: native DOM boundary

Existing selectors, native events and observed output are the source interface, not a runtime class or JS SDK.

Recipient/body/sender inputs mirrored literal into local Dear/With friendship strings and body, no validation on blank fields. Explicit Download card handler writes current composed text to friend-card.txt; not a real message, delivery or communication. Existing HTML has fictional names, generic JS reads values, no HTML in strict candidate. New fixture uses neutral sample names only; no download performed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#recipient` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=250 |
| `#sender` | `HTMLInputElement` | maxlength=45 |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#to` | `HTMLHeadingElement` |  |
| `#message` | `HTMLParagraphElement` |  |
| `#from` | `HTMLParagraphElement` |  |

Redraw may replace children; do not cache generated references. Value assignment alone does not dispatch native handler. Use unique compatible markup in isolated document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](friend-card.js)
