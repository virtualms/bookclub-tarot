---

description: "Actionable, dependency-ordered task list for Selectable 'Tutti' (All Decks) Option for Multi-Deck Draws"
---

# Tasks: Selectable "Tutti" (All Decks) Option for Multi-Deck Draws

**Input**: Design documents from `/specs/013-all-decks-draw/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/all-decks-draw-contract.md`, `quickstart.md`

**Tests**: Comprehensive unit, integration, and multi-viewport E2E + WCAG AA accessibility tests are included per Principle II of the Bookclub Tarot Constitution.

**Organization**: Tasks are grouped by user story (P1 → P2 → P3) so each increment can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`) — omitted in Setup, Foundational, and Polish phases
- Exact file paths are specified in every task

## Phase 1: Setup (Baseline Verification)

**Purpose**: Confirm the existing workspace builds and passes baseline verification before making changes.

- [X] T001 Run `npm run verify` to confirm clean baseline formatting, linting, CSS linting, typechecking, tests, and build in package.json

---

## Phase 2: Foundational (Blocking Type, i18n & Registry Primitives)

**Purpose**: Define the `ReadingDeckId` domain type, localized **"Tutti"** / **"All"** copy, and combined-pool registry helpers required by all user stories.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T002 Define `ALL_DECKS_ID`, `ReadingDeckId`, and widen `ReadingState.deckId`, `PersistedReadingV1.deckId`, and `AlbumDeckFilter` (per `data-model.md`: `ReadingDeckId`, `ReadingState.deckId`, `PersistedReadingV1.deckId`, `AlbumDeckFilter`) in src/domain/types.ts
- [X] T003 [P] Add localized `readingAllDecksOption` (`"Tutti"` / `"All"`) and `allDecksBackAlt` strings to `UiDictionary` and `UI_COPY` in src/data/i18n.ts
- [X] T004 Implement `DeckStackVisual` (per `data-model.md`: `DeckStackVisual.id`, `DeckStackVisual.cardBackImagePath`, `DeckStackVisual.deckBackAlt`), `isReadingDeckId`, `getReadingDeckCardIds`, `getReadingDeckCards`, `getReadingDeckDisplayName`, and `getReadingDeckStackVisual` in src/data/decks.ts and re-export them in src/data/deck.ts

**Checkpoint**: Foundational types, localized copy, and dynamic multi-deck registry helpers are ready — user story phases can now proceed.

---

## Phase 3: User Story 1 - Select "Tutti" / "All" in the Reading Deck Selector to Draw Across All Decks (Priority: P1) 🎯 MVP

**Goal**: Allow participants on the **Tarot Reading** page to select **"Tutti"** (IT) / **"All"** (EN) from the reading deck dropdown, reset to a freshly shuffled combined pool of all catalog decks, draw unique cards across all decks (single draw and Draw All), and redraw with cross-deck recycling.

**Independent Test**: Open the **Tarot Reading** page in IT and EN, confirm **Classico** / **Classic** is selected by default alongside **"Tutti"** / **"All"**, switch to **"Tutti"** / **"All"**, draw cards individually and via **Pesca Tutte** / **Draw All**, redraw repeatedly, verify mixed-deck spreads contain zero duplicates, confirm re-selecting **"Tutti"** is a no-op, and verify switching resets the table while preserving user preferences.

### Unit Tests for User Story 1

- [X] T005 [P] [US1] Add unit tests covering `isDeckId('all') === false`, `isReadingDeckId`, `getReadingDeckCardIds('all')`, `getReadingDeckCards('all')`, `getReadingDeckDisplayName('all', locale)`, and `getReadingDeckStackVisual('all')` in tests/unit/deck.test.ts
- [X] T006 [P] [US1] Add unit tests covering `createInitialReadingState`, `selectDeck('all')`, re-select `'all'` no-op, single/all draws from combined multi-deck pool without duplicates, redraw recycling across all decks, reset preserving `'all'`, and non-degradation when drawn cards happen to belong to one deck in tests/unit/reading.test.ts

### Implementation for User Story 1

- [X] T007 [US1] Update `RestoredReadingInput.deckId`, `createInitialReadingState`, `drawNextCard`, `resetReading`, `selectDeck`, and `redrawCard` to accept `ReadingDeckId` and source/recycle from `getReadingDeckCardIds` while preserving locale and dealing mode (per `data-model.md`: `ReadingState.deckId`, `ReadingState.locale`, `ReadingState.drawn`, `ReadingState.remainingPool`, `ReadingState.discardedPool`, `ReadingState.dealFaceDown`, `ReadingState.activeCardIndex`, `ReadingState.copyStatus`) in src/domain/reading.ts
- [X] T008 [US1] Update `SELECT_DECK` action, `selectDeck` callback, and deck-change announcement to support `ReadingDeckId` using `getReadingDeckDisplayName` in src/hooks/useReadingSession.ts
- [X] T009 [P] [US1] Add the localized **"Tutti"** / **"All"** `<option value="all">` to the Reading deck selector dropdown and update prop types to `ReadingDeckId` in src/components/DeckAltar.tsx
- [X] T010 [P] [US1] Update `DeckStackProps` to accept `DeckStackVisual` (per `data-model.md`: `DeckStackVisual.id`, `DeckStackVisual.cardBackImagePath`, `DeckStackVisual.deckBackAlt`) so `DeckStack` renders `data-deck-id="all"` with dedicated localized alt text and broken-image fallback in src/components/DeckStack.tsx
- [X] T011 [US1] Wire `ReadingDeckId` and `getReadingDeckStackVisual(state.deckId)` between `useReadingSession`, `DeckAltar`, and `DeckStack` in src/App.tsx

### Integration Tests for User Story 1

- [X] T012 [US1] Add integration tests verifying default Classic selection, selecting **"Tutti"** / **"All"**, drawing mixed-deck cards via deck stack and Draw All, redrawing across decks, re-selecting **"Tutti"** as a no-op, resetting on deck switch while preserving preferences, and polite screen-reader announcement in tests/integration/reading-flow.test.tsx

**Checkpoint**: User Story 1 (MVP) is fully functional and independently testable.

---

## Phase 4: User Story 2 - Persist, Share & Export Mixed-Deck Readings (Priority: P2)

**Goal**: Persist and restore **"Tutti"** / **"All"** sessions across page reloads, encode and decode mixed-deck and **"Tutti"**-mode shareable URLs with 100% backward compatibility for single-deck and legacy links, and export a complete Discussion Guide covering every revealed card across all decks.

**Independent Test**: Draw a mixed-deck spread under **"Tutti"** / **"All"** with modifiers and concealed cards, reload to verify exact restoration, generate and hydrate mixed-deck and single-deck-by-chance `'all'` shareable URLs (plus legacy Classic and single-deck links), and copy the Discussion Guide in IT/EN to verify the `(Tutti)` / `(All)` header and all revealed cards from every deck.

### Unit Tests for User Story 2

- [X] T013 [P] [US2] Add unit tests covering `saveReadingSession` and `loadReadingSession` for `deckId: 'all'` (empty spread, single-deck-by-chance spread, mixed-deck spread, duplicate/unknown card guards, invalid `deckId` fallback, and legacy Classic compatibility) in tests/unit/session-storage.test.ts
- [X] T014 [P] [US2] Update and add unit tests covering mixed-deck share URL round-trips (`#r=1.it.c00,w14.a`), single-deck-by-chance `'all'` round-trips (`#r=1.it.c00.a`), 3-part mixed-deck inference (`#r=1.it.c00,w14` → `'all'`), partial mixed-deck recovery, invalid 4th-segment rejection, and 100% legacy/single-deck backward compatibility in tests/unit/share-url.test.ts
- [X] T015 [P] [US2] Add unit tests covering `formatDiscussionGuide` with `deckId: 'all'` and mixed-deck revealed cards in IT (`(Tutti)`) and EN (`(All)`) in tests/unit/discussion-guide.test.ts

