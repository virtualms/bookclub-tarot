# Quickstart & Validation Guide: Bookclub Tarot Discussion App

**Feature**: `001-bookclub-tarot-draw` | **Date**: 2026-12-20

This guide describes how to run, verify, and validate the GitHub Pages static build of
**Bookclub Tarot** end-to-end once implemented.

---

## Prerequisites

- **Node.js**: `>= 20.x` (verified locally on Node `v24.16.0`)
- **npm**: `>= 10.x` (verified locally on npm `11.13.0`)

---

## Setup & Commands

```bash
# Install dev/build/test dependencies (zero runtime dependencies)
npm install

# Run local development server with hot reload
npm run dev

# Run the complete static quality + test + build gate
npm run verify

# Run browser E2E & WCAG AA accessibility tests (desktop + mobile)
npm run test:e2e

# Build & locally preview the exact GitHub Pages static bundle (dist/)
npm run build
npm run preview
```

---

## End-to-End Validation Scenarios

### Scenario 1 — Initial Italian Load & Incremental 5-Card Draw (`US1`, `FR-001`–`FR-005`, `FR-015`)
1. Open the preview URL in a fresh browser context.
2. **Expected**:
   - The page loads in **Italian** by default (`<html lang="it">`) with the Midnight
     Celestial & Art Nouveau visual theme.
   - Spread counter shows `0 di 5 carte pescate`; quick-deal presets (`1`–`5`) and the
     tarot deck draw action are active.
3. Click the deck / "Pesca una carta" 5 times.
4. **Expected**:
   - Each card automatically flips face-up revealing its bespoke Gemini-generated Art
     Nouveau WebP illustration framed in burnished gold filigree, Roman numeral, Italian
     card title, and slot lens (`1` through `5`).
   - All 5 cards are unique.
   - At 5 cards, drawing is disabled with clear status indicating the 5-card limit is
     reached; clicking rapidly cannot produce a 6th card or duplicates.

### Scenario 2 — Card Description & Book Discussion Hints (`US2`, `FR-006`, `FR-007`)
1. Click any revealed card in the spread.
2. **Expected**:
   - The Card Detail `<dialog>` opens within 150ms showing enlarged WebP card artwork
     (`naturalWidth > 0`), numeral, Italian title, 3–4 thematic keywords, literary
     interpretation, and at least 3 concrete Italian book discussion hints.
3. Use the Next/Previous buttons (or `ArrowRight` / `ArrowLeft`) to step through all
   drawn cards.
4. Press `Escape` (or click backdrop / close button).
5. **Expected**:
   - Dialog closes cleanly, spread remains intact, and keyboard focus returns to the
     triggering card button.

### Scenario 3 — Quick Spread Deal, Reload Persistence & Copy Guide (`US3`, `FR-004`, `FR-009`, `FR-013`, `FR-014`)
1. Click "Nuova Lettura" to clear and reshuffle the table to 0 of 5.
2. Select the `3` quick-deal preset to deal 3 unique cards at once, then draw 1 more
   card manually (4 of 5 total).
3. Reload the browser page.
4. **Expected**: The exact same 4 cards remain in slots 1–4.
5. Click "Copia Guida alla Discussione".
6. **Expected**: Polite confirmation appears and clipboard contains formatted Italian
   discussion prompts matching the 4 drawn cards (see [ui-state-contract.md](./contracts/ui-state-contract.md)).
   When clipboard permissions are denied, a selectable text fallback dialog opens.

### Scenario 4 — Bilingual Switching, Responsive Layout & Accessibility (`US4`, `FR-010`–`FR-012`, `FR-015`)
1. With cards already drawn (and also while a card detail dialog is open), switch the
   language toggle from `IT` to `EN` and back to `IT`.
2. **Expected**:
   - `<html lang>` updates immediately; all UI labels, position lenses, card titles,
     descriptions, discussion hints, and copied discussion guide switch cleanly without
     resetting the spread.
   - Reloading preserves the selected language.
3. Resize / test on desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`)
   viewports.
4. **Expected**:
   - Zero horizontal overflow, zero clipped card artwork or titles, smooth scroll inside
     card detail dialog on small screens.
   - Full keyboard navigation with visible gold focus rings, WCAG AA contrast verified
     by `axe-core`, and simplified transitions under `prefers-reduced-motion: reduce`.

### Scenario 5 — GitHub Pages Static Deployment Verification
1. Inspect `dist/` after `npm run build`: confirm `index.html`, `.nojekyll`, all 23
   optimized WebP illustrations under `dist/cards/`, and relative `./assets/...` +
   `./cards/...` paths with zero absolute root-only URLs that break on `/bookclub-tarot/`
   subpath hosting.
2. Verify `.github/workflows/deploy.yml` runs `npm run verify` before publishing `dist/`
   to GitHub Pages.
