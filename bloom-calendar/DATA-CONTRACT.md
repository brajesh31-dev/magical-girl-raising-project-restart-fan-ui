# State and data: Bloom Calendar

Seven fixed weekday slots empty. Click empty assigns chosen flower, click occupied clears (not immediate replacement), changing flower only affects future empty slot clicks. Clear week resets. Text count nonempty days. No actual calendar, plant prediction or scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#week` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State stays in ephemeral source closure/input/DOM; no real contacts, account, external service, calendar or persistent records. Common helper declarations do not establish export functionality; only explicit wired Download does. Input strings are literal text; reload resets. [Exact contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
