---

description: "Actionable, dependency-ordered task list for Bookclub Tarot Discussion App (GitHub Pages)"
---

# Tasks: Bookclub Tarot Discussion App

**Input**: Design documents from `/specs/001-bookclub-tarot-draw/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui-state-contract.md`, `quickstart.md`

**Tests**: Required by project constitution (Principle II: Comprehensive Testing Discipline — unit, DOM integration, accessibility, and desktop/mobile E2E tests).

**Organization**: Tasks are grouped by user story (`US1`–`US4`) so each story is independently implementable and testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`, `[US4]`) — used only in user story phases
- Exact repository-relative file paths are included in every task

## Path Conventions

- Single static web project rooted at repository root (`index.html`, `public/`, `src/`, `tests/`, `.github/workflows/`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Vite + TypeScript + static quality tooling and GitHub Pages deployment pipeline.

- [X] T001 Initialize project tooling and static GitHub Pages shell in `package.json`, `tsconfig.json`, `vite.config.ts` (`base: './'`), `vitest.config.ts`, `playwright.config.ts`, `index.html`, `public/.nojekyll`, and `public/favicon.svg`
- [X] T002 [P] Configure zero-warning formatting and linting (`eslint.config.js`, `.stylelintrc.json`, `.prettierrc`) and wire the single-command `verify` script in `package.json`
- [X] T003 [P] Create GitHub Actions CI verification and GitHub Pages deployment workflow in `.github/workflows/deploy.yml`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Pure domain types, shuffle engine, bilingual dataset (22 Major Arcana + 5 spread lenses + IT/EN UI copy), 23 bespoke Gemini-generated Art Nouveau WebP illustrations, and Midnight Celestial & Art Nouveau design tokens.

**⚠️ CRITICAL**: Complete all foundational tasks before starting User Story phases.

- [X] T004 Define pure domain types (`Locale`, `LocalizedCopy`, `CardId`, `CardArtworkTheme`, `TarotCard`, `SpreadPosition`, `DrawnSlot`, `ReadingState`, `PersistedReadingV1`) in `src/domain/types.ts` encoding all canonical field constraints from `specs/001-bookclub-tarot-draw/data-model.md` (`LocalizedCopy.it`, `LocalizedCopy.en`, `TarotCard.id`, `TarotCard.arcanaNumber`, `TarotCard.numeral`, `TarotCard.imagePath`, `TarotCard.accentTheme`, `TarotCard.title`, `TarotCard.visualDescription`, `TarotCard.keywords`, `TarotCard.literaryDescription`, `TarotCard.discussionHints`, `SpreadPosition.position`, `SpreadPosition.label`, `SpreadPosition.cue`, `DrawnSlot.position`, `DrawnSlot.cardId`, `ReadingState.locale`, `ReadingState.drawn`, `ReadingState.remainingPool`, `ReadingState.activeCardIndex`, `ReadingState.copyStatus`, `PersistedReadingV1.version`, `PersistedReadingV1.locale`, `PersistedReadingV1.drawnCardIds`)
- [X] T005 [P] Implement unbiased Fisher-Yates shuffle with injectable RNG (`crypto.getRandomValues` default with `Math.random` fallback) in `src/domain/shuffle.ts`
- [X] T006 [P] Define the 5 localized book-club spread position lenses (`SpreadPosition.position`, `SpreadPosition.label`, `SpreadPosition.cue` per `specs/001-bookclub-tarot-draw/data-model.md`) in `src/data/positions.ts`
- [X] T007 [P] Create complete Italian (default) and English UI translation dictionary (`LocalizedCopy.it`, `LocalizedCopy.en` per `specs/001-bookclub-tarot-draw/data-model.md`) in `src/data/i18n.ts`
- [X] T008 [P] Author the curated 22 Major Arcana deck (`00-fool` through `21-world`) with full Italian and English titles, accessible visual descriptions, 3–4 keywords, literary interpretations covering uplifting and tension/shadow angles, and 3–5 tailored book discussion hints per card (`TarotCard.id`, `TarotCard.arcanaNumber`, `TarotCard.numeral`, `TarotCard.imagePath`, `TarotCard.accentTheme`, `TarotCard.title`, `TarotCard.visualDescription`, `TarotCard.keywords`, `TarotCard.literaryDescription`, `TarotCard.discussionHints` per `specs/001-bookclub-tarot-draw/data-model.md`) in `src/data/deck.ts`
- [X] T009 [P] Generate and optimize (`600×960` WebP, Midnight Celestial & Art Nouveau style, zero embedded text per `specs/001-bookclub-tarot-draw/research.md`) the ornate card back and Major Arcana 0–VII illustrations in `public/cards/card-back.webp` and `public/cards/00-fool.webp` through `public/cards/07-chariot.webp`
- [X] T010 [P] Generate and optimize (`600×960` WebP, Midnight Celestial & Art Nouveau style, zero embedded text per `specs/001-bookclub-tarot-draw/research.md`) Major Arcana VIII–XIV illustrations in `public/cards/08-strength.webp` through `public/cards/14-temperance.webp`
- [X] T011 [P] Generate and optimize (`600×960` WebP, Midnight Celestial & Art Nouveau style, zero embedded text per `specs/001-bookclub-tarot-draw/research.md`) Major Arcana XV–XXI illustrations in `public/cards/15-devil.webp` through `public/cards/21-world.webp`
- [X] T012 [P] Create centralized Midnight Celestial & Art Nouveau WCAG AA design tokens, velvet celestial backdrop, typography, and base styles in `src/styles/tokens.css` and `src/styles/base.css`
- [X] T013 [P] Create shared Art Nouveau burnished-gold filigree SVG border and celestial corner ornament helpers in `src/artwork/frame.ts`

**Checkpoint**: Foundation complete — all 23 optimized WebP illustrations, 22 bilingual cards, pure types, and design tokens are ready for user story implementation.

---

## Phase 3: User Story 1 - Draw Up to 5 Tarot Cards for a Reading (Priority: P1) 🎯 MVP

**Goal**: Book club members open the atmospheric reading table and draw 1 to 5 unique Major Arcana cards incrementally with smooth automatic face-up 3D flip reveal and strict 5-card maximum enforcement.

**Independent Test**: Open the app, draw cards one by one from 0 to 5, verify all 5 cards are unique with crisp Art Nouveau WebP artwork, numerals, titles, and slot lenses, and confirm drawing a 6th card is prevented with clear status feedback.

### Tests for User Story 1

> **NOTE**: Write these tests FIRST and verify they fail before implementing US1 modules.

- [X] T014 [P] [US1] Write unit tests validating 22-card deck completeness, contiguous numerals `0`–`XXI`, unique IDs, complete IT/EN copy with `>=3` discussion hints per language, and on-disk existence + WebP signature of all 23 assets in `public/cards/` in `tests/unit/deck.test.ts`
- [X] T015 [P] [US1] Write unit tests validating Fisher-Yates shuffle fairness and 1,000 simulated 5-card readings (`0` duplicates, `0` spreads exceeding 5 cards, all 22 cards represented) in `tests/unit/shuffle.test.ts`
- [X] T016 [P] [US1] Write unit tests for `createInitialReadingState` and `drawNextCard` (0-to-5 incremental draw, strict 5-card cap no-op, disjoint `remainingPool`) in `tests/unit/reading.test.ts`

### Implementation for User Story 1

- [X] T017 [US1] Implement `MAX_SPREAD_CARDS`, `createInitialReadingState`, and `drawNextCard` enforcing `ReadingState.drawn`, `ReadingState.remainingPool`, `DrawnSlot.position`, and `DrawnSlot.cardId` invariants per `specs/001-bookclub-tarot-draw/data-model.md` in `src/domain/reading.ts`
- [X] T018 [P] [US1] Implement 3D flip tarot card face/back button markup (using `card-back.webp`, card `imagePath` with explicit `600×960` dimensions, Art Nouveau gold filigree frame, numeral, title, and click affordance) in `src/ui/render-card.ts` and `src/styles/card.css`
- [X] T019 [P] [US1] Implement reading table layout renderer (header, deck stack draw control, `aria-live` drawn counter `0..5`, 5-slot spread grid with position lenses, max-5 limit feedback) in `src/ui/render-table.ts` and `src/styles/layout.css`
- [X] T020 [US1] Wire incremental 0-to-5 draw orchestration, rapid-click safety, and DOM mounting in `src/ui/app-controller.ts` and `src/main.ts`

**Checkpoint**: User Story 1 works independently as a deployable MVP — users can draw up to 5 unique, richly illustrated tarot cards with automatic face-up flip reveal.

---

## Phase 4: User Story 2 - Inspect Card Description & Book Discussion Hints (Priority: P1)

**Goal**: Clicking or keyboard-activating any revealed card opens a dedicated native `<dialog>` displaying enlarged artwork, numeral, title, thematic keywords, literary interpretation, and 3–5 tailored book club discussion hints, with Prev/Next navigation across drawn cards and clean focus-restoring dismissal.

**Independent Test**: Draw at least 2 cards, click each card to verify its unique literary description and `>=3` book discussion hints appear in the detail dialog, step between drawn cards with Prev/Next and arrow keys, and dismiss via close button, backdrop click, or Escape with focus restored to the triggering card.

### Tests for User Story 2

- [X] T021 [P] [US2] Add unit tests for `openCardDetail`, `stepCardDetail` (circular Prev/Next wrap), and `closeCardDetail` (`ReadingState.activeCardIndex`) in `tests/unit/reading.test.ts`
- [X] T022 [P] [US2] Write DOM integration tests for drawing cards, inspecting card descriptions and `>=3` hints mid-reading and at 5 cards, stepping Prev/Next, and closing via Escape/backdrop/button with focus restoration in `tests/integration/reading-flow.test.ts`

### Implementation for User Story 2

- [X] T023 [US2] Implement `openCardDetail`, `stepCardDetail`, and `closeCardDetail` enforcing `ReadingState.activeCardIndex` constraints per `specs/001-bookclub-tarot-draw/data-model.md` in `src/domain/reading.ts`
- [X] T024 [P] [US2] Implement native `<dialog>` card detail renderer (enlarged WebP card art framed in Art Nouveau filigree, position lens, numeral, title, keywords, literary description, numbered book discussion hints, Prev/Next & close controls) in `src/ui/render-detail-dialog.ts` and `src/styles/dialog.css`
- [X] T025 [US2] Integrate card activation (including mid-reveal clicks), keyboard `ArrowLeft`/`ArrowRight`/`Escape`, backdrop dismissal, and focus restoration to the triggering card button in `src/ui/app-controller.ts`

**Checkpoint**: User Stories 1 and 2 together deliver the complete core book-club tarot experience (draw 1–5 unique cards and inspect tailored literary discussion hints).

---

## Phase 5: User Story 3 - Start a New Reading, Choose Spread Size, Reload Persistence & Copy Guide (Priority: P2)

**Goal**: Book club hosts can deal a quick 1–5 card spread from an empty table, reset/reshuffle at any time, rely on reload-safe local persistence, and copy a cleanly formatted Discussion Guide (with an accessible fallback if clipboard access is blocked).

**Independent Test**: Deal a 3-card quick spread from an empty table, draw 1 more card, reload the page to confirm the 4 cards persist in order, click Copy Discussion Guide to verify formatted text output (and fallback dialog when clipboard is rejected), then click New Reading to confirm the table clears to 0/5 and reshuffles all 22 cards.

### Tests for User Story 3

- [X] T026 [P] [US3] Add unit tests for `dealQuickSpread` (`1..5` on empty table, no-op when cards already drawn) and `resetReading` (clears spread, closes dialog, preserves locale, reshuffles all 22 cards) in `tests/unit/reading.test.ts`
- [X] T027 [P] [US3] Write unit tests for defensive persistence (`loadReadingSession`, `saveReadingSession` — valid restore, corrupted JSON, invalid version, duplicate/unknown card IDs, disabled storage recovery) in `tests/unit/session-storage.test.ts`
- [X] T028 [P] [US3] Write unit tests for `formatDiscussionGuide` validating Italian and English formatted export templates per `specs/001-bookclub-tarot-draw/contracts/ui-state-contract.md` in `tests/unit/discussion-guide.test.ts`

### Implementation for User Story 3

- [X] T029 [US3] Implement `dealQuickSpread` and `resetReading` enforcing `ReadingState.drawn`, `ReadingState.remainingPool`, `ReadingState.activeCardIndex`, and `ReadingState.copyStatus` per `specs/001-bookclub-tarot-draw/data-model.md` in `src/domain/reading.ts`
- [X] T030 [P] [US3] Implement defensive `loadReadingSession` and `saveReadingSession` validating `PersistedReadingV1.version`, `PersistedReadingV1.locale`, and `PersistedReadingV1.drawnCardIds` per `specs/001-bookclub-tarot-draw/data-model.md` in `src/storage/session-storage.ts`
- [X] T031 [P] [US3] Implement bilingual `formatDiscussionGuide` matching the Italian and English export templates in `src/domain/discussion-guide.ts`
- [X] T032 [P] [US3] Implement clipboard copy helper with accessible selectable-text `<dialog>` fallback when clipboard permission is unavailable in `src/ui/clipboard.ts`
- [X] T033 [US3] Integrate quick-deal spread presets (`1`–`5` visible/enabled only on empty table), New Reading/Reshuffle button, automatic `localStorage` hydration/saving, and Copy Discussion Guide button with polite live-region confirmation in `src/ui/render-table.ts`, `src/ui/app-controller.ts`, and `src/main.ts`

**Checkpoint**: User Stories 1, 2, and 3 work independently and cohesively with reload safety and shareable discussion guides.

---

## Phase 6: User Story 4 - Wonderful Visual Craft, Bilingual IT/EN Switch, Responsive Layout & Accessibility (Priority: P2)

**Goal**: Deliver Italian-default bilingual switching (`IT ↔ EN`) without losing the active reading, polished responsive layouts across mobile/tablet/desktop viewports, graceful image-load resilience, `prefers-reduced-motion` support, and verified WCAG AA accessibility.

**Independent Test**: Load the app in default Italian, switch to English and back while cards are drawn and while a card detail dialog is open, reload to verify language persistence, inspect desktop (`1440×900`) and mobile (`390×844`) viewports for zero overflow and loaded WebP artwork (`naturalWidth > 0`), and pass `axe-core` WCAG AA + keyboard-only + reduced-motion E2E checks.

### Tests for User Story 4

- [X] T034 [P] [US4] Write DOM integration tests for Italian-default launch, live `IT ↔ EN` toggle (preserving spread and open detail dialog, updating `<html lang>` and copied guide language), reload language persistence, and clipboard-denied fallback dialog in `tests/integration/locale-and-copy.test.ts`
- [X] T035 [P] [US4] Write automated `axe-core` WCAG AA accessibility integration tests covering empty table, 5-card spread, open card detail dialog, and copy fallback dialog in `tests/integration/accessibility.test.ts`

### Implementation for User Story 4

- [X] T036 [US4] Implement `setLocale` enforcing `ReadingState.locale` per `specs/001-bookclub-tarot-draw/data-model.md` in `src/domain/reading.ts` and wire the segmented `IT`/`EN` switcher (`aria-pressed`, `<html lang>`, local persistence) in `src/ui/render-table.ts` and `src/ui/app-controller.ts`
- [X] T037 [P] [US4] Polish responsive breakpoints (mobile `390px`, tablet `768px`, desktop `1440px`), scrollable mobile card detail overlay, ornate broken-image fallback styling, visible gold focus indicators, and `@media (prefers-reduced-motion: reduce)` transitions in `src/styles/base.css`, `src/styles/layout.css`, `src/styles/card.css`, and `src/styles/dialog.css`
- [X] T038 [US4] Write Playwright E2E tests covering desktop (`1440×900`) and mobile (`390×844`) layouts, zero horizontal overflow, loaded WebP images (`naturalWidth > 0`), keyboard-only navigation, reduced motion, reload persistence, IT/EN switching, and `@axe-core/playwright` WCAG AA audit in `tests/e2e/bookclub-tarot.spec.ts`

**Checkpoint**: All 4 user stories are complete, bilingual (Italian default + English), responsive, accessible, and visually verified.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, final quality gate execution, and GitHub Pages artifact validation.

- [X] T039 [P] Write concise project documentation covering features, local commands, and GitHub Pages deployment setup in `README.md`
- [X] T040 Run full verification suite (`npm run verify` and `npm run test:e2e`), validate static `dist/` relative paths (`./assets/`, `./cards/`) and `.nojekyll` per `specs/001-bookclub-tarot-draw/quickstart.md`, and resolve any remaining warnings or regressions

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — starts immediately.
- **Phase 2 (Foundational)**: Depends on Phase 1 completion — **BLOCKS** all user stories (`US1`–`US4`).
- **Phase 3 (`US1`, P1 — MVP)**: Depends on Phase 2.
- **Phase 4 (`US2`, P1)**: Depends on Phase 2 and integrates with US1's card buttons (`src/ui/app-controller.ts`).
- **Phase 5 (`US3`, P2)**: Depends on Phase 2 and integrates with US1's table/controller (`src/domain/reading.ts`, `src/ui/render-table.ts`, `src/ui/app-controller.ts`).
- **Phase 6 (`US4`, P2)**: Depends on US1–US3 so bilingual switching, responsive polish, and E2E accessibility checks validate the entire interactive surface.
- **Phase 7 (Polish)**: Depends on Phases 3–6 completion.

### Within Each User Story

1. Write unit/integration tests FIRST and verify they fail.
2. Implement pure domain/storage functions (`src/domain/`, `src/storage/`).
3. Implement UI renderers & CSS (`src/ui/`, `src/styles/`).
4. Wire controller orchestration (`src/ui/app-controller.ts`, `src/main.ts`) and verify tests pass.

### Parallel Opportunities

- **Phase 1**: `T002` and `T003` run in parallel after `T001`.
- **Phase 2**: After `T004` (`src/domain/types.ts`), tasks `T005`–`T013` (shuffle, positions, i18n, 22-card deck copy, 3 parallel batches of Gemini WebP artwork generation, CSS tokens, SVG gold frame) can all run in parallel!
- **Phase 3 (`US1`)**: Tests `T014`, `T015`, `T016` run in parallel; UI renderers `T018` and `T019` run in parallel.
- **Phase 4 (`US2`)**: Tests `T021`, `T022` run in parallel; dialog renderer `T024` runs in parallel with `T023`.
- **Phase 5 (`US3`)**: Tests `T026`, `T027`, `T028` run in parallel; `T030`, `T031`, `T032` run in parallel with `T029`.
- **Phase 6 (`US4`)**: Tests `T034`, `T035` run in parallel; `T037` runs in parallel with `T036`.

---

## Parallel Example: Foundational Phase (Phase 2)

```bash
# After T004 (src/domain/types.ts), launch data, artwork, and style tasks together:
Task T005: "Implement Fisher-Yates shuffle in src/domain/shuffle.ts"
Task T006: "Define 5 localized spread lenses in src/data/positions.ts"
Task T007: "Create IT/EN UI dictionary in src/data/i18n.ts"
Task T008: "Author 22 Major Arcana IT/EN book club deck in src/data/deck.ts"
Task T009: "Generate & optimize card-back + Arcana 0-VII WebPs in public/cards/"
Task T010: "Generate & optimize Arcana VIII-XIV WebPs in public/cards/"
Task T011: "Generate & optimize Arcana XV-XXI WebPs in public/cards/"
Task T012: "Create Midnight Celestial & Art Nouveau tokens in src/styles/tokens.css & base.css"
Task T013: "Create shared Art Nouveau SVG gold frame in src/artwork/frame.ts"
```

---

## Parallel Example: User Story 3 (Phase 5)

```bash
# Write all US3 unit tests together first:
Task T026: "Add dealQuickSpread & resetReading tests in tests/unit/reading.test.ts"
Task T027: "Write localStorage recovery tests in tests/unit/session-storage.test.ts"
Task T028: "Write IT/EN discussion guide export tests in tests/unit/discussion-guide.test.ts"

