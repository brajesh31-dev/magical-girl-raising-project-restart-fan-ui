# Picnic Layout: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click first empty place, summary1/9 PLACES. Choose Stars and click second empty place, summary2. Click first occupied clears it, summary1; click it again now inserts star. Clear yields0/9.

## Exact native interaction walkthrough

1. Click `#mat button:first-child`. Expect `#summary` text = `1/9 PLACES`; `#mat button:first-child` attribute = `true`.
2. Select `#pattern` to `Stars`. Expect `#summary` text = `1/9 PLACES`.
3. Click `#mat button:nth-child(2)`. Expect `#summary` text = `2/9 PLACES`.
4. Click `#mat button:first-child`. Expect `#summary` text = `1/9 PLACES`; `#mat button:first-child` attribute = `false`.
5. Click `#mat button:first-child`. Expect `#summary` text = `2/9 PLACES`; `#mat button:first-child` attribute = `Place 1: Stars`.
6. Click `#clear`. Expect `#summary` text = `0/9 PLACES`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Choice does not mutate previously occupied tile. Clearing occupied place followed by second click replaces with chosen pattern; not direct overwrite. No undo or persistence. Decorative layout only, no real planning, availability or purchase.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
