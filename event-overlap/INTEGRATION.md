# Integrating Event Overlap

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-event-overlap@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](event-overlap.css) and deferred [classic script](event-overlap.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#ad` | `HTMLInputElement` | type=range, min=15, max=60 |
| `#b` | `HTMLInputElement` | type=range, min=0, max=120 |
| `#bd` | `HTMLInputElement` | type=range, min=15, max=60 |

Four sliders model same fixed 180-minute track. Overlap max(0,min(endA,endB)-max(startA,startB)); touching endpoints zero. Track inline percentage offset/width, no real event booking, timeline calendar, notifications or actual scheduling.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
