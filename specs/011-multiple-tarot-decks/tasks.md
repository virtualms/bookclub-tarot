---

description: "Actionable, dependency-ordered task list for Multiple Selectable Decks & Scrittori Famosi Deck"
---

# Tasks: Multiple Selectable Decks & "Scrittori Famosi" Deck

**Input**: Design documents from `specs/011-multiple-tarot-decks/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/multi-deck-contract.md`, `quickstart.md`

**Tests**: Comprehensive unit, integration, and multi-viewport E2E tests are included per Bookclub Tarot Constitution Principle II (NON-NEGOTIABLE).

**Organization**: Tasks are grouped by foundational data/domain layers and prioritized user stories (P1 → P2 → P3) so each increment is independently testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`) for story phases only
- Every task includes exact repository-relative file path(s)

---

## Phase 1: Setup & Per-Deck Asset Subfolders

**Purpose**: Reorganize card artwork into dedicated per-deck subfolders (`classic/` and `writers/`) before updating code references.

- [X] T001 Move existing 22 Classic Major Arcana WebP fronts (`00-fool.webp`–`21-world.webp`) and `card-back.webp` from `public/cards/` into `public/cards/classic/` and create `public/cards/writers/` per `specs/011-multiple-tarot-decks/contracts/multi-deck-contract.md`

---

## Phase 2: Foundational (Multi-Deck Types, Data Catalog, Domain & Storage)

**Purpose**: Establish globally unique deck-prefixed card identifiers, the extensible deck registry, the 22-card Famous Writers deck data, deck-aware reading/share/storage logic, and bilingual deck copy.

- [X] T002 Define `DeckId`, `DeckPrefix`, `AlbumDeckFilter`, `CLASSIC_CARD_IDS`, `WRITER_CARD_IDS`, `ALL_CARD_IDS`, `CardId`, `DeckDefinition` (`DeckDefinition.id`, `DeckDefinition.sharePrefix`, `DeckDefinition.assetFolder`, `DeckDefinition.cardBackImagePath`, `DeckDefinition.deckBackAlt`, `DeckDefinition.name`, `DeckDefinition.description`, `DeckDefinition.cards`), extended `TarotCard` (`TarotCard.id`, `TarotCard.deckId`, `TarotCard.arcanaNumber`, `TarotCard.numeral`, `TarotCard.imagePath`, `TarotCard.accentTheme`, `TarotCard.title`, `TarotCard.visualDescription`, `TarotCard.keywords`, `TarotCard.literaryDescription`, `TarotCard.discussionHints`), extended `ReadingState` (`ReadingState.deckId`, `ReadingState.locale`, `ReadingState.drawn`, `ReadingState.remainingPool`, `ReadingState.discardedPool`, `ReadingState.dealFaceDown`, `ReadingState.activeCardIndex`, `ReadingState.copyStatus`), and extended `PersistedReadingV1` (`PersistedReadingV1.version`, `PersistedReadingV1.deckId`, `PersistedReadingV1.locale`, `PersistedReadingV1.drawnCardIds`, `PersistedReadingV1.modifiers`, `PersistedReadingV1.revealed`, `PersistedReadingV1.dealFaceDown`, `PersistedReadingV1.reduceMotion`) per `specs/011-multiple-tarot-decks/data-model.md` in `src/domain/types.ts`
- [X] T003 [P] Update the 22 Classic Major Arcana entries in `src/data/deck.ts` to use globally unique `classic-*` `TarotCard.id` values, `TarotCard.deckId: 'classic'`, `./cards/classic/*` `TarotCard.imagePath` paths, and `CARD_BACK_IMAGE_PATH = './cards/classic/card-back.webp'` per `specs/011-multiple-tarot-decks/data-model.md`
- [X] T004 [P] Author the 22-card Famous Writers deck (`writers-00-cervantes` through `writers-21-proust`, `TarotCard.deckId: 'writers'`, `./cards/writers/*.webp` `TarotCard.imagePath`, bilingual IT/EN titles, visual descriptions, 3–4 keywords, narrative commentary, and 4 discussion hints per card) per `specs/011-multiple-tarot-decks/data-model.md` in `src/data/writers-deck.ts`
- [X] T005 Create canonical deck registry (`DECK_CATALOG`, `DEFAULT_DECK_ID`, `isDeckId`, `getDeckById`, `getDeckByPrefix`, `getDeckCardIds`, `getCardById`, `normalizeCardId`, `getAlbumCardsForFilter`) implementing `DeckDefinition` fields per `specs/011-multiple-tarot-decks/data-model.md` and `specs/011-multiple-tarot-decks/contracts/multi-deck-contract.md` in `src/data/decks.ts` and re-export multi-deck lookup `getCardById` from `src/data/deck.ts`
- [X] T006 Update reading domain transitions (`createInitialReadingState`, `drawNextCard`, `drawAllRemainingCards`, `redrawCard`, `resetReading`) and add `selectDeck` enforcing `ReadingState.deckId` pool isolation and no-op on same deck per `specs/011-multiple-tarot-decks/data-model.md` in `src/domain/reading.ts`
- [X] T007 [P] Update shareable URL codec (`encodeShareHash`, `decodeShareHash`, `buildShareUrl`) to emit deck-prefixed tokens (`c00`, `w14h:t`), decode legacy unprefixed Classic tokens (`00`, `09h`) as `classic`, reject mixed-deck or unknown-prefix tokens gracefully, and populate `RestoredReadingInput.deckId` per `specs/011-multiple-tarot-decks/contracts/multi-deck-contract.md` in `src/domain/share-url.ts`
- [X] T008 [P] Update session persistence (`loadReadingSession`, `saveReadingSession`) to persist/restore `PersistedReadingV1.deckId`, normalize legacy unprefixed Classic IDs via `normalizeCardId`, and guard against cross-deck `PersistedReadingV1.drawnCardIds` per `specs/011-multiple-tarot-decks/data-model.md` in `src/storage/session-storage.ts`
- [X] T009 [P] Add localized IT/EN deck selector labels, Album deck filter labels (`Classico`/`Classic`, `Scrittori famosi`/`Famous Writers`, `Tutti i mazzi`/`All decks`), and deck-switch announcements in `src/data/i18n.ts`, and include active deck name in discussion guide formatting in `src/domain/discussion-guide.ts`

**Checkpoint**: Multi-deck domain, registry, URL codec, and storage foundation complete.

---

## Phase 3: User Story 1 - Select Active Deck via Dropdown on the Reading Page (Priority: P1) 🎯 MVP

**Goal**: Provide a Reading page deck selector dropdown (defaulting to **Classico** / **Classic**), wire full multi-deck reading/reset/persistence/sharing/card-back rendering, and prove zero cross-deck leakage via unit and integration tests.

**Independent Test**: Open Reading in IT/EN, verify **Classico** is selected by default, switch dropdown to **Scrittori famosi**, draw 5 unique writer cards, verify dedicated Writers card back, detail/zoom, discussion guide copy, reload persistence, share link round-trip, and legacy Classic share link compatibility.

### Tests for User Story 1

- [X] T010 [P] [US1] Update and expand unit tests for multi-deck catalog, unique prefixed IDs, per-deck paths, deck-scoped reading transitions & `selectDeck`, prefixed + legacy share URLs, storage migration, and discussion guide formatting in `tests/unit/deck.test.ts`, `tests/unit/reading.test.ts`, `tests/unit/share-url.test.ts`, `tests/unit/session-storage.test.ts`, `tests/unit/discussion-guide.test.ts`, `tests/unit/icebreaker.test.ts`, and `tests/unit/shuffle.test.ts`

### Implementation for User Story 1

- [X] T011 [US1] Add `SELECT_DECK` reducer action and `selectDeck` callback, update `copyGuide` / `fallbackGuideText` to use `getDeckById(state.deckId).cards`, persist `deckId`, and emit polite localized deck-change announcements in `src/hooks/useReadingSession.ts`
- [X] T012 [P] [US1] Add accessible Reading deck selector dropdown (`[data-action="select-deck"]`, `[data-testid="reading-deck-select"]`) in `src/components/DeckAltar.tsx`
- [X] T013 [P] [US1] Update `DeckStack`, `TarotCard`, `SpreadGrid`, and `SpreadSlot` to render each deck's dedicated `cardBackImagePath` & localized `deckBackAlt` with graceful `onError` fallback styling in `src/components/DeckStack.tsx`, `src/components/TarotCard.tsx`, `src/components/SpreadGrid.tsx`, and `src/components/SpreadSlot.tsx`
- [X] T014 [US1] Wire `activeDeck`, `selectDeck`, and deck-specific card backs in `src/App.tsx`, and add Midnight Celestial & Art Nouveau dropdown styling (`>= 44px` mobile touch target) and broken card-back fallback styling in `src/styles/layout.css` and `src/styles/card.css`
- [X] T015 [US1] Update existing integration tests for prefixed Classic IDs and add Reading multi-deck selection, reset-on-switch, redraw isolation, reload persistence, and Writers + legacy Classic share-link tests in `tests/integration/reading-flow.test.tsx`, `tests/integration/shareable-url.test.tsx`, `tests/integration/locale-and-copy.test.tsx`, `tests/integration/card-artwork-zoom.test.tsx`, `tests/integration/table-ritual.test.tsx`, `tests/integration/icebreaker-presentation.test.tsx`, and `tests/integration/motion-and-customization.test.tsx`

**Checkpoint**: User Story 1 (MVP) complete — Reading supports multiple selectable decks with full persistence and share-link fidelity.

---

## Phase 4: User Story 2 - Filter Cards by Deck in the Album Gallery (Priority: P2)

**Goal**: Provide a read-only deck filter dropdown in the Album toolbar defaulting to **Classico** / **Classic** (22 cards), supporting **Scrittori famosi** / **Famous Writers** (22 cards) and **Tutti i mazzi** / **All decks** (44 cards), composing seamlessly with live search and modal/lightbox stepping without altering Reading state.

**Independent Test**: Open Album, confirm default **Classico** (22 cards), switch to **Scrittori famosi** (22 cards) and **Tutti i mazzi** (44 cards), combine with text search (including empty-results reset), step Prev/Next inside filtered modal/lightbox, and return to Reading confirming the active spread is untouched.

### Tests for User Story 2

- [X] T016 [P] [US2] Expand unit tests for Album deck filtering (`'classic'`, `'writers'`, `'all'`), deterministic deck-then-arcana ordering, text search composition, and filtered Prev/Next stepping in `tests/unit/album.test.ts`

### Implementation for User Story 2

- [X] T017 [US2] Update `filterAlbumCards` in `src/domain/album.ts` to preserve input deck ordering with ascending `arcanaNumber` per deck across single-deck and `'all'` views
- [X] T018 [US2] Add accessible Album deck filter dropdown (`[data-action="filter-album-deck"]`, `[data-testid="album-deck-filter"]`, default `'classic'`) in `src/components/AlbumView.tsx`, wire independent `albumDeckFilter` state in `src/App.tsx`, and style toolbar responsiveness (`>= 44px` mobile touch target) in `src/styles/layout.css`
- [X] T019 [US2] Add integration tests verifying Album default Classic filter, Famous Writers (22) and All decks (44) filtering, search + empty-state reset composition, scoped modal/lightbox stepping, and independence from Reading state in `tests/integration/modes-album-settings.test.tsx`

**Checkpoint**: User Story 2 complete — Album deck filtering works cleanly and independently from Reading.

---

## Phase 5: User Story 3 - Nano Banana 3 Artwork Generation, Resilience & Multi-Viewport A11y/E2E (Priority: P3)

**Goal**: Generate all 23 Midnight Celestial & Art Nouveau illustrations (`card-back.webp` + 22 Famous Writers fronts) in `public/cards/writers/` using Nano Banana 3 (`image-generator` subagent) converted to `600×960` WebP, record any `429`-blocked images cleanly, and verify WCAG AA accessibility and responsive zero-overflow layout across all viewports.

**Independent Test**: Verify generated WebP files in `public/cards/writers/`, confirm graceful fallback if any image fails to load, and pass `axe-core` WCAG AA + 4-viewport Playwright E2E checks across Reading and Album deck controls.

### Artwork Generation & Verification Tasks

- [X] T020 [US3] Generate the 23 Midnight Celestial & Art Nouveau illustrations (`card-back.webp` + 22 Famous Writers fronts `00-cervantes.webp`–`21-proust.webp`) via the Nano Banana `image-generator` subagent using Classic artwork as style reference, convert each generated image to `600×960` WebP inside `public/cards/writers/`, and track any HTTP `429`-blocked assets for the final missing-assets report
- [X] T021 [P] [US3] Expand `axe-core` WCAG AA integration checks for Reading deck selector (Classic & Writers spreads) and Album deck filter (Classic, Writers, All decks) in `tests/integration/accessibility.test.tsx`
- [X] T022 [P] [US3] Add multi-viewport Playwright E2E tests covering Reading deck dropdown default/switch/draw/share/reload, Album deck filter (`22` / `22` / `44`) + search composition + Reading isolation, `>= 44×44 px` mobile touch targets, zero horizontal overflow across `320px–1440px+`, and zero `@axe-core/playwright` WCAG AA violations in `tests/e2e/bookclub-tarot.spec.ts`

**Checkpoint**: User Story 3 complete — artwork generated/tracked and responsive WCAG AA verified end-to-end.

---

## Phase 6: Polish & Verification Gate

**Purpose**: Final constitution audit, full verification gate, and explicit missing-assets report if any `429` occurred.

- [X] T023 Audit all touched files across `src/` and `tests/` for dead code, unused imports, strict TypeScript hygiene, and centralized design-token compliance per `.specify/memory/constitution.md`
- [X] T024 Run `npm run format && npm run verify && npm run test:e2e` per `specs/011-multiple-tarot-decks/quickstart.md` confirming 0 errors and 0 warnings, and compile the final missing-images checklist if any Nano Banana `429` rate limit occurred during `T020`

---

## Dependencies & Execution Order

- **Phase 1 (`T001`)** → **Phase 2 (`T002` → `T003`/`T004` → `T005` → `T006`/`T007`/`T008`/`T009`)** → **Phase 3 (US1: `T010`–`T015`)** & **Phase 4 (US2: `T016`–`T019`)** → **Phase 5 (US3: `T020`–`T022`)** → **Phase 6 (`T023`–`T024`)**.
- Note: `T020` (Nano Banana 3 artwork generation) can start in parallel alongside UI/test work once `T001` (`public/cards/classic/` & `public/cards/writers/`) is ready, keeping paced batches to respect upstream rate limits.
