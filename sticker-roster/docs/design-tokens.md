# Sticker Roster: visual system and customization

[Stylesheet](../sticker-roster.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing source portrait sprite style background with fixed WebP and decorative pop animation. Source asset rights remain separate; do not extract or recreate imagery. Keep pressed state, role labels, reduced-motion consideration and actual focus restore. No new media.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed existing franchise portraits and four fictional role slots, permutation indices. First click selects slot, second same deselects without history, second distinct swaps entries and saves old array. Summary history length (un-undone swaps). Undo restores prior permutation and clears selection; Reset original permutation clears history and selection. Original JS has named characters plus CSS fixed WebP, entire control held from strict code-only distribution.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
