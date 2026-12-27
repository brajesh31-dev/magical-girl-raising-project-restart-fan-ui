# Garden Path

![Existing authorized source illustration](assets/garden-path.webp)

Trace a path through a whimsical grid using arrow buttons, with blocked flower beds and step count.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Abstract 4×4 puzzle starts fixed position, native direction buttons move one cell if in bounds and not a blocked decorative cell. Only accepted moves increment steps; reached goal changes summary but movement still allowed. Reset returns starting position/counter. No actual navigation, route or targeting advice.

Fixed small storybook puzzle grid with symbol position, decorative blocked cells and target.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](garden-path.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#up` | `HTMLButtonElement` |  |
| `#down` | `HTMLButtonElement` |  |
| `#left` | `HTMLButtonElement` |  |
| `#right` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#path` | `HTMLDivElement` |  |
| `#steps` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-garden-path@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign decorative craft and garden puzzle models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/garden-path-v0.1.0/brajesh31-dev-restart-garden-path-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
