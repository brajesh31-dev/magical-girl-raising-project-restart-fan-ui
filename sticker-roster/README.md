# Sticker Roster

![Original fan-inspired decorative folio illustration](assets/sticker-roster.webp)

Swap four illustrated character stickers between festival helper slots; undo swaps with keyboard-friendly buttons.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed existing franchise portraits and four fictional role slots, permutation indices. First click selects slot, second same deselects without history, second distinct swaps entries and saves old array. Summary history length (un-undone swaps). Undo restores prior permutation and clears selection; Reset original permutation clears history and selection. Original JS has named characters plus CSS fixed WebP, entire control held from strict code-only distribution.

## Worked interaction

Activate first slot and same slot again: no swaps, selection clears. Select first then second:1 SWAPS. Undo restores0. Reset restores0. Fixture deliberately uses slot positions and pressed state only, no named portrait assertions or actual image output.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](sticker-roster.js), [stylesheet](sticker-roster.css) and its source illustration path. This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/restart-sticker-roster@0.1.0`. This component is held from the strict code-only v0.1.0 candidate because original JS contains named franchise characters and original CSS references a fixed WebP. Existing illustrated source remains unchanged; no new package is offered. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; no publication asserted.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.
