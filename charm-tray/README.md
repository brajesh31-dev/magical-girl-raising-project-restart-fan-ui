# Charm Tray

![Existing authorized source illustration](assets/charm-tray.webp)

Allocate decorative charms to a tray with a capacity of eight, adjusting quantities and tracking remaining space.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Eight fixed slots show chosen decorative symbols in selection order; Add appends and disables at eight, Remove pops and disables empty, reset clears. Duplicate charms allowed, no monetary purchase, jewelry manufacture or item production.

Eight decorative span slots and explicit capacity text.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](charm-tray.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#charm` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. Actual publication pending; public npm submission deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/restart-charm-tray@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign decorative craft and garden puzzle models only.
