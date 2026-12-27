# Integrating Cross Stitch

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-cross-stitch@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](cross-stitch.css) and deferred [classic script](cross-stitch.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#thread` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#stitch` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Thirty-six decorative cells, every click snapshots array and writes selected color; if Mirror enabled horizontal partner receives same color. Mirror only future clicks, repeated color still snapshots. Undo restores grid, no erase or export, no practical textile procedure.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
