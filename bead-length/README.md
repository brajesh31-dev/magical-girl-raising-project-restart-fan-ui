# Bead Length

![Existing authorized source illustration](assets/bead-length.webp)

Calculate decorative virtual bead-string length from the chosen quantity and spacing; preview bead array.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native bead count 2–20, size and gaps generate n decorative spans and text n×size+(n−1)×gap in mock mm. CSS multiplies each size/gap by three pixels, not actual physical scale. Zero gap valid. No manufacture, craft safety or export.

Alternating-color model spans with visual sizes/gaps, text length separate.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](bead-length.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#number` | `HTMLInputElement` | type=range, min=2, max=20 |
| `#size` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#gap` | `HTMLInputElement` | type=range, min=0, max=5 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#beads` | `HTMLDivElement` |  |
| `#length` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-bead-length@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign decorative craft and garden puzzle models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/bead-length-v0.1.0/brajesh31-dev-restart-bead-length-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
