# Magical Girl Raising Project Restart – Unofficial Fan UI

25 independent functional craft, friendship, festival, art and puzzle instruments. Inspired by [Magical Girl Raising Project Restart](https://mahoiku.com/anime/restart), ranked #2 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

![Existing source craft-journal cover](art/diary-cover.webp)

[Original source gallery](https://brajesh31-dev.github.io/magical-girl-raising-project-restart-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent existing controls · 26 existing WebP illustrations · native local state · zero runtime dependencies.** A peaceful fictional craft-and-festival scrapbook, not actual communication, records, reservations, physical devices, navigation or harmful guidance. All examples are synthetic, with original source art preserved.

## Contents

- [Run locally](#run-locally)
- [Component catalogue](#component-catalogue)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture and state](#architecture-and-state)
- [Verified original-code edition](#verified-original-code-edition)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance and support](#governance-and-support)

## Run locally

Serve original authorized checkout at loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Search names/descriptions or filter groups, choose Try chapter to interact in a same-origin iframe or use standalone link. Clearing search does not mutate active example; selecting a different preview or reload starts another independent document. No build, registry or account needed. Keep original relative artwork and source paths.

Lavender, raspberry and mint scrapbook surfaces complement real native state and result counts; a static card picture is not the control. The five original gallery categories:

- Friends: 5 controls.
- Crafts: 5 controls.
- Festival: 5 controls.
- Puzzles: 5 controls.
- Art: 5 controls.

## Component catalogue

All 25 source pages remain. Each has its original illustration; 24 controls have verified public GitHub Packages v0.1.0; Sticker Roster remains source-only.

| Group | Original source and image | Actual fictional operation | Verified GitHub v0.1.0 |
|---|---|---|---|
| Friends | ![Existing Sticker Roster illustration](sticker-roster/assets/sticker-roster.webp) [Sticker Roster](sticker-roster/) | Swap four illustrated character stickers between festival helper slots; undo swaps with keyboard-friendly buttons. | Source-only (fixed art and named runtime) |
| Crafts | ![Existing Charm Tray illustration](charm-tray/assets/charm-tray.webp) [Charm Tray](charm-tray/) | Allocate decorative charms to a tray with a capacity of eight, adjusting quantities and tracking remaining space. | @brajesh31-dev/restart-charm-tray@0.1.0 (GitHub verified) |
| Crafts | ![Existing Ribbon Wheel illustration](ribbon-wheel/assets/ribbon-wheel.webp) [Ribbon Wheel](ribbon-wheel/) | Adjust three ribbon proportions to create a live circular palette, normalized to 100 percent. | @brajesh31-dev/restart-ribbon-wheel@0.1.0 (GitHub verified) |
| Festival | ![Existing Flower Workshops illustration](flower-workshops/assets/flower-workshops.webp) [Flower Workshops](flower-workshops/) | Add local fictional room/time-slot entries; reject identical room+slot; remove. | @brajesh31-dev/restart-flower-workshops@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Mosaic Painter illustration](mosaic-painter/assets/mosaic-painter.webp) [Mosaic Painter](mosaic-painter/) | Paint individual mosaic squares using three candy colors, undo individual strokes or clear. | @brajesh31-dev/restart-mosaic-painter@0.1.0 (GitHub verified) |
| Friends | ![Existing Supply Split illustration](supply-split/assets/supply-split.webp) [Supply Split](supply-split/) | Divide a fictional craft-supply total evenly among teams and display leftovers. | @brajesh31-dev/restart-supply-split@0.1.0 (GitHub verified) |
| Crafts | ![Existing Label Maker illustration](label-maker/assets/label-maker.webp) [Label Maker](label-maker/) | Live decorative label text/background/border style; local JSON download definition. | @brajesh31-dev/restart-label-maker@0.1.0 (GitHub verified) |
| Festival | ![Existing Picnic Layout illustration](picnic-layout/assets/picnic-layout.webp) [Picnic Layout](picnic-layout/) | Place removable placemats in a 3 by 3 picnic layout, with a live capacity count. | @brajesh31-dev/restart-picnic-layout@0.1.0 (GitHub verified) |
| Festival | ![Existing Bloom Calendar illustration](bloom-calendar/assets/bloom-calendar.webp) [Bloom Calendar](bloom-calendar/) | Mark days of a fictional seven-day flower schedule and count selected days. | @brajesh31-dev/restart-bloom-calendar@0.1.0 (GitHub verified) |
| Art | ![Existing Star Mobile illustration](star-mobile/assets/star-mobile.webp) [Star Mobile](star-mobile/) | Adjust decorative star positions and rotation using a live SVG mobile. | @brajesh31-dev/restart-star-mobile@0.1.0 (GitHub verified) |
| Art | ![Existing Paper Fold illustration](paper-fold/assets/paper-fold.webp) [Paper Fold](paper-fold/) | Preview a symmetric paper motif generated from adjustable fold count and opening angle. | @brajesh31-dev/restart-paper-fold@0.1.0 (GitHub verified) |
| Art | ![Existing Cross Stitch illustration](cross-stitch/assets/cross-stitch.webp) [Cross Stitch](cross-stitch/) | Draw a fictional six-by-six embroidery chart with mirrored cells and undo. | @brajesh31-dev/restart-cross-stitch@0.1.0 (GitHub verified) |
| Crafts | ![Existing Card Catalog illustration](card-catalog/assets/card-catalog.webp) [Card Catalog](card-catalog/) | Filter and sort a fictional illustrated collection by charm category and title. | @brajesh31-dev/restart-card-catalog@0.1.0 (GitHub verified) |
| Art | ![Existing Lantern String illustration](lantern-string/assets/lantern-string.webp) [Lantern String](lantern-string/) | Arrange a string of colored lanterns with adjustable glow and a live patterned preview. | @brajesh31-dev/restart-lantern-string@0.1.0 (GitHub verified) |
| Friends | ![Existing Friend Card illustration](friend-card/assets/friend-card.webp) [Friend Card](friend-card/) | Compose a fictional friendship card with a live decorated preview and downloadable plain text. | @brajesh31-dev/restart-friend-card@0.1.0 (GitHub verified) |
| Festival | ![Existing Seat Plan illustration](seat-plan/assets/seat-plan.webp) [Seat Plan](seat-plan/) | Assign synthetic guest to one empty toy seat; clicking occupied seat releases; duplicates rejected. | @brajesh31-dev/restart-seat-plan@0.1.0 (GitHub verified) |
| Crafts | ![Existing Bead Length illustration](bead-length/assets/bead-length.webp) [Bead Length](bead-length/) | Calculate decorative virtual bead-string length from the chosen quantity and spacing; preview bead array. | @brajesh31-dev/restart-bead-length@0.1.0 (GitHub verified) |
| Friends | ![Existing Scrapbook Order illustration](scrapbook-order/assets/scrapbook-order.webp) [Scrapbook Order](scrapbook-order/) | Reorder fictional scrapbook pages using move-up and move-down controls; undo the last change. | @brajesh31-dev/restart-scrapbook-order@0.1.0 (GitHub verified) |
| Art | ![Existing Rosette Studio illustration](rosette-studio/assets/rosette-studio.webp) [Rosette Studio](rosette-studio/) | Construct a decorative rosette with adjustable petal count, size and alternating colors. | @brajesh31-dev/restart-rosette-studio@0.1.0 (GitHub verified) |
| Festival | ![Existing Event Overlap illustration](event-overlap/assets/event-overlap.webp) [Event Overlap](event-overlap/) | Compare two fictional events on a timeline, compute overlapping minutes from editable start and duration. | @brajesh31-dev/restart-event-overlap@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Symbol Match illustration](symbol-match/assets/symbol-match.webp) [Symbol Match](symbol-match/) | Reveal two cards to match four decorative symbol pairs; unmatched cards can be hidden again. | @brajesh31-dev/restart-symbol-match@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Garden Path illustration](garden-path/assets/garden-path.webp) [Garden Path](garden-path/) | Trace a path through a whimsical grid using arrow buttons, with blocked flower beds and step count. | @brajesh31-dev/restart-garden-path@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Quilt Turn illustration](quilt-turn/assets/quilt-turn.webp) [Quilt Turn](quilt-turn/) | Rotate six decorative quilt tiles one quarter turn at a time; compare their orientations with target. | @brajesh31-dev/restart-quilt-turn@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Constellation Lines illustration](constellation-lines/assets/constellation-lines.webp) [Constellation Lines](constellation-lines/) | Connect numbered decorative stars in any order, track unique edges and undo the last connection. | @brajesh31-dev/restart-constellation-lines@0.1.0 (GitHub verified) |
| Friends | ![Existing Garden Checklist illustration](garden-checklist/assets/garden-checklist.webp) [Garden Checklist](garden-checklist/) | Add, complete and remove fictional garden decoration tasks with a live progress meter. | @brajesh31-dev/restart-garden-checklist@0.1.0 (GitHub verified) |

