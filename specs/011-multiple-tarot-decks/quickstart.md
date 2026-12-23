# Quickstart Validation Guide: Multiple Selectable Decks & "Scrittori Famosi" Deck

**Feature**: `011-multiple-tarot-decks` | **Date**: 2026-12-23
**References**: [spec.md](./spec.md) · [data-model.md](./data-model.md) · [contracts/multi-deck-contract.md](./contracts/multi-deck-contract.md)

## Prerequisites

- Node.js & npm dependencies installed (`npm install`)
- Python 3 + Pillow (`PIL`) available for WebP conversion of generated artwork
- Playwright Chromium browser available (`npm run test:e2e`)

## Automated Verification Suite

```bash
npm run verify
npm run test:e2e
```

## Expected Validation Outcomes

1. **Unit Tests (`tests/unit/`)**:
   - `deck.test.ts`: Validates `DECK_CATALOG` (2 decks × 22 cards = 44 unique deck-prefixed cards), complete IT/EN editorial metadata, per-deck asset paths (`./cards/classic/*` and `./cards/writers/*`), and valid WebP headers for all generated files on disk.
   - `reading.test.ts`: Verifies `selectDeck` resets drawn cards and shuffles only the chosen deck's 22 cards, re-selecting the active deck is a no-op, and draws/redraws never leak cards across decks.
   - `share-url.test.ts`: Verifies prefixed round-trips (`#r=1.it.c00:s,...` and `#r=1.en.w00:s,...`), 100% backward-compatible decoding of legacy `#r=1.it.00:s,09h,19:r` Classic links, and partial/invalid recovery for mixed-deck or unknown-prefix URLs.
   - `session-storage.test.ts`: Verifies `deckId` round-trip persistence, legacy unprefixed Classic ID migration (`00-fool` → `classic-00-fool`), and cross-deck corruption guarding.
   - `album.test.ts`: Verifies Album deck filter (`'classic'`, `'writers'`, `'all'`) + text search composition and stepping boundaries.
   - `discussion-guide.test.ts`: Verifies discussion guide formatting for both Classic and Famous Writers spreads.
2. **Integration Tests (`tests/integration/`)**:
   - Reading dropdown defaults to Classic, switches to Famous Writers with clean table reset, draws/inspects/copies/shares Writers cards, restores on reload and via share links, and hides in Presentation Mode.
   - Album deck filter defaults to Classic (22), switches to Famous Writers (22) and All decks (44), composes with text search, bounds modal/lightbox stepping, and leaves Reading state untouched.
   - `axe-core` reports 0 violations across Reading and Album with deck selectors active.
3. **Multi-Viewport E2E Tests (`tests/e2e/bookclub-tarot.spec.ts`)**:
   - Verifies Reading deck switch, Famous Writers draw/detail/zoom/share, Album deck filtering (`22` / `22` / `44`), `>=44×44px` mobile touch targets, zero horizontal overflow across `1440×900`, `768×1024`, `390×844`, and `320×667`, and zero `@axe-core/playwright` WCAG AA violations.
4. **Missing Assets Report (if any `429` occurred)**:
   - Any Famous Writers image blocked by HTTP `429` during Nano Banana 3 generation is itemized in the completion summary with numeral, author name, target file path (`public/cards/writers/...`), and generation prompt.
