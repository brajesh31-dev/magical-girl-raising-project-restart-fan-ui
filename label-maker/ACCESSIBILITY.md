# Accessibility: Label Maker

Native text/select labels, rendered literal text; explicit local Download button.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#text` | `HTMLInputElement` | maxlength=40 |
| `#color` | `HTMLSelectElement` |  |
| `#border` | `HTMLSelectElement` |  |
| `#save` | `HTMLButtonElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](label-maker.css) · [Testing](TESTING.md)
