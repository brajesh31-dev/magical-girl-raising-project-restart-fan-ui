# Symbol Match: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click card1 and card6 for1/4 MATCHED. Click card2 then3 creates mismatch, all8 disabled. Hide unmatched preserves first match and re-enables other six. Reset returns0 and all8 hidden. No data export.

## Exact native interaction walkthrough

1. Click `#match button:first-child`. Expect `#match button:first-child` disabled = `True`; `#hide` disabled = `False`.
2. Click `#match button:nth-child(6)`. Expect `#summary` text = `1/4 MATCHED`; `#hide` disabled = `True`.
3. Click `#match button:nth-child(2)`. Expect `#hide` disabled = `False`.
4. Click `#match button:nth-child(3)`. Expect `#match button:disabled` count = `8`.
5. Click `#hide`. Expect `#summary` text = `1/4 MATCHED`; `#match button:disabled` count = `2`.
6. Click `#reset`. Expect `#summary` text = `0/4 MATCHED`; `#match button:disabled` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Hide enables even after first reveal, allowing one-card conceal. Correct pair disables permanently until Reset. Wrong pair does not clear automatically. Native disabled guards raw shown callback; do not bypass. Fixed sequence not random, no scoring records or file output.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
