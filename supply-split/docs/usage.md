# Supply Split: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default17/3 →Team1:5 and2 left over. Enter count101: effective100; cards33 each and1 left. Enter 7.9: effective7; 2 each and1 left. Choose teams2:3 each and1 left. Clear count→0. No real allocation.

## Exact native interaction walkthrough

1. Fill `#count` to `101`. Expect `#share .card:first-child` text = `Team 1: 33`; `#left` text = `1 left over`.
2. Fill `#count` to `7.9`. Expect `#share .card:first-child` text = `Team 1: 2`; `#left` text = `1 left over`.
3. Fill `#teams` to `2`. Expect `#share .card:first-child` text = `Team 1: 3`; `#share .card` count = `2`.
4. Fill `#count` to ``. Expect `#share .card:first-child` text = `Team 1: 0`; `#left` text = `0 left over`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank and nonnumeric effective0; values above100 clamp, negative clamp0, fractions floor. Native valid teams expected. The remainder not redistributed, no per-team manual controls. Fictional arithmetic only, no actual supply, purchase, resource or export.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
