# Integrating Constellation Lines

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-constellation-lines@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](constellation-lines.css) and deferred [classic script](constellation-lines.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#from` | `HTMLSelectElement` |  |
| `#to` | `HTMLSelectElement` |  |
| `#connect` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Four fixed ornamental points. Connect reads unordered endpoint pair, identical endpoint and duplicate/reversed pair rejected without mutation; accepted pairs append, Undo removes latest. No actual astronomy, navigation, targeting, real coordinate calculations or export.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