### Implementation for User Story 2

- [X] T016 [P] [US2] Update `RestoredSession.deckId`, `SaveReadingSessionInput.deckId`, `parseDrawnCardIds`, `loadReadingSession`, and `saveReadingSession` to validate and persist `ReadingDeckId` via `isReadingDeckId` and `getReadingDeckCardIds` (per `data-model.md`: `PersistedReadingV1.version`, `PersistedReadingV1.deckId`, `PersistedReadingV1.locale`, `PersistedReadingV1.drawnCardIds`, `PersistedReadingV1.modifiers`, `PersistedReadingV1.revealed`, `PersistedReadingV1.dealFaceDown`, `PersistedReadingV1.reduceMotion`, `RestoredSession.deckId`, `RestoredSession.drawnCardIds`, `RestoredSession.modifiers`, `RestoredSession.revealed`) in src/storage/session-storage.ts
- [X] T017 [P] [US2] Update `encodeShareHash`, `buildShareUrl`, and `decodeShareHash` to emit optional `.a` for `deckId === 'all'`, allow mixed-deck slots without `mixed-deck` error, infer `'all'` for multi-deck 3-part links, and reject unknown 4th segments (per `data-model.md`: `ShareDecodeResult.version`, `ShareDecodeResult.locale`, `ShareDecodeResult.slots`, `ShareDecodeResult.modeFlag`, `ShareDecodeResult.payload.deckId`) in src/domain/share-url.ts
- [X] T018 [P] [US2] Update `formatDiscussionGuide` to format the active deck header via `getReadingDeckDisplayName(state.deckId, locale)` and resolve all revealed mixed-deck cards in src/domain/discussion-guide.ts
- [X] T019 [US2] Update `copyGuide`, `fallbackGuideText`, and `shareSpread`/`fallbackShareText` wiring in src/hooks/useReadingSession.ts to pass `getReadingDeckCards(state.deckId)` and `deckId` into guide formatting and share URL generation

