# Seat Plan: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

From default empty, click first seat →1/4 SEATED. Click second empty seat with same default selection →still1/4 and Guest already seated. Click first occupied to clear →0, then click second →1. No named presets repeated or actual booking.

## Exact native interaction walkthrough

1. Click `#seats button:first-child`. Expect `#summary` text = `1/4 SEATED`; `#seats button:first-child` attribute = `true`.
2. Click `#seats button:nth-child(2)`. Expect `#summary` text = `1/4 SEATED`; `#status` text = `Guest already seated`; `#seats button:nth-child(2)` attribute = `false`.
3. Click `#seats button:first-child`. Expect `#summary` text = `0/4 SEATED`; `#status` text = `Updated seating`.
4. Click `#seats button:nth-child(2)`. Expect `#summary` text = `1/4 SEATED`; `#seats button:nth-child(2)` attribute = `true`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selected guest changes only future empty assignment; occupied click always clears rather than replacing. Duplicate rejection sets status, subsequent successful click writes Updated seating. No reset except clearing seats/reload. Existing source-only labels omitted from new contracts/examples; generic candidate requires host-owned neutral values. No actual personal roster or data export.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
