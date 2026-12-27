# Mosaic Painter: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default Rose: click tile1 gives1 PAINTED. Select Mint, repaint tile1 still1; paint tile2 gives2. Undo returns1, Clear returns0, Undo restores1. No material process.

## Exact native interaction walkthrough

1. Click `#mosaic button:first-child`. Expect `#summary` text = `1 PAINTED`.
2. Select `#paint` to `#79cabb`. Expect `#summary` text = `1 PAINTED`.
3. Click `#mosaic button:first-child`. Expect `#summary` text = `1 PAINTED`.
4. Click `#mosaic button:nth-child(2)`. Expect `#summary` text = `2 PAINTED`.
5. Click `#undo`. Expect `#summary` text = `1 PAINTED`.
6. Click `#clear`. Expect `#summary` text = `0 PAINTED`.
7. Click `#undo`. Expect `#summary` text = `1 PAINTED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Changing paint does not mutate existing cells. Repainting same current color records history even if count unchanged; Clear empty also records snapshot and is undoable. Undo restores array only not selected paint. Native disabled guards empty history; no actual tile construction or download.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
