# Integrating Lantern String

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-lantern-string@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](lantern-string.css) and deferred [classic script](lantern-string.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#number` | `HTMLInputElement` | type=range, min=3, max=9 |
| `#glow` | `HTMLInputElement` | type=range, min=0, max=25 |
| `#scheme` | `HTMLSelectElement` |  |

Count3–9, glow0–25 and selected pattern rebuild decorative spans with CSS background and shadow. Glow zero valid; count unaffected by color/brightness. No real electrical lighting, physical construction or audio. No export.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
