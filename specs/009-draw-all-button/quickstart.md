# Quickstart Validation Guide: Single "Draw All" Button Replacing Quick-Spread Presets

**Feature**: `009-draw-all-button` | **Date**: 2026-12-22

## Automated Verification Commands

```bash
npm run verify
npm run test:e2e
```

## Validation Scenarios

Reference [draw-all-contract.md](./contracts/draw-all-contract.md) and [data-model.md](./data-model.md):

1. **Empty Table → "Pesca Tutte" / "Draw All"**:
   - Load the app: confirm zero `"Stesa rapida"` / `"Quick spread"` or `1–5` preset buttons exist and a single enabled **"Pesca Tutte"** button is visible.
   - Click **"Pesca Tutte"**: confirm 5 unique cards fill slots `01`–`05`, and both **"Pesca Tutte"** and the tabletop deck become disabled.
   - Click **"Nuova Lettura"**: confirm spread clears and **"Pesca Tutte"** re-enables.

2. **Partial Table + Mixed Modifiers & Face-Down**:
   - Draw 2 cards via the tabletop deck, attach a narrative modifier to card 1, toggle **"Pesca coperte"** on, then click **"Pesca Tutte"**.
   - Confirm cards 1–2 remain face-up with their exact IDs and modifier intact, while only cards 3–5 are drawn face-down (total 5 unique cards, `"Rivela tutte"` visible).

3. **Bilingual & Multi-Viewport Ergonomics**:
   - Switch to English in Settings: confirm label updates to **"Draw All"** with localized `aria-label` and live announcement.
   - Verify `>= 44×44px` mobile touch target, zero horizontal overflow across `320px–1440px+`, Presentation Mode hiding, and 0 `axe-core` WCAG AA violations.
