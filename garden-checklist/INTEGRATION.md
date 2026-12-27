# Integrating Garden Checklist

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-garden-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](garden-checklist.css) and deferred [classic script](garden-checklist.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#new` | `HTMLInputElement` | maxlength=60 |
| `#add` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#tasks` | `HTMLDivElement` |  |

Starts one incomplete invented task. Add trims nonempty title, appends (duplicates allowed), clears field; generated checkbox toggles record. Remove completed filters entire array deleting done tasks; progress max max(1,count), summary complete/total. No account, calendar or actual work order.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
