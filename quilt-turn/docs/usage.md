# Quilt Turn: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Third tile starts270°, click →0° and1/6 ALIGNED. Click again →90° and0/6; rotate second twice from180 to270 to0 gives1/6. Reset restores0 aligned. No real material design.

## Exact native interaction walkthrough

1. Click `#quilt button:nth-child(3)`. Expect `#summary` text = `1/6 ALIGNED`; `#quilt button:nth-child(3)` attribute = `Quilt tile 3 rotated 0 degrees`.
2. Click `#quilt button:nth-child(3)`. Expect `#summary` text = `0/6 ALIGNED`.
3. Click `#quilt button:nth-child(2)`. Expect `#summary` text = `0/6 ALIGNED`.
4. Click `#quilt button:nth-child(2)`. Expect `#summary` text = `1/6 ALIGNED`.
5. Click `#reset`. Expect `#summary` text = `0/6 ALIGNED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Rotation index wrap, not unconstrained angle. Alignment count is local check for zero only; solved state remains editable. Re-render creates replacement triangle nodes so CSS transition may not compare prior transform on same DOM element. No claim of actual animation continuity, physical orientation or craft instruction.

This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
