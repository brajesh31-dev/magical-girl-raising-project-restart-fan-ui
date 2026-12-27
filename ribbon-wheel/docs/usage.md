# Ribbon Wheel: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set first6: total13, Raspberry46.2%, Lavender23.1%, Mint30.8%. Set second6, total16, ratios37.5/37.5/25.0. Set third6, all equal33.3%. No fabric output.

## Exact native interaction walkthrough

1. Fill `#a` to `6`. Expect `#ratios p:nth-child(1)` text = `Raspberry: 46.2%`; `#ratios p:nth-child(2)` text = `Lavender: 23.1%`.
2. Fill `#b` to `6`. Expect `#ratios p:nth-child(1)` text = `Raspberry: 37.5%`; `#ratios p:nth-child(3)` text = `Mint: 25.0%`.
3. Fill `#c` to `6`. Expect `#ratios p:nth-child(1)` text = `Raspberry: 33.3%`; `#ratios p:nth-child(3)` text = `Mint: 33.3%`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Displayed rounded proportions can sum99.9 or100.1. CSS uses unrounded cumulative stop values. Native inputs supply positive integer bounds; no separate validation or real color/material model. No file output.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
