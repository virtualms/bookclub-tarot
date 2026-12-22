# Tasks: Single "Draw All" Button Replacing Quick-Spread Presets

**Input**: Design documents from `/specs/009-draw-all-button/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/draw-all-contract.md`, `quickstart.md`

**Tests**: Required by Constitution Principle II (Comprehensive Testing Discipline — NON-NEGOTIABLE). Covers domain unit tests, integration tests, `axe-core` WCAG AA audits, and multi-viewport Playwright E2E coverage.

**Organization**: Grouped by user story (`US1` → `US2` → `US3`) with explicit file paths and `data-model.md` citations.

---

## Phase 1: Setup

- [X] T001 Verify clean baseline repository state before modifying quick-spread controls (`package.json`)

---

## Phase 2: Foundational (Domain Transition & Copy Dictionary)

- [X] T002 [P] Replace `dealQuickSpread` with pure `drawAllRemainingCards` per `data-model.md` in `src/domain/reading.ts`
- [X] T003 [P] Remove obsolete `UiDictionary.quickDealLabel`, `UiDictionary.quickDealOption`, `UiDictionary.quickDealAria`, and `UiDictionary.announceDealt`, and add `UiDictionary.drawAllCta`, `UiDictionary.drawAllAria`, and `UiDictionary.announceDrewAll` per `data-model.md` in `src/data/i18n.ts`
- [X] T004 [P] Remove unused `QUICK_DEAL_VARIANTS` from `src/motion/presets.ts`
- [X] T005 Update `src/hooks/useReadingSession.ts` to replace `QUICK_DEAL` / `quickDeal` with `DRAW_ALL` / `drawAll`, populating `dealBatch` strictly for newly added cards and emitting `UiDictionary.announceDrewAll`
- [X] T006 [P] Update `tests/unit/reading.test.ts` to test `drawAllRemainingCards` from `0`, `1`, `2`, `3`, `4`, and `5` cards, preserving existing modifiers/revealed states, mixed face-down mode, pool recycling after repeated redraws, and idempotency

---

## Phase 3: User Story 1 - Single "Pesca Tutte" / "Draw All" Button Filling Remaining Spread Slots (Priority: P1) 🎯 MVP

**Goal**: Replace `"Stesa rapida: 1–5 carte"` with one primary **"Pesca Tutte"** (IT) / **"Draw All"** (EN) button that draws all remaining unique cards up to 5 and disables cleanly when full (FR-001, FR-002, FR-003, FR-004, FR-006, FR-007).

- [X] T007 [US1] Replace `.quick-deal-bar` and `DeckAltarProps.onQuickDeal` with `DeckAltarProps.onDrawAll` and a single primary `[data-action="draw-all"]` button (`UiDictionary.drawAllCta`, `UiDictionary.drawAllAria`, `disabled={isFull}`) per `data-model.md` in `src/components/DeckAltar.tsx`
- [X] T008 [US1] Pass `onDrawAll={drawAll}` instead of `onQuickDeal={quickDeal}` to `DeckAltar` in `src/App.tsx`
- [X] T009 [P] [US1] Remove dead `.quick-deal-bar`, `.quick-deal-label`, and `.quick-deal-btn` CSS rules and balance `.deck-commands-row` alignment across desktop, tablet, and mobile (`>=44×44px` touch targets, zero overflow) in `src/styles/layout.css`

---

## Phase 4: User Story 2 & User Story 3 - Integration, Bilingual, Accessibility & Multi-Viewport Verification (Priority: P2–P3)

**Goal**: Verify full compatibility with face-down dealing, partial spreads, shared `<5`-card links, single-card deck draws, Presentation Mode, bilingual IT/EN copy, `axe-core` WCAG AA, and `>=44×44px` mobile touch targets across `320px–1440px+` (FR-005, FR-008, FR-009, SC-001–SC-003).

- [X] T010 [P] [US2] Update `tests/integration/reading-flow.test.tsx` to assert zero `[data-action="quick-deal"]` / `"Stesa rapida"` controls, single `"Pesca Tutte"` button filling empty (`0 → 5`) and partial (`2 → 5`) spreads preserving existing cards/modifiers, disabling at 5/5, and re-enabling after reset
- [X] T011 [P] [US2] Update `tests/integration/table-ritual.test.tsx` and `tests/integration/icebreaker-presentation.test.tsx` to verify mixed face-up + face-down `"Pesca Tutte"`, shared `<5`-card link completion, and Presentation Mode hiding
- [X] T012 [P] [US3] Update `tests/integration/locale-and-copy.test.tsx`, `tests/integration/accessibility.test.tsx`, `tests/integration/card-artwork-zoom.test.tsx`, `tests/integration/motion-and-customization.test.tsx`, and `tests/integration/modes-album-settings.test.tsx` to migrate setup draws to deck/`draw-all` and assert localized `"Pesca Tutte"` / `"Draw All"`, dynamic `aria-label`, live announcement, and 0 `axe-core` violations
- [X] T013 [US3] Update `tests/e2e/bookclub-tarot.spec.ts` to assert zero quick-deal presets, single `"Pesca Tutte"` / `"Draw All"` filling remaining slots from empty and partial spreads without remounting existing cards, disabled state at 5/5, `>=44×44px` mobile touch target, zero overflow across `1440×900`, `768×1024`, `390×844`, and `320×667`, and 0 `@axe-core/playwright` violations

---

## Phase 5: Polish & Full Verification Gate

- [X] T014 Format all modified files via Prettier (`npm run format`) and verify zero leftover `quick-deal` / `dealQuickSpread` dead code across `src/`
- [X] T015 Run full automated verification suite (`npm run verify`) and multi-viewport Playwright E2E suite (`npm run test:e2e`) with zero warnings or failures
