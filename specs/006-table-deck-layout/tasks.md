---

description: "Actionable, dependency-ordered task list for Tabletop Left-Side Deck & Streamlined Quick Commands"
---

# Tasks: Tabletop Left-Side Deck & Streamlined Quick Commands

**Input**: Design documents from `/specs/006-table-deck-layout/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/table-deck-layout-contract.md`, `quickstart.md`

**Tests**: Required by the Bookclub Tarot Constitution (Principle II: Comprehensive Testing Discipline — NON-NEGOTIABLE). Integration, accessibility, and multi-viewport Playwright E2E suites are updated and expanded to verify left-side placement, direct deck drawing, counter/CTA removal, Presentation Mode hiding, and WCAG AA compliance.

**Organization**: Tasks are grouped by user story (`US1`–`US3`) so each increment is independently testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Maps to user stories in `spec.md` (`US1`, `US2`, `US3`)
- Exact repository-relative file paths are included in every task description.

---

## Phase 1: Setup (Bilingual Copy Cleanup & Tabletop Deck Strings)

**Purpose**: Remove unused drawn-counter and single-draw CTA strings and add concise bilingual tabletop deck labels.

- [X] T001 Remove dead `drawnCounter`, `drawCardCta`, `emptyTableHint`, and `deckStackLabel` keys and add `deckHeading`, `deckDrawCue`, and `deckFullCue` (Italian & English) in `src/data/i18n.ts`

---

## Phase 2: User Story 1 - Natural Tabletop Deck Placed to the Left of the Spread (Priority: P1) 🎯 MVP

**Goal**: Move the interactive physical tarot deck stack out of the upper panel and place it directly to the left of slots `01`–`05` on the reading table so clicking the deck draws cards directly, with clear draw/full cues and shuffle animation on New Reading.

**Independent Test**: Render the reading table, verify `[data-testid="deck-station"]` sits beside `.spread-grid` outside `section.deck-altar`, click `.deck-stack-btn[data-action="draw-one"]` 5 times to fill all 5 slots, verify disabled/full cue at 5 cards, and confirm reset increments `data-shuffle-version` on the tabletop deck.

### Implementation for User Story 1

- [X] T002 [P] [US1] Create `DeckStack` component implementing `DeckStackProps` and enforcing `data-model.md` constraints for `DeckStackProps.locale`, `DeckStackProps.drawnCount`, and `DeckStackProps.shuffleVersion` (aligned `.slot-header`, `.deck-stack-btn[data-action="draw-one"]`, GPU shuffle layers respecting `useReducedMotion()`, disabled 5-card limit, and localized `[data-testid="deck-cue"]`) in `src/components/DeckStack.tsx`
- [X] T003 [US1] Wrap `<DeckStack>` (hidden in Presentation Mode) and `<SpreadGrid>` inside `<div className="reading-table">` right below `<IcebreakerSpotlight>` in `src/App.tsx`

---

## Phase 3: User Story 2 - Streamlined Quick-Commands Bar Without Drawn Counter or Redundant Draw Button (Priority: P2)

**Goal**: Streamline `DeckAltar` into a sleek upper quick-commands bar by removing the deck stack, the `"X di 5 carta/carte pescate"` / `"X of 5 card/cards drawn"` counter text, the hint paragraph, and the redundant `"Draw a Card"` button while retaining every quick command and status banner.

**Independent Test**: Render empty and populated spreads in IT and EN, confirm `[data-testid="drawn-counter"]` does not exist, `section.deck-altar` contains zero `[data-action="draw-one"]` buttons, and all quick commands (`quick-deal`, `toggle-face-down`, `reveal-all`, `pick-table-icebreaker`, `toggle-presentation`, `share-spread`, `copy-guide`, `reset-reading`, status banners) work cleanly.

### Implementation for User Story 2

- [X] T004 [US2] Streamline `DeckAltar` by removing `.deck-stack-btn`, `[data-testid="drawn-counter"]`, `.deck-hint-text`, `.btn--primary[data-action="draw-one"]`, and unused `shuffleVersion`/`onDrawOne` props while preserving all quick-deal presets, switches, action buttons, and status banners in `src/components/DeckAltar.tsx`
- [X] T005 [US2] Update `<DeckAltar>` prop wiring in `src/App.tsx` to match the streamlined quick-commands interface

