# Star Mobile: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default55 SPACING. Set spacing40, summary40. Set drop100, same summary; three lines remain. Set rotation90, text glyph transform updated, line count unchanged. Reload defaults.

## Exact native interaction walkthrough

1. Fill `#spacing` to `40`. Expect `#summary` text = `40 SPACING`; `#stars line` count = `3`.
2. Fill `#drop` to `100`. Expect `#summary` text = `40 SPACING`.
3. Fill `#rot` to `90`. Expect `#summary` text = `40 SPACING`; `#stars text:first-of-type` attribute = `rotate(90 110 130)`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

The angle parameter only rotates glyphs around their own toy centers. Middle extension fixed20 local units. Spacing is abstract difference, not real measurement or safe mounting parameters. No animation, fabrication, scientific instruction or export.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
