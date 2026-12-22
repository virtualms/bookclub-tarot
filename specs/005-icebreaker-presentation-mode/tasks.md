---

description: "Actionable, dependency-ordered task list for Icebreaker Prompt Picker & Presentation Mode"
---

# Tasks: Icebreaker Prompt Picker & Presentation Mode

**Input**: Design documents from `/specs/005-icebreaker-presentation-mode/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/icebreaker-presentation-contract.md`, `quickstart.md`

**Tests**: Required by the Bookclub Tarot Constitution (Principle II: Comprehensive Testing Discipline — NON-NEGOTIABLE). Deterministic unit tests, React Testing Library integration & accessibility tests, and Playwright multi-viewport E2E tests are included across the stories and polish phase.

**Organization**: Tasks are grouped by user story (`US1`–`US4`) so each increment is independently testable and verifiable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps to user stories in `spec.md` (`US1`, `US2`, `US3`, `US4`)
- Exact repository-relative file paths are included in every task description.

---

## Phase 1: Setup (Shared Bilingual Copy & Motion Primitives)

**Purpose**: Prepare centralized bilingual copy and GPU-composited motion presets shared across all stories.

- [X] T001 [P] Add Italian and English UI strings, ARIA labels, and live-region announcement formatters for table icebreaker, card icebreaker, spotlight actions, and Presentation Mode in `src/data/i18n.ts`
- [X] T002 [P] Add GPU-composited `ICEBREAKER_SPOTLIGHT_VARIANTS` and `PRESENTATION_BAR_VARIANTS` motion presets in `src/motion/presets.ts`

---

## Phase 2: Foundational (Pure Domain Picker & Transient Session State)

**Purpose**: Core framework-free icebreaker picker domain module and transient session reducer actions that all user stories depend on.

**⚠️ CRITICAL**: No user story UI work can begin until this phase is complete.

- [X] T003 [P] Write deterministic unit tests covering revealed-only filtering, non-repeating cycle exhaustion, immediate-repeat prevention on cycle reset, single-prompt boundary, and invalid/empty pools in `tests/unit/icebreaker.test.ts`
- [X] T004 Implement pure icebreaker domain module exporting `IcebreakerPromptRef`, `IcebreakerKey`, `IcebreakerPickResult`, `getIcebreakerKey`, `getRevealedSpreadPrompts`, `getCardPrompts`, and `pickRandomIcebreaker` enforcing `data-model.md` constraints for `IcebreakerPromptRef.cardId`, `IcebreakerPromptRef.promptIndex`, `IcebreakerPickResult.selection`, and `IcebreakerPickResult.nextHistory` in `src/domain/icebreaker.ts`
- [X] T005 Extend transient `SessionReducerState` and reducer transitions (`PICK_TABLE_ICEBREAKER`, `DISMISS_TABLE_ICEBREAKER`, `OPEN_ICEBREAKER_CARD`, `PICK_CARD_ICEBREAKER`, `TOGGLE_PRESENTATION_MODE`, `EXIT_PRESENTATION_MODE`, plus mutation cleanup on `REDRAW_CARD`, `REORDER_CARD`, `OPEN_CARD`, `STEP_DETAIL`, `CLOSE_DETAIL`, `RESET`, `HYDRATE_FROM_SHARE`, and locale preservation on `SET_LOCALE`) enforcing `data-model.md` constraints for `SessionReducerState.tableIcebreaker`, `SessionReducerState.tableIcebreakerHistory`, `SessionReducerState.cardIcebreaker`, `SessionReducerState.cardIcebreakerHistory`, and `SessionReducerState.isPresentationMode` without modifying persisted storage or share URL payloads in `src/hooks/useReadingSession.ts`

**Checkpoint**: Foundation ready — `tests/unit/icebreaker.test.ts` passes and all transient session state invariants are enforced.

---

## Phase 3: User Story 1 - Table-Wide Random Icebreaker Prompt (Priority: P1) 🎯 MVP

**Goal**: Allow participants to draw and spotlight a single non-repeating discussion prompt from across all currently revealed cards on the table, with source-card attribution, card highlight, "Pick another", "Open card", and "Dismiss".

**Independent Test**: Deal revealed cards, trigger `[data-action="pick-table-icebreaker"]`, verify `[data-testid="icebreaker-spotlight"]` and `[data-icebreaker-source="true"]`, cycle through all prompts without repeats, open the source card with highlight continuity, dismiss cleanly, and verify disabled state on empty or all-face-down spreads.

### Implementation for User Story 1

