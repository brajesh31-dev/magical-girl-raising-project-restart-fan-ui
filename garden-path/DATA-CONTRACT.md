# State and data: Garden Path

Abstract 4×4 puzzle starts fixed position, native direction buttons move one cell if in bounds and not a blocked decorative cell. Only accepted moves increment steps; reached goal changes summary but movement still allowed. Reset returns starting position/counter. No actual navigation, route or targeting advice.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#path` | `HTMLDivElement` |  |
| `#steps` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State stays in ephemeral source closure/input/DOM; no real contacts, account, external service, calendar or persistent records. Common helper declarations do not establish export functionality; only explicit wired Download does. Input strings are literal text; reload resets. [Exact contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
