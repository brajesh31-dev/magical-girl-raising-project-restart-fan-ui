# State and data: Friend Card

Recipient/body/sender inputs mirrored literal into local Dear/With friendship strings and body, no validation on blank fields. Explicit Download card handler writes current composed text to friend-card.txt; not a real message, delivery or communication. Existing HTML has fictional names, generic JS reads values, no HTML in strict candidate. New fixture uses neutral sample names only; no download performed.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#to` | `HTMLHeadingElement` |  |
| `#message` | `HTMLParagraphElement` |  |
| `#from` | `HTMLParagraphElement` |  |

State stays in ephemeral source closure/input/DOM; no real contacts, account, external service, calendar or persistent records. Common helper declarations do not establish export functionality; only explicit wired Download does. Input strings are literal text; reload resets. [Exact contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
