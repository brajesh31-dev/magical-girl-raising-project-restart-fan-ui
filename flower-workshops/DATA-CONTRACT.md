# State and data: Flower Workshops

Add trims nonempty invented workshop name and native room/time slot; rejects duplicate room+time pair, no date or duration logic. Remove splices chosen row, Add fields retained and previous status may persist after remove. No real reservation, workshop, event booking/payment or external communication.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#schedule` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State stays in ephemeral source closure/input/DOM; no real contacts, account, external service, calendar or persistent records. Common helper declarations do not establish export functionality; only explicit wired Download does. Input strings are literal text; reload resets. [Exact contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
