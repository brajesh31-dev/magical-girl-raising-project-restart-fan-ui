# Design: Cross Stitch

6×6 mark grid with color and text count.

[Actual stylesheet](cross-stitch.css) carries the pastel craft theme and local panel layout. Inspect final custom properties and overrides before theming. Preserve label/readout separation, focus and native state markers. Decorative geometry does not replace actual state.

Generated buttons labelled Stitch number only, not color/filled semantics; read summary and inspect visual state, verify focus after redraw (not explicitly restored).

Review narrow layout and reduced-motion preference. [Demo](index.html) · [Accessibility](ACCESSIBILITY.md)
