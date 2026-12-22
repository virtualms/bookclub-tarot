# Quickstart Validation Guide: Shareable Reading Link & Tactile Table Ritual

**Feature**: `004-shareable-url-table-ritual`  
**References**: [spec.md](./spec.md) · [data-model.md](./data-model.md) · [share-url-contract.md](./contracts/share-url-contract.md) · [table-ritual-contract.md](./contracts/table-ritual-contract.md)

---

## Prerequisites

- Node.js 22+ and npm installed
- Dependencies installed (`npm ci` or `npm install`)
- Local dev server (`npm run dev`) or production build (`npm run build && npm run preview`)

---

## Automated Verification Suite

Run the full verification gate (formatting, ESLint, Stylelint, TypeScript strict check, Vitest unit & integration suites, Vite production build, and Playwright cross-viewport + WCAG AA E2E suite):

```bash
npm run verify && npm run test:e2e
```

Expected outcome:
- Zero Prettier, ESLint, Stylelint, or `tsc --noEmit` warnings/errors.
- All unit tests pass, including `tests/unit/share-url.test.ts` and extended `tests/unit/reading.test.ts` / `tests/unit/session-storage.test.ts` / `tests/unit/discussion-guide.test.ts`.
- All React Testing Library integration tests pass, including `tests/integration/shareable-url.test.tsx`, `tests/integration/table-ritual.test.tsx`, and updated `tests/integration/accessibility.test.tsx`.
- All Playwright E2E scenarios pass across `desktop` (`1440×900`), `tablet` (`834×1112`), `mobile` (`390×844`), and `mobile-compact` (`320×660`) with zero `@axe-core/playwright` WCAG AA violations.

---

## Manual End-to-End Validation Scenarios

1. **Shareable Reading Link (US1)**:
   - Draw 3 cards, attach modifiers to 2 of them, optionally switch language to `EN`, and click **Share Spread** (`Condividi Stesa`).
   - Confirm success banner appears and clipboard contains `#r=1.en....`.
   - Open that URL in a clean private/incognito tab (and in a tab that already has a different reading saved). Confirm the exact 3 cards, order, modifiers, reveal states, and language load immediately.
   - Modify one card (e.g., draw a 4th card) and reload the page: confirm your 4-card edit persists (does not revert to the old 3-card shared link) and browser Back history was not polluted.
   - Open a corrupted URL such as `#r=1.it.99,00,00` or `#r=garbage`: confirm no crash, zero duplicate cards, valid recovery, and visible bilingual notice banner.

2. **Interactive Empty Slots (US2)**:
   - On an empty or partially filled table, click or press `Enter` on any empty slot (`01`–`05`).
   - Confirm the next card is dealt smoothly into the next sequential open slot until 5/5 are filled.

3. **Concealed Deal & Progressive Reveal (US3)**:
   - Toggle **Deal face-down** (`Pesca coperte`) ON and quick-deal 3 cards.
   - Confirm all 3 cards land showing only the card back + reveal cue, no modifier bars, no redraw buttons, and **Copy Discussion Guide** is disabled.
   - Tap card `02` to reveal it: confirm smooth 3D flip, modifier bar appears, **Copy Discussion Guide** becomes enabled and exports ONLY card `02`, and opening card `02` hides Prev/Next navigation (only 1 revealed card).
   - Click **Reveal All** (`Rivela tutte`): confirm cards `01` and `03` flip face-up in a brief stagger and full navigation/export unlocks.

4. **Single-Card Redraw / Mulligan (US4)**:
   - Assign a modifier (e.g., *Turning Point*) to a revealed card and click **Redraw** (`↻`) on its slot.
   - Confirm only that slot changes to a different card not on the table while keeping its *Turning Point* modifier intact.
   - Open the card detail dialog and trigger **Redraw card** from inside the dialog: confirm the dialog stays open and updates smoothly to the newly drawn card.

5. **Reorder Drawn Cards (US5)**:
   - With 3 cards on the table, click **Move right** (`→`) on slot `01` (or drag slot `01` onto slot `03`).
   - Confirm card, modifier, and revealed state move together, slot numbers remain `01`–`03`, and both the copied discussion guide and copied shareable link reflect the new order.

6. **Tactile Deck Shuffle Feedback (US6)**:
   - Click **New Reading** (`Nuova Lettura`): observe the crisp `< 600 ms` deck shuffle motion on the deck pile.
   - Immediately click the deck pile mid-shuffle: confirm a new card draws without any lag or blocked input.
   - Toggle OS/DevTools `prefers-reduced-motion: reduce` and click **New Reading**: confirm lateral/rotational deck motion is suppressed cleanly.
