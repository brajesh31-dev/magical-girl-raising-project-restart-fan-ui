# Integrating Card Catalog

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-card-catalog@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](card-catalog.css) and deferred [classic script](card-catalog.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#sort` | `HTMLSelectElement` |  |
| `#kind` | `HTMLSelectElement` |  |

Four fixed decorative cards filtered by lowercase untrimmed title query and exact kind, sorted A–Z or Z–A by title. All clears category restriction only; query retained. Card symbols and text are static, no real catalog lookup.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