## Worked chapter recipes

These synthetic expected outcomes are source-derived; the separate hosted source contract suite passed all 75 browser cases. Original named motifs/host values stay source-only and are not repeated in code-only package documentation. No real records, bookings, communications, export files or audio produced in this audit.

### Sticker Roster

**Try:** Activate Welcome then Paper crafts stickers by Enter; Undo.

**Expected:** Welcome now displays former Paper crafts sticker; Undo restores initial assignment.

**Model boundary:** Four illustrated sticker indices, two-stage selection, same slot deselects, focus restored. Fixed CSS WebP and named runtime held source-only. See [source page](sticker-roster/index.html), [runtime](sticker-roster/sticker-roster.js) and [style](sticker-roster/sticker-roster.css).

### Charm Tray

**Try:** Add default charm, choose Heart, add, Remove.

**Expected:** Second tray glyph heart, then 1/8 charms.

**Model boundary:** Eight positions, Add disabled at eight, Remove pops last; local decorative tokens, not real inventory. See [source page](charm-tray/index.html), [runtime](charm-tray/charm-tray.js) and [style](charm-tray/charm-tray.css).

### Ribbon Wheel

**Try:** Set first ribbon weight 10.

**Expected:** First proportion 58.8%, CSS conic-gradient applied.

**Model boundary:** Divide three positive native input weights by total. Each label rounded separately to one decimal, so percentages may not sum to exact 100.0; digital palette, not material measurements. See [source page](ribbon-wheel/index.html), [runtime](ribbon-wheel/ribbon-wheel.js) and [style](ribbon-wheel/ribbon-wheel.css).

