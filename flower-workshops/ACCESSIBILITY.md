# Accessibility: Flower Workshops

Native labels and generated generic Remove buttons (identical names); target row context needed, redraw may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` |  |
| `#room` | `HTMLSelectElement` |  |
| `#time` | `HTMLSelectElement` |  |
| `#book` | `HTMLButtonElement` |  |
| `#schedule` | `HTMLDivElement` |  |

Native keyboard semantics apply. Summary is separate from status and not necessarily announced. Review focus after redraw, readable labels, 930/390/320 CSS-pixel widths with zoom and reduced motion. These are review criteria, not certified compliance.

[Markup](index.html) · [Styles](flower-workshops.css) · [Testing](TESTING.md)
