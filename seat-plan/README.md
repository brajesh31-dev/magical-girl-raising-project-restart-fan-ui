# Seat Plan

![Original fan-inspired decorative folio illustration](assets/seat-plan.webp)

Assign four fictional guests to unique numbered craft tables and release a seat.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four private empty toy seats. Clicking occupied seat clears it; clicking empty reads current host-owned guest select value and rejects duplicate if already assigned elsewhere, else stores selected string. Summary occupied count. Source HTML contains four existing fictional presets but generic JS has no embedded names. Supply neutral fictional unique nonempty options in independent code-only host; no actual reservation, personal information, event seating or availability.

## Worked interaction

From default empty, click first seat →1/4 SEATED. Click second empty seat with same default selection →still1/4 and Guest already seated. Click first occupied to clear →0, then click second →1. No named presets repeated or actual booking.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](seat-plan.js), [stylesheet](seat-plan.css) and its source illustration path. This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/restart-seat-plan@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/restart-seat-plan@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/seat-plan-v0.1.0/brajesh31-dev-restart-seat-plan-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
