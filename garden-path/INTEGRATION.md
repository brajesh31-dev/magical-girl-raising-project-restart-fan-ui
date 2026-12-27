# Integrating Garden Path

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-garden-path@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](garden-path.css) and deferred [classic script](garden-path.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#up` | `HTMLButtonElement` |  |
| `#down` | `HTMLButtonElement` |  |
| `#left` | `HTMLButtonElement` |  |
| `#right` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Abstract 4×4 puzzle starts fixed position, native direction buttons move one cell if in bounds and not a blocked decorative cell. Only accepted moves increment steps; reached goal changes summary but movement still allowed. Reset returns starting position/counter. No actual navigation, route or targeting advice.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
