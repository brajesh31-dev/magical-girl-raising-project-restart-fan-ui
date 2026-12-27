# Integrating Bloom Calendar

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-bloom-calendar@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](bloom-calendar.css) and deferred [classic script](bloom-calendar.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flower` | `HTMLSelectElement` |  |
| `#week` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Seven fixed weekday slots empty. Click empty assigns chosen flower, click occupied clears (not immediate replacement), changing flower only affects future empty slot clicks. Clear week resets. Text count nonempty days. No actual calendar, plant prediction or scheduling.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