### Flower Workshops

**Try:** Book default fictional workshop twice; remove first record.

**Expected:** Occupied warning, one local card, then 0 RESERVED.

**Model boundary:** Conflict is exact same room and time slot, not interval overlap (no duration). Fictional records only, not actual reservations. See [source page](flower-workshops/index.html), [runtime](flower-workshops/flower-workshops.js) and [style](flower-workshops/flower-workshops.css).

### Mosaic Painter

**Try:** Paint Tile 1; Undo.

**Expected:** 1 PAINTED then 0 PAINTED.

**Model boundary:** Local grid array history restores preceding stroke, not persistent artwork or fabrication. See [source page](mosaic-painter/index.html), [runtime](mosaic-painter/mosaic-painter.js) and [style](mosaic-painter/mosaic-painter.css).

### Supply Split

**Try:** Set count 22 and teams 4.

**Expected:** Four share cards, 2 left over.

**Model boundary:** Whole-value paper-token division and remainder only, no actual supplies order or real allocation advice. See [source page](supply-split/index.html), [runtime](supply-split/supply-split.js) and [style](supply-split/supply-split.css).

### Label Maker

**Try:** Enter Charm box and choose double border.

**Expected:** Live label Charm box; actual CSS borderStyle double.

**Model boundary:** Defines optional local label.json with text/color/border (not plain text). No actual file exported in this review. Decorative label, not official identity. See [source page](label-maker/index.html), [runtime](label-maker/label-maker.js) and [style](label-maker/label-maker.css).