- [X] T006 [P] [US1] Create `IcebreakerSpotlight` component displaying source slot number, numeral, localized title, optional active narrative lens badge, highlighted question text, and `icebreaker-another` / `icebreaker-open-card` / `icebreaker-dismiss` actions in `src/components/IcebreakerSpotlight.tsx`
- [X] T007 [P] [US1] Add table-level `[data-action="pick-table-icebreaker"]` button (disabled when `revealedCount === 0`, ref-wired for focus restoration) in `src/components/DeckAltar.tsx`
- [X] T008 [US1] Add `highlightedCardId` prop and `.spread-slot--icebreaker` / `data-icebreaker-source="true"` source-card halo wiring in `src/components/SpreadGrid.tsx` and `src/components/SpreadSlot.tsx`
- [X] T009 [US1] Style `.icebreaker-spotlight`, its attribution header, quote block, touch-friendly (`>=44×44px`) action buttons, and `.spread-slot--icebreaker` golden halo using Midnight Celestial tokens in `src/styles/layout.css`
- [X] T010 [US1] Wire `tableIcebreaker`, `pickTableIcebreaker`, `openIcebreakerCard`, `dismissTableIcebreaker` (with focus restoration to the active icebreaker trigger), and `<IcebreakerSpotlight>` rendering in `src/App.tsx`

**Checkpoint**: User Story 1 (MVP) is independently functional on the reading table.

---

## Phase 4: User Story 2 - Presentation / Clean Table Mode (Priority: P2)

**Goal**: Provide a Presentation Mode toggle that hides page chrome, empty slots, and card editing controls to maximize drawn cards (1–5) for screen sharing and tablet tabletop sessions while preserving card reveal/detail interactions, read-only active lens badges, discreet Exit bar, and Escape dismissal.

**Independent Test**: Deal 1–5 cards (including a card with an assigned lens and a face-down card), toggle `[data-action="toggle-presentation"]`, verify chrome/empty slots/editing controls are hidden while cards maximize with zero horizontal overflow, verify face-down reveal and detail inspection still work, and verify both Exit button and `Escape` exit Presentation Mode and restore focus to `[data-action="toggle-presentation"]`.

### Implementation for User Story 2

- [X] T011 [P] [US2] Create discreet floating `PresentationBar` toolbar component with `[data-action="presentation-icebreaker"]` (disabled when `revealedCount === 0`) and `[data-action="exit-presentation"]` in `src/components/PresentationBar.tsx`
- [X] T012 [P] [US2] Add `[data-action="toggle-presentation"]` button (`aria-pressed`, disabled when `drawnCount === 0`, ref-wired for focus return) in `src/components/DeckAltar.tsx`
- [X] T013 [US2] Support `presentationMode` in `src/components/SpreadGrid.tsx` (render only drawn slots with `.spread-grid--presentation` and `data-card-count`) and `src/components/SpreadSlot.tsx` (hide `.slot-actions-bar` and `CardModifierBar`, disable drag, display read-only `[data-testid="presentation-lens-badge"]` when revealed card has a modifier)
- [X] T014 [US2] Style `.tarot-shell--presentation`, `.presentation-bar`, `.spread-grid--presentation[data-card-count="1..5"]`, and `.presentation-lens-badge` across desktop, tablet (iPad portrait/landscape), and mobile viewports with zero horizontal overflow, preserved `5 / 8` card aspect ratio, and `>=44×44px` touch targets in `src/styles/layout.css`
- [X] T015 [US2] Wire `isPresentationMode`, `togglePresentationMode`, `exitPresentationMode`, conditional hiding of `<TarotHeader>` / `<DeckAltar>` / `<footer>`, `<PresentationBar>` rendering, layered `Escape` key handler (only when no modal/lightbox is open), and focus return to `presentationButtonRef` on exit in `src/App.tsx`

**Checkpoint**: User Stories 1 and 2 both work cleanly and independently.

---

## Phase 5: User Story 3 - Card-Level Random Icebreaker Inside Card Details (Priority: P3)

**Goal**: Provide a quick in-card "Random Icebreaker" button inside `CardDetailDialog` next to the discussion prompts heading that highlights one non-repeating prompt for that card and clears cleanly on card navigation or redraw.

**Independent Test**: Open any revealed card's detail dialog, click `[data-action="pick-card-icebreaker"]` repeatedly to verify all prompts on that card highlight distinctly with `[data-icebreaker-highlighted="true"]`, then step to another card or redraw to confirm the highlight clears.

### Implementation for User Story 3

- [X] T016 [US3] Add `highlightedPromptIndex` and `onPickCardIcebreaker` props to `CardDetailDialog`, render `.dialog-hints-head` with `[data-action="pick-card-icebreaker"]`, highlight the selected prompt item with `.hint-item--highlighted` / `data-icebreaker-highlighted="true"` / badge, and smoothly scroll it into view respecting `prefers-reduced-motion` in `src/components/CardDetailDialog.tsx`
- [X] T017 [P] [US3] Style `.dialog-hints-head`, `.hint-item--highlighted`, and `.hint-highlight-badge` with WCAG AA contrast and `>=44×44px` mobile touch target sizing in `src/styles/dialog.css`
- [X] T018 [US3] Pass `highlightedPromptIndex` (from `cardIcebreaker` when matching the active card) and `pickCardIcebreaker` from `useReadingSession` into `<CardDetailDialog>` in `src/App.tsx`