# Implement independent modules in parallel:
Task T030: "Implement loadReadingSession/saveReadingSession in src/storage/session-storage.ts"
Task T031: "Implement formatDiscussionGuide in src/domain/discussion-guide.ts"
Task T032: "Implement clipboard copy + fallback dialog in src/ui/clipboard.ts"
```

---

## Implementation Strategy

### MVP First (Phase 1 + Phase 2 + User Story 1 + User Story 2)
1. Complete Setup (`T001`–`T003`) and Foundational (`T004`–`T013`, including all 23 Gemini WebP illustrations and 22 bilingual cards).
2. Complete `US1` (`T014`–`T020`) → playable 1–5 card draw table with 3D flip reveal.
3. Complete `US2` (`T021`–`T025`) → clickable cards revealing literary descriptions & book club discussion hints.
4. **Checkpoint**: Validate core book club workflow end-to-end.

### Full Release Incremental Delivery
5. Add `US3` (`T026`–`T033`) → quick-deal presets, New Reading/Reshuffle, reload safety, and Copy Discussion Guide.
6. Add `US4` (`T034`–`T038`) → live `IT ↔ EN` switcher, responsive polish, reduced motion, and Playwright desktop/mobile + WCAG AA verification.
7. Finish Polish (`T039`–`T040`) → documentation, `npm run verify`, `npm run test:e2e`, and GitHub Pages `dist/` check.

---

## Phase 8: Convergence

**Purpose**: Close mobile layout, visual polish, touch ergonomics, and narrow-viewport verification gaps identified during mobile convergence audit (`390×844` and `320×667`).

- [ ] T041 Compact the mobile card detail `<dialog>` header and keep Prev/Next footer navigation buttons side-by-side on a single row (`<=80px` footer height, smaller mobile card frame) in `src/styles/dialog.css` and `src/styles/layout.css` so discussion hints remain comfortably visible on mobile screens per FR-011 (partial)
- [ ] T042 Fix mobile card spread balance and truncated per-card modifier controls in `src/styles/layout.css` and `src/ui/render-table.ts` (cleanly center the odd 5th card in 2-column mobile layout, switch to single-column layout at `<=360px`, and prevent cramped unreadable modifier labels) per FR-008, FR-011 (partial)
- [ ] T043 Enforce accessible `>=44px` minimum touch target heights across mobile interactive controls (`.modifier-select`, `.modifier-random-btn`, `.quick-deal-btn`, `.lang-switch__btn`, `.dialog-close-btn`, `.modifier-chip`) in `src/styles/layout.css` and `src/styles/dialog.css` per FR-012, Constitution IV (partial)
- [ ] T044 Optimize mobile above-the-fold layout for header and `.deck-altar` in `src/styles/layout.css` (compact horizontal mini-deck + side-by-side secondary buttons on mobile) so drawn tarot cards appear immediately without excessive scrolling per SC-001, FR-011 (partial)
- [ ] T045 Ensure drawn tarot card WebP images render immediately without blank decode flashes on mobile (`decoding="sync"` / eager rendering for the 1–5 active cards) in `src/ui/render-card.ts` per SC-004, Constitution V (partial)
- [ ] T046 Add narrow-mobile (`320×667`) and mobile layout assertions (single-row dialog footer height, `>=44px` touch targets, zero horizontal overflow, visible card dimensions) in `playwright.config.ts` and `tests/e2e/bookclub-tarot.spec.ts` per FR-011, Constitution II (partial)
