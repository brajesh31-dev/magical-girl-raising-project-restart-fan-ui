# Bloom Calendar

![Existing authorized source illustration](assets/bloom-calendar.webp)

Mark days of a fictional seven-day flower schedule and count selected days.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Seven fixed weekday slots empty. Click empty assigns chosen flower, click occupied clears (not immediate replacement), changing flower only affects future empty slot clicks. Clear week resets. Text count nonempty days. No actual calendar, plant prediction or scheduling.

Seven named cells, pressed state and count.

Open [index.html](index.html) or serve authorized source. The deferred [classic script](bloom-calendar.js) uses document-wide native selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Native controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flower` | `HTMLSelectElement` |  |
| `#week` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#week` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus software license/package metadata only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Requires compatible authorized host markup. The GitHub package version and named release were verified; public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/restart-bloom-calendar@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign decorative craft and garden puzzle models only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/bloom-calendar-v0.1.0/brajesh31-dev-restart-bloom-calendar-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm versions are not submitted.
