# State and data: Event Overlap

Four sliders model same fixed 180-minute track. Overlap max(0,min(endA,endB)-max(startA,startB)); touching endpoints zero. Track inline percentage offset/width, no real event booking, timeline calendar, notifications or actual scheduling.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#timeline` | `HTMLDivElement` |  |
| `#overlap` | `HTMLParagraphElement` |  |

State stays in ephemeral source closure/input/DOM; no real contacts, account, external service, calendar or persistent records. Common helper declarations do not establish export functionality; only explicit wired Download does. Input strings are literal text; reload resets. [Exact contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
