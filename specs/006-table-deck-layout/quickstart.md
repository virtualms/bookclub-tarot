# Quickstart Validation Guide: Tabletop Left-Side Deck & Streamlined Quick Commands

**Feature**: `006-table-deck-layout` | **Date**: 2026-12-22

## Verification Commands

```bash
npm run verify && npm run test:e2e
```

## Validation Scenarios

Refer to [contracts/table-deck-layout-contract.md](./contracts/table-deck-layout-contract.md) and [data-model.md](./data-model.md) for selector and layout details.

1. **Left-Side Tabletop Deck Placement (US1, SC-001)**:
   - Open on desktop (`1440×900`) and tablet (`768×1024`).
   - Confirm `[data-testid="deck-station"]` sits strictly to the left of `.spread-grid`, outside `section.deck-altar`, aligned horizontally with slot `01`.
2. **Direct Deck Drawing & Full-Spread State (US1, SC-002)**:
   - Click `.deck-stack-btn[data-action="draw-one"]` 5 times to populate slots `01`–`05`.
   - Confirm the deck becomes disabled at 5 cards and updates `[data-testid="deck-cue"]` to `"Stesa completa"` / `"Spread full"`.
   - Click `[data-action="reset-reading"]`: confirm `data-shuffle-version` increments on the tabletop deck and slots reset cleanly.
3. **Zero Drawn Counter & Zero Redundant Draw CTA (US2, SC-002)**:
   - Inspect DOM in both Italian and English across 0, 1, and 5 drawn cards: confirm `[data-testid="drawn-counter"]` does not exist, no `"di 5 carta"` / `"of 5 card"` visible counter text exists, and `section.deck-altar` contains zero `[data-action="draw-one"]` buttons while retaining quick-deal presets and all quick commands.
4. **Responsive & Presentation Mode Verification (US3, SC-003, SC-004)**:
   - Verify zero horizontal overflow and `>=44×44px` mobile touch targets across `390×844` and `320×667`.
   - Enter Presentation Mode: confirm both `section.deck-altar` and `[data-testid="deck-station"]` are hidden; exit and confirm both reappear.
   - Confirm zero WCAG AA violations via `axe-core` and `@axe-core/playwright`.