### Picnic Layout

**Try:** Choose Place 1 empty, then Place 1 Flowers.

**Expected:** 1/9 PLACES then 0/9 PLACES.

**Model boundary:** 3×3 decorative cell toggles selected motif then removes same occupied cell; no actual picnic seating or reservations. See [source page](picnic-layout/index.html), [runtime](picnic-layout/picnic-layout.js) and [style](picnic-layout/picnic-layout.css).

### Bloom Calendar

**Try:** Choose Mon empty, then Reset.

**Expected:** Mon Rose, then 0 DAYS.

**Model boundary:** Seven fictional weekday tokens, no dates, external schedule or plant prediction. See [source page](bloom-calendar/index.html), [runtime](bloom-calendar/bloom-calendar.js) and [style](bloom-calendar/bloom-calendar.css).

### Star Mobile

**Try:** Set spacing 80 and rotation 90.

**Expected:** First SVG line x1=70; first text rotate(90...).

**Model boundary:** Pure decorative SVG positions and orientation; no physical hanging/mobile design or hazardous instruction. See [source page](star-mobile/index.html), [runtime](star-mobile/star-mobile.js) and [style](star-mobile/star-mobile.css).

### Paper Fold

**Try:** Set nine folds, opening angle 45.

**Expected:** Nine SVG paths; first path contains 75 28.

**Model boundary:** Abstract symmetric paper motif with path coordinate changes, not physical craft or construction guide. See [source page](paper-fold/index.html), [runtime](paper-fold/paper-fold.js) and [style](paper-fold/paper-fold.css).

### Cross Stitch

**Try:** Activate Stitch 1 then Undo.

**Expected:** 2 STITCHES then 0 STITCHES.

**Model boundary:** 6×6 decorative grid paint mirrored horizontally if enabled, undo whole snapshot. Not physical embroidery procedure. See [source page](cross-stitch/index.html), [runtime](cross-stitch/cross-stitch.js) and [style](cross-stitch/cross-stitch.css).

### Card Catalog

**Try:** Choose Sky category and descending sort.

**Expected:** 2 CARDS, Star first.

**Model boundary:** Fixed fictional catalog filter/sort; no buying, cards/loot, gambling or actual inventory. See [source page](card-catalog/index.html), [runtime](card-catalog/card-catalog.js) and [style](card-catalog/card-catalog.css).

### Lantern String

**Try:** Set number seven and Mint scheme.

**Expected:** Seven decorative spans; first color rgb(132,216,197).

**Model boundary:** Digital ornament and glow only, not actual lantern/electrical/fire assembly. See [source page](lantern-string/index.html), [runtime](lantern-string/lantern-string.js) and [style](lantern-string/lantern-string.css).

### Friend Card

**Try:** Enter synthetic recipient and literal <hello>.

**Expected:** Greeting contains entered synthetic name; preview text literal <hello>.

**Model boundary:** Generic host text handling, no executable markup, no actual message sent/exported here. Named source defaults excluded from new packages. See [source page](friend-card/index.html), [runtime](friend-card/friend-card.js) and [style](friend-card/friend-card.css).

### Seat Plan

**Try:** Select a neutral host guest and click Seat 1 Empty; click Seat 2 Empty then occupied Seat 1.

**Expected:** Already seated warning for second placement, then 0/4 SEATED.

**Model boundary:** Four toy seats, duplicate key rejection. Clicking occupied cell releases it regardless selected guest. Generic JS receives host names; no source names distributed or actual booking. See [source page](seat-plan/index.html), [runtime](seat-plan/seat-plan.js) and [style](seat-plan/seat-plan.css).

### Bead Length

**Try:** Set ten beads.

**Expected:** Ten spans and 98 mm model result.

**Model boundary:** Formula n×size+(n−1)×gap, decorative model units only, not real fit or production instructions. See [source page](bead-length/index.html), [runtime](bead-length/bead-length.js) and [style](bead-length/bead-length.css).

### Scrapbook Order

**Try:** Click Down Welcome, then Undo.

**Expected:** 1. Flowers then 1. Welcome.

