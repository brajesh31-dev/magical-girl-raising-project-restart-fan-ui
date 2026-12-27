# Sticker Roster: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Activate first slot and same slot again: no swaps, selection clears. Select first then second:1 SWAPS. Undo restores0. Reset restores0. Fixture deliberately uses slot positions and pressed state only, no named portrait assertions or actual image output.

## Exact native interaction walkthrough

1. Click `#slots button:first-child`. Expect `#slots button:first-child` attribute = `true`; `#summary` text = `0 SWAPS`.
2. Click `#slots button:first-child`. Expect `#slots button:first-child` attribute = `false`; `#summary` text = `0 SWAPS`.
3. Click `#slots button:first-child`. Expect `#slots button:first-child` attribute = `true`.
4. Click `#slots button:nth-child(2)`. Expect `#summary` text = `1 SWAPS`; `#status` text = `Swapped stickers`.
5. Click `#undo`. Expect `#summary` text = `0 SWAPS`; `#status` text = `Swapped stickers`; `#undo` disabled = `True`.
6. Click `#reset`. Expect `#summary` text = `0 SWAPS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selecting even occupied slot is normal; no real role assignment. Duplicate click deselects rather than no-op snapshot. Accepted swap status can be stale after undo/reset, count authoritative. No actual staffing, portrait extraction, images or exports. Source-gallery-only due named runtime and fixed WebP.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
