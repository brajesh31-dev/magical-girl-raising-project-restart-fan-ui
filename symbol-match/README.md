# Symbol Match

![Original fan-inspired decorative folio illustration](assets/symbol-match.webp)

Reveal two cards to match four decorative symbol pairs; unmatched cards can be hidden again.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Eight fixed symbols (four pairs) with private shown and done arrays. Click hidden allowed card reveals; if second revealed matches, both move to done, shown empty. Nonmatching pair stays open and all cards disabled until Hide unmatched. Every shown or matched card disabled. Summary matched pair count; Reset clears arrays fixed deck. No time/score, external game service or randomization.

## Worked interaction

Click card1 and card6 for1/4 MATCHED. Click card2 then3 creates mismatch, all8 disabled. Hide unmatched preserves first match and re-enables other six. Reset returns0 and all8 hidden. No data export.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](symbol-match.js), [stylesheet](symbol-match.css) and its source illustration path. This is a fictional independent decorative craft and toy model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/restart-symbol-match@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/restart-symbol-match@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/symbol-match-v0.1.0/brajesh31-dev-restart-symbol-match-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
