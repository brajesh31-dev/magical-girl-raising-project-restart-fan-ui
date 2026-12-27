# Paper Fold: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default6 FOLDS; set count9, nine paths. Set angle40; path count nine and summary unchanged, path geometry changed. Set count3, three paths. Reload defaults.

## Exact native interaction walkthrough

1. Fill `#folds` to `9`. Expect `#summary` text = `9 FOLDS`; `#fold path` count = `9`.
2. Fill `#angle` to `40`. Expect `#summary` text = `9 FOLDS`; `#fold path:first-child` attribute = `M120 120 L80 28 L120 12 L160 28 Z`.
3. Fill `#folds` to `3`. Expect `#summary` text = `3 FOLDS`; `#fold path` count = `3`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Fold count is number of illustrative shape nodes; geometry parameter labelled angle changes base x spread, not measured angle. Rotation spacing independent of parameter. No physical folding method, real paper calculation or export.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
