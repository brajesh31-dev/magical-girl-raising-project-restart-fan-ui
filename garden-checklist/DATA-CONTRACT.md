# State and data: Garden Checklist

Starts one incomplete invented task. Add trims nonempty title, appends (duplicates allowed), clears field; generated checkbox toggles record. Remove completed filters entire array deleting done tasks; progress max max(1,count), summary complete/total. No account, calendar or actual work order.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tasks` | `HTMLDivElement` |  |
| `#progress` | `HTMLProgressElement` | max=1 |
| `#summary` | `HTMLSpanElement` |  |

State stays in ephemeral source closure/input/DOM; no real contacts, account, external service, calendar or persistent records. Common helper declarations do not establish export functionality; only explicit wired Download does. Input strings are literal text; reload resets. [Exact contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
