# Accessibility: Bloom Calendar

Generated weekday buttons show current flower/blank and aria-pressed; rebuilt list may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#flower` | `HTMLSelectElement` |  |
| `#week` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](bloom-calendar.css) · [Testing](TESTING.md)
