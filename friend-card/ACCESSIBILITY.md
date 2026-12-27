# Accessibility: Friend Card

Native labels and textual output; explicit local Download button separate from sending (no send control).

| Selector | Native element | Markup constraints |
|---|---|---|
| `#recipient` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=250 |
| `#sender` | `HTMLInputElement` | maxlength=45 |
| `#save` | `HTMLButtonElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](friend-card.css) · [Testing](TESTING.md)
