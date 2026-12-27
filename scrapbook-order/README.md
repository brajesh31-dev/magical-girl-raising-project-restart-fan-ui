# Scrapbook Order

![Original fan-inspired decorative folio illustration](assets/scrapbook-order.webp)

Reorder fictional scrapbook pages using move-up and move-down controls; undo the last change.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed toy scrapbook page labels. Each Up/Down moves one position by adjacent swap, saves prior order; first Up and last Down disabled. Undo restores prior full array; Reset original sample clears history. #summary never updated. No actual book creation, publication, file output or external account.

## Worked interaction

Move second page Up; heading shows original second label as first. Move first page Down restores initial order but history two edits. Undo restores first reorder. Reset gives original order and empty Undo. No actual scrapbook media.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](scrapbook-order.js), [stylesheet](scrapbook-order.css) and its source illustration path. This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/restart-scrapbook-order@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/restart-scrapbook-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/scrapbook-order-v0.1.0/brajesh31-dev-restart-scrapbook-order-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
