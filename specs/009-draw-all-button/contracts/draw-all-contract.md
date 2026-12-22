# Draw All Command Bar Contract

**Feature**: `009-draw-all-button` | **Date**: 2026-12-22

## 1. Removed Quick-Spread Controls (FR-001)

- Zero elements matching `.quick-deal-bar`, `.quick-deal-label`, `.quick-deal-btn`, or `[data-action="quick-deal"]` may appear anywhere in the DOM.
- Zero occurrences of `"Stesa rapida"` / `"Quick spread"` or `"1 carta"`..`"5 carte"` / `"1 card"`..`"5 cards"` may appear in the command bar.

## 2. Single "Pesca Tutte" / "Draw All" Button Contract (FR-002..FR-006, FR-008, FR-009)

- Selector: `<button type="button" className="btn btn--primary" data-action="draw-all">` inside `section.deck-altar .action-bar`.
- Visible label: `"Pesca Tutte"` (IT) / `"Draw All"` (EN).
- `aria-label`: `copy.drawAllAria(MAX_SPREAD_CARDS - drawnCount)`.
- Disabled state: `disabled={drawnCount >= MAX_SPREAD_CARDS}` (remains anchored in place without layout shift; re-enables immediately after `reset()`).
- Activation when `0 <= drawnCount < 5`:
  - Draws exactly `5 - drawnCount` unique cards into the next open slots.
  - Preserves every already-drawn card's `cardId`, `position`, `revealed`, and `modifierId` without remounting or re-animating it.
  - Newly drawn cards respect active `dealFaceDown` and stagger-animate (`0 .. addedCount - 1`).
  - Clears any active `#r=` share hash via `replaceState` (through `mutationVersion`).
  - Emits polite live-region announcement via `copy.announceDrewAll(...)`.
- Hidden during Presentation Mode along with `section.deck-altar`.
- Touch target on mobile (`<= 760px`): `>= 44×44px` with zero horizontal overflow across `320px–1440px+` and 0 WCAG AA violations.