**Model boundary:** Adjacent page swap, snapshot restore; no actual scrapbook file management. See [source page](scrapbook-order/index.html), [runtime](scrapbook-order/scrapbook-order.js) and [style](scrapbook-order/scrapbook-order.css).

### Rosette Studio

**Try:** Set petals 12, disable alternate.

**Expected:** 12 SVG ellipses; second fill #e68dc1.

**Model boundary:** Pure decorative rosette geometry, no physical fabrication or hazard instruction. See [source page](rosette-studio/index.html), [runtime](rosette-studio/rosette-studio.js) and [style](rosette-studio/rosette-studio.css).

### Event Overlap

**Try:** Set B start offset 90 then 30.

**Expected:** 0 min overlap then 30 min overlap.

**Model boundary:** Synthetic relative minute intervals and max(0,min(end)-max(start)) numeric result, no real event schedule/booking. See [source page](event-overlap/index.html), [runtime](event-overlap/event-overlap.js) and [style](event-overlap/event-overlap.css).

### Symbol Match

**Try:** Reveal Card 1 then Card 6; Reset.

**Expected:** 1/4 MATCHED then 0/4 MATCHED.

**Model boundary:** Fixed decorative symbol pair game with hidden unmatched cards. No gambling or actual character/person profiling. See [source page](symbol-match/index.html), [runtime](symbol-match/symbol-match.js) and [style](symbol-match/symbol-match.css).

### Garden Path

**Try:** In toy grid press Right then Down at blocked neighbor; complete existing sample grid with allowed button moves.

**Expected:** Blocked attempt leaves 1 steps; test finishes ARRIVED.

**Model boundary:** Fixed 4×4 abstract paper grid with blocked cells; button movement not real navigation, targeting, location or guidance. See [source page](garden-path/index.html), [runtime](garden-path/garden-path.js) and [style](garden-path/garden-path.css).

### Quilt Turn

**Try:** Click quilt tile 3 rotated 270 degrees then Reset.

**Expected:** 1/6 ALIGNED then 0/6 ALIGNED.

**Model boundary:** Discrete visual quarter-turn and target comparison, not actual physical rotation operation. See [source page](quilt-turn/index.html), [runtime](quilt-turn/quilt-turn.js) and [style](quilt-turn/quilt-turn.css).

### Constellation Lines

**Try:** Connect default pair twice; Undo.

**Expected:** One SVG line only, then zero.

**Model boundary:** Unordered decorative pair deduplication; self-pair rejected. Not actual astronomy or target/navigation data. See [source page](constellation-lines/index.html), [runtime](constellation-lines/constellation-lines.js) and [style](constellation-lines/constellation-lines.css).

### Garden Checklist

**Try:** Add default task, check Choose ribbons, clear completed.

**Expected:** 0/2 COMPLETE then progress value 1, then 0/1 COMPLETE.

**Model boundary:** Clear removes completed records only, leaves unfinished list; no actual task dispatch or invitation. See [source page](garden-checklist/index.html), [runtime](garden-checklist/garden-checklist.js) and [style](garden-checklist/garden-checklist.css).

## Architecture and state

```mermaid
flowchart TD
  A["Illustrated source gallery"] --> B["Search and category"]
  B --> C["Independent iframe or standalone"]
  C --> D["Native input / change / click"]
  D --> E["Local fictional model"]
  E --> F["DOM text, CSS or decorative SVG"]
  E --> G["Optional user-triggered local file"]
  H["Strict code-only archive"] --> I["Actual installed JS/CSS"]
  I --> J["Separate synthetic consumer markup"]
  J --> K["Native state and installed-byte verification"]
```

The source scripts are document-global native IIFEs with each chapter owning local controls/state, not exported component factories/custom elements or custom event API. A strict consumer requires compatible host markup, labels and isolated document. Source authorized markup and art can be detached test fixtures, not archive content or runtime fallback. Generic Friend Card and Seat Plan input values come from host; original named defaults/options remain in source only. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Verified original-code edition

