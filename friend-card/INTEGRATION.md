# Integrating Friend Card

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-friend-card@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Treat authorized [source markup](index.html) as native ID contract. Load [CSS](friend-card.css) and deferred [classic script](friend-card.js) once after markup exists. Isolate in an independent document/iframe; document-wide duplicate IDs unsupported. No import or custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#recipient` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=250 |
| `#sender` | `HTMLInputElement` | maxlength=45 |
| `#save` | `HTMLButtonElement` |  |

Recipient/body/sender inputs mirrored literal into local Dear/With friendship strings and body, no validation on blank fields. Explicit Download card handler writes current composed text to friend-card.txt; not a real message, delivery or communication. Existing HTML has fictional names, generic JS reads values, no HTML in strict candidate. New fixture uses neutral sample names only; no download performed.

Host persistence and real services are outside this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
