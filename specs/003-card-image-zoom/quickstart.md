# Quickstart & Validation Guide: Full-Artwork Card Zoom in Detail View

**Feature**: `003-card-image-zoom` | **Date**: 2026-12-22

Use this guide to validate the full-artwork card zoom lightbox end-to-end. For state and component specifications, see [data-model.md](./data-model.md) and [lightbox-contract.md](./contracts/lightbox-contract.md).

---

## Prerequisites

- Node.js 22+ and npm dependencies installed (`npm ci`)
- Playwright Chromium installed (`npx playwright install chromium`)

---

## 1. Automated Verification Gate

Run from the repository root:

```bash
npm run verify
npm run test:e2e
```

**Expected outcome**:
- Prettier, ESLint (`.ts/.tsx`), Stylelint (`src/styles/**/*.css`), and `tsc --noEmit` pass with zero warnings/errors.
- Vitest passes all unit, integration, `card-artwork-zoom.test.tsx`, and `axe-core` accessibility tests (including open lightbox checks).
- Playwright E2E passes across `desktop` (1440×900), `tablet` (768×1024), `mobile` (390×844), `mobile-compact` (320×667), and short landscape (`667×375`) viewports:
  - Lightbox opens within `< 150ms` of clicking the detail card artwork.
  - Enlarged image bounding box sits 100% inside the visible viewport with zero cropping and zero horizontal overflow.
  - First `Escape` closes only the lightbox (detail stays open, focus returns to `[data-action="zoom-artwork"]`); second `Escape` closes the detail dialog.
  - Mobile touch targets measure `>= 44px` and `@axe-core/playwright` reports zero WCAG AA violations.

---

## 2. Interactive Visual & UX Smoke Checks

Start the dev or preview server:

```bash
npm run dev
# or after build:
npm run preview
```

Verify interactively:

1. **One-Click Zoom & Uncropped Artwork**:
   - Deal 3 cards, click card 1 to open details, verify the `Ingrandisci` cue appears on the card frame, and click the card artwork.
   - Confirm the complete artwork opens edge-to-edge without the gold filigree frame or text overlays covering it.
2. **All Dismissal Paths & Layer Isolation**:
   - Dismiss via close button, via clicking outside the image, via clicking the image itself, and via `Escape` — confirming each time that the card detail dialog remains open underneath and keyboard focus returns to the card artwork button.
3. **Multi-Card Stepping & Sync**:
   - Inside the enlarged view, press `→` / `←` or use Prev/Next buttons to browse drawn cards, then close the lightbox and verify the card detail view shows the last inspected card.
   - Reset and deal 1 single card, open zoom, and confirm Prev/Next navigation buttons are omitted.
4. **Bilingual & Reduced Motion**:
   - Switch to English (`EN`) and confirm cues (`Full view`), captions, and ARIA labels switch cleanly.
   - Toggle `prefers-reduced-motion: reduce` in DevTools and verify transitions simplify immediately.
