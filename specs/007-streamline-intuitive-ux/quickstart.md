# Quickstart Validation Guide: Streamlined Intuitive UX & Icon-First Controls

**Feature**: `007-streamline-intuitive-ux` | **Date**: 2026-12-22

## Prerequisites

- Node.js 20+ and npm dependencies installed (`npm ci` if needed)
- Playwright Chromium browser installed for E2E checks

## Automated Verification Commands

Run the full static + unit/integration + build verification gate:

```bash
npm run verify
```

Run the multi-viewport Playwright E2E + `axe-core` WCAG AA suite:

```bash
npm run test:e2e
```

## End-to-End Validation Scenarios

Reference [ux-controls-contract.md](./contracts/ux-controls-contract.md) and [data-model.md](./data-model.md) for exact selectors, tooltips, and accessibility rules.

1. **Decluttered Empty & Populated Table (IT & EN)**:
   - Open the app via `npm run dev` on desktop (`1440×900`) and mobile (`390×844`, `320×667`).
   - Confirm zero `"Tocca per pescare"` / `"Tap to draw"` labels appear near the deck or inside slots `01`–`05`.
   - Draw 5 cards via the deck and empty slots; confirm zero `"Stesa completa"` / `"Spread full"` badge below the deck (deck dims & disables cleanly), zero `"Apri spunti"` / `"View hints"` labels under card titles, and a concise footer signature.
   - Toggle `"Pesca coperte"` / `"Deal face-down"`, reset, and deal 3 cards; confirm clean unobstructed card-back artwork with zero `"Rivela"` / `"Reveal"` text pills, and click a face-down card to flip it open.

2. **Unified Icon-Only `X` Close & Dismiss Controls (6 Surfaces)**:
   - Open Card Detail Dialog → verify circular icon-only `X` button (no `"Chiudi"`/`"Close"` text), hover tooltip, and focus restoration on close.
   - Open Enlarged Artwork Lightbox → verify circular icon-only `X` button and close via `X`, artwork click, or `Escape`.
   - Trigger Manual Copy Fallback Dialog → verify circular icon-only `X` button.
   - Trigger Random Icebreaker Spotlight → verify icon-only `X` in the upper-right header while bottom row contains only `"Un altro spunto"` & `"Apri carta"`.
   - Enter Presentation Mode → verify floating bar shows icon-only `X` exit button (`title` + `aria-label`), and exiting restores focus.
   - Load an invalid `#r=invalid` hash → verify invalid share notice banner uses the same crisp vector `X` dismiss icon.

3. **Icon-First Micro-Controls & Bilingual Accessibility**:
   - Inspect per-card slot toolbars beneath revealed cards: symmetrical `[ ← ] [ ↻ ] [ → ]` icon-only buttons with zero `"Ripesca"`/`"Redraw"` text and localized hover tooltips.
   - Open Card Detail Dialog: verify discreet bottom-right corner zoom icon badge (no `"Ingrandisci"`/`"Full view"` text), zero modifier hint paragraph when no modifier is active, and compact icon-only `<` / `>` footer navigation buttons (and same in Lightbox).
   - Switch between `IT` and `EN`: confirm every tooltip, `aria-label`, and retained domain label updates immediately.
   - Verify keyboard-only navigation, WCAG AA contrast (`axe-core`), zero horizontal overflow, and `>= 44×44px` mobile touch targets.