### Integration Tests for User Story 2

- [X] T020 [P] [US2] Add integration tests for mixed-deck and `'all'` share URL creation, hydration (`#r=1.it.c00,w14.a` and `#r=1.it.c00,w14`), partial mixed recovery, and legacy/single-deck compatibility in tests/integration/shareable-url.test.tsx
- [X] T021 [P] [US2] Add integration tests verifying reload persistence for `'all'` readings (empty, single-deck-by-chance, mixed-deck) in tests/integration/reading-flow.test.tsx and mixed-deck Discussion Guide copy in IT/EN in tests/integration/locale-and-copy.test.tsx

**Checkpoint**: User Stories 1 and 2 both work independently and pass all unit and integration tests.

---

## Phase 5: User Story 3 - Cohesive Visual Craft, Table Interactions & Accessibility in Mixed-Deck Mode (Priority: P3)

**Goal**: Deliver cohesive tabletop deck stack visual styling for **"Tutti"** / **"All"**, verify full interaction parity across mixed-deck spreads (face-down backs, detail stepping, artwork zoom, icebreakers, Presentation Mode, Album isolation), and confirm responsive mobile/desktop and WCAG AA accessibility compliance.

**Independent Test**: Select **"Tutti"** / **"All"**, verify tabletop deck stack visuals (`data-deck-id="all"`) and per-deck face-down card backs, exercise reordering, card detail Previous/Next stepping, full-artwork lightbox, table/card icebreakers, Presentation Mode, and Album filter isolation, and verify `>= 44×44 px` mobile touch targets, zero horizontal overflow across `320px–1440px+`, reduced motion, and 0 WCAG AA violations.

### Implementation for User Story 3

- [X] T022 [P] [US3] Add subtle celestial multi-deck layered edge styling for `.deck-station[data-deck-id='all']` using centralized design tokens (respecting reduced-motion rules) in src/styles/layout.css

### Integration & Accessibility Tests for User Story 3

- [X] T023 [P] [US3] Add integration tests verifying face-down dealing with per-deck card backs, detail stepping, artwork zoom, table/card icebreakers, and Presentation Mode on mixed-deck spreads in tests/integration/reading-flow.test.tsx
- [X] T024 [P] [US3] Add integration test verifying Album deck filter changes never mutate or reset an active **"Tutti"** / **"All"** Reading session in tests/integration/modes-album-settings.test.tsx
- [X] T025 [P] [US3] Add `axe-core` WCAG AA accessibility test with **"Tutti"** / **"All"** active and a mixed-deck spread on the Reading table in tests/integration/accessibility.test.tsx

