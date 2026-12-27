# Scrapbook Order: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Move second page Up; heading shows original second label as first. Move first page Down restores initial order but history two edits. Undo restores first reorder. Reset gives original order and empty Undo. No actual scrapbook media.

## Exact native interaction walkthrough

1. Click `#pages .card:nth-child(2) button:first-of-type`. Expect `#pages .card:first-child h3` text = `1. Flowers`.
2. Click `#pages .card:first-child button:nth-of-type(2)`. Expect `#pages .card:first-child h3` text = `1. Welcome`.
3. Click `#undo`. Expect `#pages .card:first-child h3` text = `1. Flowers`.
4. Click `#reset`. Expect `#pages .card:first-child h3` text = `1. Welcome`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native boundary disabled is only guard before raw adjacent-swap handler; preserve it. Undo restores prior array, not a separate move counter. Reset deletes history. No drag gesture or file sorting external to local array.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
