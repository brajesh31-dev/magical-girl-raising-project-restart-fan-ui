# Rosette Studio: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default8 petals and one center circle. Set count10 →10 PETALS; uncheck Alternate, all ellipses pink, count unchanged. Set size60, first ellipse ry60, count unchanged. Reload defaults.

## Exact native interaction walkthrough

1. Fill `#petals` to `10`. Expect `#summary` text = `10 PETALS`; `#rosette ellipse` count = `10`.
2. Click `#alt`. Expect `#rosette ellipse:nth-child(2)` attribute = `#e68dc1`; `#summary` text = `10 PETALS`.
3. Fill `#size` to `60`. Expect `#rosette ellipse:first-child` attribute = `60`; `#summary` text = `10 PETALS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Center circle excluded from petal count; size is abstract SVG coordinate parameter, not physical measurement or actual petal length. Alternate changes fill only. No real botanical, material or jewelry crafting, no artwork export.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