**Checkpoint**: All three user stories are independently functional, visually cohesive, and accessible.

---

## Phase 6: Polish, Multi-Viewport E2E & Full Verification

**Purpose**: Validate end-to-end user flows across desktop, tablet, and compact mobile viewports and run the complete project verification suite with zero errors or warnings.

- [X] T026 Add Playwright E2E coverage for selecting **"Tutti"** / **"All"**, drawing mixed-deck spreads, verifying per-deck face-down backs and `data-deck-id="all"`, round-tripping a mixed-deck shareable URL, Album isolation, `>= 44×44 px` mobile touch targets, zero horizontal overflow (`320px–1440px+`), and `@axe-core/playwright` WCAG AA checks in tests/e2e/bookclub-tarot.spec.ts
- [X] T027 Run `npm run format:check && npm run lint && npm run lint:css && npm run typecheck && npm run test && npm run build` (`npm run verify`) and `npm run test:e2e`, resolving any failures or warnings until all checks pass cleanly

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — establishes clean baseline.
- **Phase 2 (Foundational)**: Depends on Phase 1 — BLOCKS all user stories (`T002` → `T004`; `T003` runs in parallel with `T002`).
- **Phase 3 (US1 — P1 MVP)**: Depends on Phase 2 (`T005`, `T006` in parallel; `T007` → `T008` → `T009`/`T010` → `T011` → `T012`).
- **Phase 4 (US2 — P2)**: Depends on Phase 2 and shares `useReadingSession.ts` with `T008` (`T013`, `T014`, `T015` in parallel; `T016`, `T017`, `T018` in parallel → `T019` → `T020`, `T021` in parallel).
- **Phase 5 (US3 — P3)**: Depends on Phase 2 and `T010` (`T022`, `T023`, `T024`, `T025` in parallel).
- **Phase 6 (Polish & E2E)**: Depends on Phases 3–5 (`T026` → `T027`).

### Parallel Opportunities

- **Foundational**: `T002` (`types.ts`) and `T003` (`i18n.ts`) run in parallel before `T004` (`decks.ts` / `deck.ts`).
- **US1**: `T005` (`deck.test.ts`) and `T006` (`reading.test.ts`) run in parallel; `T009` (`DeckAltar.tsx`) and `T010` (`DeckStack.tsx`) run in parallel before `T011` (`App.tsx`).
- **US2**: `T013` (`session-storage.test.ts`), `T014` (`share-url.test.ts`), and `T015` (`discussion-guide.test.ts`) run in parallel; `T016` (`session-storage.ts`), `T017` (`share-url.ts`), and `T018` (`discussion-guide.ts`) run in parallel; `T020` and `T021` run in parallel.
- **US3**: `T022` (`layout.css`), `T023`, `T024`, and `T025` run in parallel.

### Parallel Example: User Story 2

```bash
# Launch all US2 unit tests in parallel:
T013: tests/unit/session-storage.test.ts
T014: tests/unit/share-url.test.ts
T015: tests/unit/discussion-guide.test.ts

# Launch all US2 core domain/storage implementations in parallel:
T016: src/storage/session-storage.ts
T017: src/domain/share-url.ts
T018: src/domain/discussion-guide.ts
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Baseline) + Phase 2 (Foundational types, i18n, registry).
2. Complete Phase 3 (User Story 1: **"Tutti"** / **"All"** option in dropdown, combined-pool draw/redraw/reset).
3. Validate User Story 1 independently before extending persistence, sharing, and visual polish.

### Incremental Delivery

1. Setup + Foundational → Core `ReadingDeckId` and dynamic combined pool ready.
2. User Story 1 (P1) → Interactive **"Tutti"** / **"All"** drawing works end-to-end.
3. User Story 2 (P2) → Reload persistence, mixed-deck share URLs, and Discussion Guide export complete.
4. User Story 3 (P3) → Tabletop multi-deck stack visual polish, interaction parity, Album isolation, and WCAG AA accessibility verified.
5. Phase 6 → Multi-viewport Playwright E2E and full `npm run verify` gate green.
