# Integrating Bead Length

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-bead-length@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](bead-length.css) and deferred [classic script](bead-length.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#number` | `HTMLInputElement` | type=range, min=2, max=20 |
| `#size` | `HTMLInputElement` | type=range, min=4, max=12 |
| `#gap` | `HTMLInputElement` | type=range, min=0, max=5 |

Native bead count 2–20, size and gaps generate n decorative spans and text n×size+(n−1)×gap in mock mm. CSS multiplies each size/gap by three pixels, not actual physical scale. Zero gap valid. No manufacture, craft safety or export.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
