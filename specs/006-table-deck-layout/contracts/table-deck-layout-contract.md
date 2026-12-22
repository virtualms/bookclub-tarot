# Contract: Tabletop Left-Side Deck & Streamlined Quick Commands

**Feature**: `006-table-deck-layout` | **Date**: 2026-12-22

## 1. Tabletop Deck (`DeckStack.tsx`)

- Container: `<aside className="deck-station" data-testid="deck-station" aria-label={copy.deckHeading}>` rendered inside `.reading-table` immediately before `<SpreadGrid>` (omitted when `isPresentationMode === true`).
- Header alignment row: `<div className="slot-header"><span className="slot-index deck-station__heading">{copy.deckHeading}</span></div>`.
- Interactive deck trigger: `<motion.button type="button" className="deck-stack-btn" data-action="draw-one" data-shuffle-version={shuffleVersion} aria-label={isFull ? copy.deckLimitReached : copy.drawCardAria} disabled={isFull} onClick={onDrawOne}>`.
- Visual cue beneath the deck: `<span className="deck-station__cue" data-testid="deck-cue">` rendering `✦ {copy.deckDrawCue}` when `!isFull` and `✦ {copy.deckFullCue}` when `isFull`.
- Shuffle animation layers (`.deck-stack-layer--left`, `.deck-stack-layer--right`, `.deck-stack-visual`) animate on `shuffleVersion > 0` unless `useReducedMotion()` is active.

## 2. Streamlined Quick-Commands Bar (`DeckAltar.tsx`)

- Container: `<section className="deck-altar" aria-label={copy.deckRegionLabel}>` (omitted when `isPresentationMode === true`).
- MUST NOT render:
  - `[data-testid="drawn-counter"]` (or any `"X di 5 carta/carte pescate"` / `"X of 5 card/cards drawn"` text),
  - `.deck-stack-btn`,
  - any `[data-action="draw-one"]` button inside `.deck-altar`.
- MUST render and preserve all quick-command selectors:
  - `[data-action="quick-deal"][data-count="1..5"]` when `drawnCount === 0`,
  - `[data-action="toggle-face-down"]`,
  - `[data-action="reveal-all"]` when `drawnCount > revealedCount`,
  - `[data-action="pick-table-icebreaker"]` (`disabled={revealedCount === 0}`),
  - `[data-action="toggle-presentation"]` (`disabled={drawnCount === 0}`),
  - `[data-action="share-spread"]`, `[data-action="copy-guide"]`, `[data-action="reset-reading"]` when `drawnCount > 0`,
  - Status banners (`copy-status-banner`, `share-status-banner`, `share-invalid-notice`).

## 3. Spatial & Responsive Geometry Contract

- **Desktop (`1440×900`) & Tablet (`768×1024`)**:
  - `deckStationRect.right <= spreadGridRect.left` (deck sits strictly to the left of the spread cards).
  - `deckStackBtnRect.top` aligns cleanly with the first card/slot row (`Math.abs(deckStackBtnRect.top - firstSlotInteractiveRect.top) <= 8`).
  - `deckAltar` contains 0 `[data-action="draw-one"]` elements.
- **Mobile (`390×844` & `320×667`)**:
  - Zero horizontal overflow (`document.documentElement.scrollWidth <= document.documentElement.clientWidth`).
  - Deck stacks cleanly above the spread slots with `>=44×44px` hit target on `.deck-stack-btn` and all quick-command buttons.
- **Presentation Mode**:
  - Both `section.deck-altar` and `[data-testid="deck-station"]` are unmounted (`count === 0`).
  - Exiting Presentation Mode restores both cleanly.