**Checkpoint**: User Story 3 works both standalone inside Card Detail and via deep-link continuity from the Table Icebreaker Spotlight.

---

## Phase 6: User Story 4 - Seamless Combined Mode, Bilingual Live Updates & Automated Tests (Priority: P4)

**Goal**: Verify combined Presentation Mode + Icebreaker workflows, strict 3-layer `Escape` handling (`lightbox -> detail -> presentation`), bilingual IT ↔ EN live updates preserving prompt selection, accessibility (`axe-core`), and multi-viewport E2E behavior.

**Independent Test**: Run integration, accessibility, and multi-viewport Playwright E2E suites covering every acceptance scenario and edge case across US1–US4.

### Tests for User Stories 1–4

- [X] T019 [P] [US4] Create comprehensive React Testing Library integration tests covering US1–US4 (empty/face-down guardrails, non-repeating table & card icebreaker cycles, open-card highlight continuity, redraw/reorder/reset/share-hydration invariants, Presentation Mode chrome hiding & read-only lens badge, 3-level Escape layering, focus restoration, live bilingual IT/EN updates, and transience across remount/share URL) in `tests/integration/icebreaker-presentation.test.tsx`
- [X] T020 [P] [US4] Extend `tests/integration/accessibility.test.tsx` with `vitest-axe` zero-violation audits for active `IcebreakerSpotlight`, highlighted prompt inside `CardDetailDialog`, and active `Presentation Mode` (with floating `PresentationBar` and spotlight)
- [X] T021 [US4] Extend multi-viewport Playwright E2E suite in `tests/e2e/bookclub-tarot.spec.ts` covering table & card icebreakers, Presentation Mode layout (hidden chrome, enlarged card stage, zero horizontal overflow, `>=44×44px` mobile/tablet touch targets), 3-layer Escape dismissal, bilingual switch, and `@axe-core/playwright` WCAG AA audit

---

## Phase 7: Polish & Full Verification Gate

**Purpose**: Ensure zero warnings, clean visual polish, and passing automated verification across the entire repository.

- [X] T022 Run `npm run verify && npm run test:e2e` and fix any formatting, ESLint, Stylelint, TypeScript, Vitest, build, or Playwright E2E issues until every check passes with zero warnings
- [X] T023 Verify `quickstart.md` scenarios against the final build and confirm no transient icebreaker or presentation state leaks into `localStorage` or `#r=` shareable URLs

---

## Phase 8: Convergence

- [X] T024 Add regression tests covering `RESET` clearing icebreaker spotlight/history, `hashchange` incoming invalid share link clearing spotlight and exiting Presentation Mode, clicking `[data-action="exit-presentation"]` restoring focus to `[data-action="toggle-presentation"]` in `tests/integration/icebreaker-presentation.test.tsx`, and asserting `>=44px` mobile touch target height for `[data-action="pick-card-icebreaker"]` in `tests/e2e/bookclub-tarot.spec.ts` per FR-008 / Spec §Edge Cases / FR-015 / Constitution II (partial)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Independent (`T001`, `T002` parallelizable).
- **Phase 2 (Foundational)**: `T003` and `T004` depend on existing deck types; `T005` depends on `T001` and `T004`. **Blocks Phases 3–6**.
- **Phase 3 (US1 — Table Icebreaker)**: Depends on Phase 2 (`T006`, `T007` parallel; then `T008`, `T009`, `T010`).
- **Phase 4 (US2 — Presentation Mode)**: Depends on Phase 2 (`T011`, `T012` parallel; then `T013`, `T014`, `T015`). Can overlap with US1 on non-shared files.
- **Phase 5 (US3 — In-Card Icebreaker)**: Depends on Phase 2 (`T016`, `T017` parallel; then `T018`).
- **Phase 6 (US4 — Combined Verification & Tests)**: Depends on Phases 3, 4, and 5 (`T019`, `T020` parallel; then `T021`).
- **Phase 7 (Polish & Full Verification Gate)**: Depends on Phase 6 (`T022`, `T023`).

### Parallel Opportunities

- `T001` (`src/data/i18n.ts`) + `T002` (`src/motion/presets.ts`) + `T003` (`tests/unit/icebreaker.test.ts`) + `T004` (`src/domain/icebreaker.ts`) can run in parallel.
- `T006` (`src/components/IcebreakerSpotlight.tsx`) + `T011` (`src/components/PresentationBar.tsx`) + `T017` (`src/styles/dialog.css`) can run in parallel.
- `T019` (`tests/integration/icebreaker-presentation.test.tsx`) + `T020` (`tests/integration/accessibility.test.tsx`) can run in parallel.

### Implementation Strategy

1. **MVP First**: Complete Phases 1–3 to deliver Table-Wide Random Icebreaker (`US1`).
2. **Incremental Additions**: Deliver Presentation / Clean Table Mode (`US2`), then In-Card Icebreaker (`US3`), then Combined Verification & Multi-Viewport E2E (`US4`).
3. **Final Gate**: Run `npm run verify && npm run test:e2e` with zero warnings and zero failures.