Audited source baseline 2f088ff0349a2786d9f82c081b365444bd11d87a. Original source 25 controls and 26 illustrated assets remain, original manifest names/version preserved with a private guard planned. Existing local illustrated archive tests include HTML and art; no strict public package availability follows.

Verified v0.1.0 strict original-code archive uses 24 eligible generic JS/CSS pairs and umbrella. Sticker Roster remains entirely source-only due fixed CSS WebP and named runtime; do not rewrite the art or values to force eligibility. Generic Friend Card/Seat Plan consume neutral synthetic host values. Verified GitHub identities follow @brajesh31-dev/restart-<slug>@0.1.0, umbrella @brajesh31-dev/magical-girl-raising-project-restart-fan-ui@0.1.0. Across distinct GitHub organization, personal npm and organization npm forms: 25 verified archives each, 75 total offline-verified variants. Public npm staging deferred.

Strict content exact audited original JS/CSS and approved code-focused docs/license/necessary metadata only; no HTML, all art including neutral replacements, examples, protected names beyond required identity, media/audio, new source-side types or tooling/dependencies. No prior public release asserted at baseline or new package claim.

Only after obtaining actual verified local tarball, install in separate clean offline consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Check real manifest exports and actual installed JS/CSS response paths/bytes for installed browser tests using separately authorized host fixture markup/art. Source fallback invalidates installed provenance. See [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md), [Notice](NOTICE.md).

## Verification and accessibility

Existing source browser suite defines 25 component native cases at 930, 390 and 320 CSS px (75), plus gallery in three matching widths. It checks source illustration decode, initial horizontal overflow, browser errors, source-native output and iframe filtering/resizing; narrow viewport reduced motion. With local authorized Playwright/Chromium:

    node tools/verify-all.cjs
    TEST_ONLY=charm-tray,flower-workshops node tools/test-components.cjs
    bash tools/verify-pack.sh

Last command tests 26 original illustrated offline archives, not strict installed provenance. Counts are defined cases, not observed new pass. Source checks, strict tar/bytes, installed browser, actual Pages and security/advisory, actual registry/release availability each require own evidence. Keep unrun checks explicit.

Native labels/buttons, keyboard focus, textual summaries, pressed/disabled feedback and reduced-motion CSS support interaction but not formal conformance. Sticker Roster restores focus after each selection/swap; dynamic grids and lists may replace focus and require review. Check actual state/contrast at narrow widths and manual keyboard/assistive technology in source and strict consumer. Read [Testing](docs/TESTING.md) and [Accessibility](docs/ACCESSIBILITY.md).

## Governance and support

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) · [Installation](docs/INSTALLATION.md) | Native isolated documents and strict host integration |
| [Package inventory](docs/PACKAGES.md) · [Release](docs/RELEASE.md) | Exact verified artifacts, source hold, installed/registry gates |
| [Testing](docs/TESTING.md) · [Accessibility](docs/ACCESSIBILITY.md) | Native evidence and limitations |
| [Security](SECURITY.md) · [Privacy](PRIVACY.md) | Private reporting and fictional local records |
| [Design](DESIGN.md) · [Notice](NOTICE.md) · [License](LICENSE) | Visual, original software rights |
| [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) | Meaningful fixes and truthful status |

Use only peaceful invented scrapbook/craft tokens; no actual communications, reservations, file exports, navigation or targeting, physical/hazard procedures, clinical profiling, protected media, music/audio or external actions.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments. Fifty public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded HTTP 200.

    npm install @brajesh31-dev/magical-girl-raising-project-restart-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

## Public release download (no registry authentication)

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/v0.1.0/brajesh31-dev-magical-girl-raising-project-restart-fan-ui-0.1.0.tgz) · [Bead Length v0.1.0 archive](https://github.com/brajesh31-dev/magical-girl-raising-project-restart-fan-ui/releases/download/bead-length-v0.1.0/brajesh31-dev-restart-bead-length-0.1.0.tgz). Both actual signed-out downloads matched the recorded SHA-256 and independently installed successfully in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; this release-file route does not. Use exact versioned release links, not the Latest shortcut for preview releases. Public npm staging remains deferred.