---

## Phase 4: User Story 3 - Responsive Tabletop Alignment & Presentation Mode Compatibility (Priority: P3)

**Goal**: Style `.reading-table`, `.deck-station`, and the streamlined `.deck-altar` across desktop (`1440px`), tablet (`768px` side-by-side), mobile (`390px` compact tabletop strip above spread), compact mobile (`320px`), Presentation Mode, and `prefers-reduced-motion`, removing dead `.drawn-counter` styles with zero horizontal overflow and `>=44×44px` touch targets.

**Independent Test**: Verify desktop & tablet side-by-side left-of-spread geometry (`deckStation.right <= spreadGrid.left`), horizontal top alignment with slot `01`, compact mobile stacking with zero overflow and `>=44×44px` hit areas, and clean hiding of both `section.deck-altar` and `[data-testid="deck-station"]` in Presentation Mode.

### Implementation for User Story 3

- [X] T006 [US3] Update `src/styles/layout.css` to add `.reading-table` (side-by-side grid `> 760px`, single-column stack `<= 760px`, full-width `.reading-table--presentation`), `.deck-station` (desktop/tablet left column with golden divider and mobile compact strip), streamlined single-column `.deck-altar`, and remove dead `.drawn-counter` and `.deck-hint-text` rules

---

## Phase 5: Integration, Accessibility & Multi-Viewport E2E Tests

**Purpose**: Update existing test suites to draw directly via the tabletop deck, assert complete removal of drawn-counter and redundant draw button, verify left-side geometry and Presentation Mode hiding, and re-confirm WCAG AA accessibility.

- [X] T007 [P] Update reading flow, locale, motion, shareable URL, and table ritual integration tests to click `.deck-stack-btn[data-action="draw-one"]`, verify zero `[data-testid="drawn-counter"]` and zero `[data-action="draw-one"]` inside `section.deck-altar`, and confirm `[data-testid="deck-station"]` renders outside `section.deck-altar` and hides in Presentation Mode across `tests/integration/reading-flow.test.tsx`, `tests/integration/locale-and-copy.test.tsx`, `tests/integration/motion-and-customization.test.tsx`, `tests/integration/shareable-url.test.tsx`, `tests/integration/table-ritual.test.tsx`, and `tests/integration/icebreaker-presentation.test.tsx`
- [X] T008 Update multi-viewport Playwright E2E suite in `tests/e2e/bookclub-tarot.spec.ts` to draw directly via `.deck-stack-btn[data-action="draw-one"]`, verify left-of-spread deck placement & top alignment on desktop (`1440×900`) and tablet (`768×1024`), verify compact zero-overflow mobile layout with `>=44×44px` touch targets, verify zero `[data-testid="drawn-counter"]` and zero draw button inside `section.deck-altar`, verify `[data-testid="deck-station"]` hides in Presentation Mode and returns on exit, and pass `@axe-core/playwright` WCAG AA audits

---

## Phase 6: Polish & Full Verification Gate

**Purpose**: Ensure zero warnings, zero dead code, and 100% passing checks across the full repository.

- [X] T009 Run `npm run format && npm run verify && npm run test:e2e` and fix any formatting, ESLint, Stylelint, TypeScript, Vitest, Vite build, or Playwright E2E issues until every check passes cleanly

---

## Dependencies & Execution Order

- **Phase 1 (`T001`)**: Independent foundation for localized strings.
- **Phase 2 (`T002`, `T003`)**: Depends on `T001`.
- **Phase 3 (`T004`, `T005`)**: Depends on `T001` (`T004` parallel with `T002`; `T005` combines with `T003` in `src/App.tsx`).
- **Phase 4 (`T006`)**: Depends on `T002`–`T005` structure.
- **Phase 5 (`T007`, `T008`)**: Depends on Phases 1–4.
- **Phase 6 (`T009`)**: Depends on Phase 5.
