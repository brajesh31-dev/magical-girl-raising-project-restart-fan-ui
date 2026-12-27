# Accessibility: Lantern String

Native ranges/select and readable lantern count independent of glow.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#number` | `HTMLInputElement` | type=range, min=3, max=9 |
| `#glow` | `HTMLInputElement` | type=range, min=0, max=25 |
| `#scheme` | `HTMLSelectElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](lantern-string.css) · [Testing](TESTING.md)
