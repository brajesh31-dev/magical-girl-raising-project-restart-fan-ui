# Friend Card

![Existing authorized source illustration](assets/friend-card.webp)

Compose a fictional friendship card with a live decorated preview and downloadable plain text.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Recipient/body/sender inputs mirrored literal into local Dear/With friendship strings and body, no validation on blank fields. Explicit Download card handler writes current composed text to friend-card.txt; not a real message, delivery or communication. Existing HTML has fictional names, generic JS reads values, no HTML in strict candidate. New fixture uses neutral sample names only; no download performed.

Paper note with greeting, body and closing.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](friend-card.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#recipient` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=250 |
| `#sender` | `HTMLInputElement` | maxlength=45 |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#to` | `HTMLHeadingElement` |  |
| `#message` | `HTMLParagraphElement` |  |
| `#from` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-friend-card@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign decorative craft and garden puzzle models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/friend-card-v0.1.0/brajesh31-dev-restart-friend-card-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
