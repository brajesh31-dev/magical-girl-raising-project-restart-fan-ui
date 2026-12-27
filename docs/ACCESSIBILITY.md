
# Accessibility review

Original scrapbook uses labeled native buttons, inputs/selects, checkboxes, range controls, focus-visible styles and text summaries. Gallery has search/category controls, named iframe and standalone links; source reduced-motion CSS and narrow context are useful but not formal accessibility certification.

## Keyboard and semantic state

Navigate gallery via Tab/Shift+Tab and Enter/Space, Try chapter and iframe title/focus. Use normal keyboard for native arrows/select/range, text entry and checkboxes. In original Sticker Roster first activation selects, second distinct slot swaps, same slot deselects; explicit focused replacement button restored. Other dynamic grids/lists (Mosaic Painter, Picnic Layout, Bloom Calendar, Cross Stitch, Seat Plan, Quilt Turn, Garden Checklist) redraw contents; check actual focus after replacement, not just click success. Garden Path native directional buttons move only abstract toy cell, no navigation.

Read visible summary and state together: slots selected/pressed, disabled Add at eight, capacity warning, selected flower marks, hidden/revealed cards, unique edges, row and progress counts. Color/glyph or sticker art cannot be the only result. Check actual aria labels, role=status and whether each changing summary is announced; not all text changes are necessarily live regions. Friend Card literal input text must remain text, not interpreted markup. Keep synthetic labels and no real communication.

At 930,390,320px check initial and post-action overflow, actual keyboard focus outline, 200% zoom/reflow, long synthetic labels, target size and disabled/selected contrast. Existing source test at 320 reduced motion, manually check other widths and settings. Decorative lantern glow, marker changes and motion must convey same textual state without animation or audio. No physical device guidance; bead units/paths are decorative.

Strict consumer HTML absent; 24 eligible generic IIFEs require compatible labelled native markup and isolated document. Sticker Roster remains source-only. Generic Friend Card/Seat Plan host values neutral, source named HTML not packaged. Review actual host markup/color/focus separately; installed response provenance not access certification. Report exact chapter/source SHA or package digest, browser/assistive tech, viewport/zoom/motion, synthetic keyboard steps and expected/actual state. See [Testing](TESTING.md), [Support](../SUPPORT.md).
