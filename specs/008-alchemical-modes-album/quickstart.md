# Quickstart Validation Guide: Alchemical Top Navigation Bar, Card Album & Settings Modes

**Feature**: `008-alchemical-modes-album` | **Date**: 2026-12-22

## Prerequisites

- Node.js 20+ with project dependencies installed
- Playwright Chromium browser installed for E2E verification

## Automated Verification Commands

Run full formatting, ESLint, Stylelint, TypeScript, Vitest (unit + integration + `axe-core`), and production build checks:

```bash
npm run verify
```

Run multi-viewport Playwright E2E + `@axe-core/playwright` WCAG AA suite:

```bash
npm run test:e2e
```

## End-to-End Validation Scenarios

Reference [modes-album-contract.md](./contracts/modes-album-contract.md) and [data-model.md](./data-model.md) for selectors, alchemical symbols, and accessibility contracts.

1. **Alchemical Top Navigation Bar & Session Preservation**:
   - Launch the app and verify the top bar renders **Lettura Tarocchi** (Sun/Gold SVG), **Album** (Philosopher's Stone SVG), and **Settings** (Mercury SVG), with **Lettura Tarocchi** active by default.
   - Draw 3 cards (assign a modifier to card 1), switch to **Album**, then **Settings**, then back to **Lettura Tarocchi**: verify all 3 cards, order, and modifier remain intact.
   - Enter Presentation Mode: confirm the top navigation bar hides cleanly and reappears upon exiting.

2. **Album Mode — 22 Arcana Gallery, Search, Inspection & Full-Artwork Zoom**:
   - Switch to **Album** and confirm all 22 Major Arcana (`0`–`XXI`) render in canonical order with loaded illustrations.
   - Search by title, Roman numeral (`IX`), and literary keyword; verify filtered count (`X di 22` / `X of 22`), empty-search state with reset button, and clear-search icon button.
   - Open a card in the Album: confirm read-only detail view (zero redraw/modifier controls), step prev/next via icon buttons and Arrow keys, open full-viewport unobstructed artwork lightbox, test 2-step Escape layering and focus restoration.

3. **Settings Mode & Persistence**:
   - Switch to **Settings**: toggle **English**, enable **Deal face-down**, and enable **Reduce animations**; reload the page and confirm all three preferences persist (and `data-reduced-motion="true"` applies).
   - Reset an active reading from Settings and verify confirmation and empty table state.
   - Navigate to a `#r=1.it.00,09` share link while in Album or Settings and confirm automatic switch back to **Lettura Tarocchi** with the shared spread hydrated.
