# UI Controls, Iconography & Accessibility Contract

**Feature**: `007-streamline-intuitive-ux` | **Date**: 2026-12-22

## 1. Decluttered Interactive Surfaces Contract (FR-001, FR-002, FR-003, FR-009)

| Surface | Selector | Visual Presentation | Removed Text (MUST NOT appear) | Accessibility Contract |
|---|---|---|---|---|
| Tabletop Deck | `[data-testid="deck-station"]` / `[data-action="draw-one"]` | `Mazzo`/`Deck` header + stacked 5:8 card back; dimmed & disabled at 5/5; zero bottom cue badge (`[data-testid="deck-cue"]` absent) | `"Tocca per pescare"`, `"Tap to draw"`, `"Stesa completa"`, `"Spread full"` | `aria-label` & `title` switch between `drawCardAria` (0..4) and `deckLimitReached` (5/5) |
| Empty Spread Slots (`01`–`05`) | `[data-action="draw-from-slot"]` | Slot numeral header + framed dashed slot containing centered `✦` emblem | `"Tocca per pescare"`, `"Tap to draw"` | `aria-label={emptySlotDrawAria(position)}` |
| Revealed Card Front | `[data-action="open-card"]` | Unobstructed artwork, frame, numeral badge, title plate with title only | `"Apri spunti"`, `"View hints"` | `aria-label={cardAriaLabel(...)}` |
| Face-Down Card Back | `[data-action="reveal-card"]` | Unobstructed golden filigree card-back artwork | `"Rivela"`, `"Reveal"` | `aria-label={cardFaceDownAria(position)}` |
| Detail Modifier Section | `.dialog-modifier-section` | Heading + random chip + modifier chips (+ active callout only when selected) | `"Aggiungi o cambia una lente..."`, `"Attach or switch a narrative lens..."` | Semantic `<section aria-labelledby>` + `aria-pressed` chips |
| Footer | `.tarot-footer` | Concise atmospheric signature only | `"Clicca qualsiasi carta..."`, `"Click any drawn card..."` | Semantic `<footer>` |

## 2. Unified Icon-Only `X` Close & Dismiss Contract (FR-004, FR-005, FR-010, FR-011)

All 6 close/dismiss buttons MUST render **zero visible text nodes**, contain `<CloseIcon />` (`aria-hidden="true"`), and expose localized `aria-label` + `title`:

| Surface | Selector | Placement | `aria-label` | `title` | Min Dimensions (Desktop / Mobile) |
|---|---|---|---|---|---|
| Card Detail Dialog | `[data-action="close-dialog"]` | Dialog header right | `copy.closeLabel` | `copy.closeLabel` | `40×40px` / `45×45px` |
| Artwork Lightbox | `[data-action="close-lightbox"]` | Lightbox header right | `copy.lightboxCloseAria` | `copy.closeLabel` | `40×40px` / `45×45px` |
| Copy Fallback Dialog | `[data-action="close-fallback"]` | Dialog header right | `copy.closeLabel` | `copy.closeLabel` | `40×40px` / `45×45px` |
| Icebreaker Spotlight | `[data-action="icebreaker-dismiss"]` | Spotlight upper-right header | `copy.closeLabel` | `copy.closeLabel` | `40×40px` / `45×45px` |
| Presentation Bar | `[data-action="exit-presentation"]` | Right side of floating bar | `copy.presentationExitAria` | `copy.presentationExitAria` | `44×44px` / `45×45px` |
| Invalid Share Notice | `[data-action="dismiss-share-notice"]` | Right end of warning banner | `copy.dismissNoticeAria` | `copy.dismissNoticeAria` | `32×32px` / `44×44px` |

## 3. Icon-First Micro-Controls Contract (FR-006, FR-007, FR-008, FR-010, FR-011)

| Control | Selector | Icon Primitive | Visible Text | `aria-label` | `title` | Min Dimensions (Desktop / Mobile) |
|---|---|---|---|---|---|---|
| Slot Move Left | `[data-action="move-card-left"]` | `<ArrowLeftIcon size={16} />` | None | `copy.moveCardLeftAria(pos)` | `copy.moveCardLeftAria(pos)` | `36×36px` / `44×44px` |
| Slot Redraw | `[data-action="redraw-card"]` | `<RedrawIcon size={16} />` | None | `copy.redrawCardAria(pos, title)` | `copy.redrawCardCta` | `36×36px` / `44×44px` |
| Slot Move Right | `[data-action="move-card-right"]` | `<ArrowRightIcon size={16} />` | None | `copy.moveCardRightAria(pos)` | `copy.moveCardRightAria(pos)` | `36×36px` / `44×44px` |
| Artwork Zoom Trigger | `[data-action="zoom-artwork"]` | Corner `.dialog-zoom-badge` with `<ExpandIcon size={16} />` | None | `copy.zoomArtworkAria(title)` | `copy.zoomArtworkAria(title)` | Full card frame (`>=148×236px`) |
| Detail Prev Card | `[data-action="prev-card"]` | `<ChevronLeftIcon size={18} />` | None | `copy.prevCardLabel` | `copy.prevCardLabel` | `44×44px` / `45×45px` |
| Detail Next Card | `[data-action="next-card"]` | `<ChevronRightIcon size={18} />` | None | `copy.nextCardLabel` | `copy.nextCardLabel` | `44×44px` / `45×45px` |
| Lightbox Prev Card | `[data-action="lightbox-prev-card"]` | `<ChevronLeftIcon size={18} />` | None | `copy.prevCardLabel` | `copy.prevCardLabel` | `44×44px` / `45×45px` |
| Lightbox Next Card | `[data-action="lightbox-next-card"]` | `<ChevronRightIcon size={18} />` | None | `copy.nextCardLabel` | `copy.nextCardLabel` | `44×44px` / `45×45px` |

## 4. Retained Labeled Domain Controls (FR-012)

The following controls MUST retain concise localized visible text labels:
- Quick-deal presets (`1 carta`..`5 carte` / `1 card`..`5 cards`)
- Deal face-down switch (`Pesca coperte` / `Deal face-down`)
- Reveal All button (`Rivela tutte` / `Reveal All`)
- Random Icebreaker button (`Spunto casuale` / `Random Icebreaker`)
- Spotlight actions (`Un altro spunto` / `Pick another`, `Apri carta` / `Open card`)
- Standalone detail-pane redraw button (`Ripesca carta` / `Redraw card`, paired with `<RedrawIcon size={16} />`)
- Copy fallback select-all button (`Seleziona tutto` / `Select all`)
- Narrative modifier chips/dropdown options and random modifier chip in detail dialog
- Card-level random prompt chip (`Spunto casuale` / `Random prompt`)

## 5. Responsive, Keyboard & Reduced-Motion Contract (FR-013)

- Zero horizontal overflow (`scrollWidth <= clientWidth`) across `320px`, `390px`, `768px`, and `1440px` viewports.
- All interactive controls on mobile (`<= 760px`) meet `>= 44×44px` bounding box.
- Focus restoration on dismissal (card detail → card button; lightbox → zoom artwork trigger; copy fallback → copy/share button; icebreaker spotlight → active icebreaker button; presentation mode → presentation toggle) and layered `Escape` + `ArrowLeft`/`ArrowRight` shortcuts remain unchanged.
- All icon hover transitions (e.g., refresh icon rotation, zoom badge scale/lift) are suppressed under `@media (prefers-reduced-motion: reduce)`.
