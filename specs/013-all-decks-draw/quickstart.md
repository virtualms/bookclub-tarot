# Quickstart Validation Guide: Selectable "Tutti" (All Decks) Option

**Feature**: `013-all-decks-draw` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Prerequisites

- Node.js 20+ and npm dependencies installed (`npm install`)
- Playwright Chromium browser installed for E2E verification (`npx playwright install chromium` if not already cached)

## Automated Verification Suite

Run the complete local verification suite covering formatting, JS/TS linting, CSS linting, static type-checking, unit + integration tests, and production build:

```bash
npm run verify
```

Run multi-viewport Playwright E2E and accessibility checks:

```bash
npm run test:e2e
```

## End-to-End Validation Scenarios

Reference [contracts/all-decks-draw-contract.md](./contracts/all-decks-draw-contract.md) and [data-model.md](./data-model.md) for exact invariants.

1. **Select "Tutti" / "All" & Draw Mixed-Deck Spread (US1)**:
   - Open the app (`npm run dev`), confirm the Reading deck dropdown defaults to **Classico** (IT) / **Classic** (EN) and offers **Tutti** (IT) / **All** (EN).
   - Switch to **Tutti**, draw cards via the deck stack and **Pesca Tutte** / **Draw All**, and redraw individual cards.
   - Verify cards from multiple decks appear together without duplicates, switching decks resets the spread while preserving preferences, and re-selecting **Tutti** is a no-op.
2. **Persistence, Shareable Links & Discussion Guide (US2)**:
   - Draw a mixed-deck spread under **Tutti** (with narrative modifiers and at least one concealed card), reload the browser, and verify **Tutti** and all drawn cards restore identically.
   - Click **Condividi Stesa** / **Share Spread**, verify the generated URL encodes the `#r=1.<locale>.<slots>.a` format, open it in a fresh context, and confirm **Tutti** and all mixed-deck cards restore with zero invalid-link banners.
   - Open legacy `#r=1.it.00,19` and single-deck `#r=1.it.w00,w14` links to verify 100% backward compatibility.
   - Copy the **Guida alla Discussione** / **Discussion Guide** and confirm the header displays `(Tutti)` / `(All)` and every revealed card across all decks is included.
3. **Visual Craft, Interactions, Album Isolation & Accessibility (US3)**:
   - Verify tabletop deck stack (`data-deck-id="all"`), face-down card backs per deck, card detail Previous/Next stepping, full-artwork lightbox zoom, table/card icebreakers, and Presentation Mode.
   - Switch to **Album**, change the Album deck filter, return to **Lettura Tarocchi**, and confirm the active **Tutti** reading is untouched.
   - Verify responsive layouts (`320px–1440px+`), `>= 44×44 px` mobile touch targets, reduced motion, and 0 `axe-core` WCAG AA violations.
