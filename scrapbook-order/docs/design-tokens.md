# Scrapbook Order: visual system and customization

[Stylesheet](../scrapbook-order.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card list with numbered page headings and Up/Down buttons. Preserve text order, both boundary states and visible keyboard focus, not only animations. No actual scrapbook assembly or export.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed toy scrapbook page labels. Each Up/Down moves one position by adjacent swap, saves prior order; first Up and last Down disabled. Undo restores prior full array; Reset original sample clears history. #summary never updated. No actual book creation, publication, file output or external account.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
