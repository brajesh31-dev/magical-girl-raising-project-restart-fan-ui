# Symbol Match: visual system and customization

[Stylesheet](../symbol-match.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square buttons, 26px symbols, clear numbered accessible names. Preserve native disabled state, reveal labels and focus cues. No actual music or audio.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Eight fixed symbols (four pairs) with private shown and done arrays. Click hidden allowed card reveals; if second revealed matches, both move to done, shown empty. Nonmatching pair stays open and all cards disabled until Hide unmatched. Every shown or matched card disabled. Summary matched pair count; Reset clears arrays fixed deck. No time/score, external game service or randomization.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
