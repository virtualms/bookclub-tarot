# Tasks: Alchemical Top Navigation Bar, Card Album & Settings Modes

**Input**: Design documents from `/specs/008-alchemical-modes-album/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/modes-album-contract.md`, `quickstart.md`

**Tests**: Required by Constitution Principle II (Comprehensive Testing Discipline — NON-NEGOTIABLE). Includes deterministic unit tests, integration tests, automated `axe-core` checks, and multi-viewport Playwright E2E coverage.

**Organization**: Tasks are grouped by user story in priority order (`US1` → `US2` → `US3` → `US4`) so every story is an independently testable increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story traceability label (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Every task cites exact repository file paths and references `data-model.md` `Entity.field` definitions where applicable.

---

## Phase 1: Setup

**Purpose**: Verify baseline repository health before adding new modes.

- [X] T001 Verify clean baseline formatting, linting, types, tests, and build via `npm run verify` using `package.json`

---

## Phase 2: Foundational (Types, Alchemical Icons, Storage & Copy Foundation)

**Purpose**: Establish shared domain types, crisp vector alchemical symbols, backward-compatible `reduceMotion` persistence, and bilingual copy needed across US1–US4.

**⚠️ CRITICAL**: Complete before starting User Story implementation.

- [X] T002 [P] Add `AppMode` union type and optional `PersistedReadingV1.reduceMotion` field per `data-model.md` in `src/domain/types.ts`
- [X] T003 [P] Add crisp 24×24 vector `AlchemySunIcon`, `AlchemyStoneIcon`, `AlchemyMercuryIcon`, and `SearchIcon` components per `data-model.md` in `src/components/icons/UiIcons.tsx`
- [X] T004 [P] Extend `loadReadingSession` and `saveReadingSession` with backward-compatible `RestoredSession.reduceMotion` and `SaveReadingSessionInput.reduceMotion` per `data-model.md` (`PersistedReadingV1.reduceMotion`) in `src/storage/session-storage.ts`
- [X] T005 [P] Add bilingual IT/EN strings to `UiDictionary` (`UiDictionary.modeNavAria`, `UiDictionary.modeReadingLabel`, `UiDictionary.modeAlbumLabel`, `UiDictionary.modeSettingsLabel`, `UiDictionary.albumTitle`, `UiDictionary.albumSubtitle`, `UiDictionary.albumSearchLabel`, `UiDictionary.albumSearchPlaceholder`, `UiDictionary.albumClearSearchAria`, `UiDictionary.albumCountSummary`, `UiDictionary.albumEmptyTitle`, `UiDictionary.albumEmptyHint`, `UiDictionary.albumResetFilterCta`, `UiDictionary.albumCardAria`, `UiDictionary.albumPositionBadge`, `UiDictionary.settingsTitle`, `UiDictionary.settingsSubtitle`, `UiDictionary.settingsLanguageHeading`, `UiDictionary.settingsLanguageDesc`, `UiDictionary.settingsLanguageIt`, `UiDictionary.settingsLanguageEn`, `UiDictionary.settingsDealingHeading`, `UiDictionary.settingsDealingDesc`, `UiDictionary.settingsMotionHeading`, `UiDictionary.settingsMotionLabel`, `UiDictionary.settingsMotionDesc`, `UiDictionary.settingsSessionHeading`, `UiDictionary.settingsSessionStatus`, `UiDictionary.settingsAboutHeading`, `UiDictionary.settingsAboutDesc`, `UiDictionary.announceReduceMotionToggled`, `UiDictionary.announceModeChanged`) per `data-model.md` in `src/data/i18n.ts`
- [X] T006 Update `useReadingSession` to restore/persist `reduceMotion`, expose `toggleReduceMotion`, and track `shareHydrationVersion` on incoming `#r=` hash changes in `src/hooks/useReadingSession.ts`
- [X] T007 [P] Update and extend `tests/unit/session-storage.test.ts` to verify `RestoredSession.reduceMotion` default (`false`), save/restore persistence (`true`/`false`), legacy payload backward compatibility, and corrupted-value recovery

**Checkpoint**: Types, alchemical SVG icons, `reduceMotion` persistence, and bilingual copy dictionary are ready.

---

## Phase 3: User Story 1 - Alchemical Top Navigation Bar for Switching Application Modes (Priority: P1) 🎯 MVP

**Goal**: Provide a sleek persistent top navigation bar featuring **Lettura Tarocchi / Tarot Reading** (`AlchemySunIcon`), **Album** (`AlchemyStoneIcon`), and **Settings** (`AlchemyMercuryIcon`) alongside quick `IT`/`EN` switching, preserving reading session state across mode switches, hiding during Presentation Mode, and auto-switching back to Tarot Reading on incoming `#r=` links (FR-001, FR-002, FR-003, FR-004, FR-010, FR-011).

**Independent Test**: Load the app in IT and EN, verify all 3 mode buttons render with unique alchemical SVGs and `Lettura Tarocchi` active by default, draw cards, switch modes and return confirming spread preservation, test Presentation Mode hiding, and verify `#r=` share hash auto-switches to `reading`.

### Implementation for User Story 1

- [X] T008 [US1] Upgrade `src/components/TarotHeader.tsx` to render `<nav className="mode-nav">` with `AlchemySunIcon` (`reading`), `AlchemyStoneIcon` (`album`), and `AlchemyMercuryIcon` (`settings`) alongside `.lang-switch`, marking the active mode with `aria-current="page"` and displaying `.tarot-brand` when `activeMode === 'reading'`
- [X] T009 [US1] Wire `AppMode` state (`'reading'` default), clean overlay dismissal on mode change, `#r=` share-hash auto-switch back to `'reading'`, and mode-change polite announcement in `src/App.tsx`
- [X] T010 [P] [US1] Add `.mode-nav`, `.mode-nav__btn`, `.mode-nav__btn--active`, and responsive topbar styling (`320px–1440px+`, `>=44×44px` mobile touch targets, zero overflow) in `src/styles/layout.css`

**Checkpoint**: Alchemical top navigation bar switches cleanly between modes while preserving reading state and respecting Presentation Mode and shared links.

---

## Phase 4: User Story 2 - Album Mode: Complete 22 Major Arcana Collector Gallery & Inspection (Priority: P1)

**Goal**: Deliver the complete 22 Major Arcana collector album (`0`–`XXI`) with real-time search/filtering (title, Roman numeral, keyword), read-only inspection dialog (no redraw/modifier mutation controls), card-to-card stepping, unobstructed full-viewport artwork lightbox, and layered Escape focus restoration (FR-005, FR-006, FR-007, FR-008).

**Independent Test**: Switch to **Album**, confirm all 22 Major Arcana appear in canonical order, filter by title/numeral/keyword (including empty match and reset), open any card inspection dialog confirming read-only presentation, step prev/next via icon buttons and Arrow keys, open enlarged lightbox, and verify 2-step Escape + focus restoration without altering the reading spread.

### Implementation for User Story 2

- [X] T011 [P] [US2] Implement pure `filterAlbumCards` and `stepAlbumCardId` helpers in `src/domain/album.ts`
- [X] T012 [P] [US2] Add comprehensive unit tests for `filterAlbumCards` (canonical order, title/numeral/number/keyword matching, diacritic & case insensitivity, IT/EN locales, empty result) and `stepAlbumCardId` (cyclic wrapping, single-card null) in `tests/unit/album.test.ts`
- [X] T013 [P] [US2] Create `src/components/AlbumView.tsx` rendering the `AlchemyStoneIcon` heading, live match count badge, search input with `SearchIcon` and icon-only `CloseIcon` clear button, 22-card Art Nouveau collector grid, broken-image fallback, and empty-search reset state
- [X] T014 [P] [US2] Create read-only `src/components/AlbumCardDialog.tsx` displaying corner zoom icon badge (`ExpandIcon`), icon-only `CloseIcon`, keywords, literary description, discussion hints, and icon-only `ChevronLeftIcon` / `ChevronRightIcon` navigation (hidden when `<= 1` card) with zero spread-mutation controls
- [X] T015 [P] [US2] Create unobstructed `src/components/AlbumLightbox.tsx` displaying full-viewport artwork with icon-only `CloseIcon`, click-artwork/backdrop dismiss, icon-only prev/next chevrons (hidden when `<= 1` card), ArrowLeft/ArrowRight stepping, and broken-image fallback
- [X] T016 [US2] Wire `AlbumViewState` (`AlbumViewState.query`, `AlbumViewState.activeCardId`, `AlbumViewState.isLightboxOpen`, `AlbumViewState.navDirection`) per `data-model.md`, card focus restoration, and `AlbumView` / `AlbumCardDialog` / `AlbumLightbox` rendering in `src/App.tsx`
- [X] T017 [P] [US2] Style `.album-view`, `.album-header`, `.album-toolbar`, `.album-search`, `.album-grid`, `.album-card-btn`, and `.album-empty` across desktop, tablet, and mobile breakpoints (`320px–1440px+`, zero overflow) in `src/styles/layout.css`

**Checkpoint**: Album mode renders all 22 Major Arcana with live search, read-only detail inspection, and full-artwork zoom without mutating the reading spread.

---

## Phase 5: User Story 3 - Settings Mode: Centralized Preferences & Reading Defaults (Priority: P2)

**Goal**: Provide a cohesive **Settings** workspace centralizing Language (`IT`/`EN`), Deal face-down default, in-app Reduce animations toggle (applied immediately via `<MotionConfig>` + CSS `[data-reduced-motion='true']` and persisted across reloads), active reading session reset, and deck overview (FR-009).

**Independent Test**: Switch to **Settings**, toggle Language, Deal face-down, and Reduce animations, verify live synchronization and persistence across reload, and reset an active reading from Settings.

### Implementation for User Story 3

- [X] T018 [P] [US3] Create `src/components/SettingsView.tsx` with `AlchemyMercuryIcon` header and preference cards for Language (`Italiano`/`English`), Dealing Ritual (`role="switch"` synced with `dealFaceDown`), Animations (`role="switch"` synced with `reduceMotion`), Reading Session status & Reset button (`RedrawIcon`, disabled when empty), and About the Deck
- [X] T019 [US3] Wire `SettingsView`, `<MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>`, and `document.documentElement.dataset.reducedMotion` / `.tarot-shell[data-reduced-motion]` synchronization in `src/App.tsx`
- [X] T020 [P] [US3] Add `[data-reduced-motion='true']` CSS transition/animation suppression rules mirroring `@media (prefers-reduced-motion: reduce)` in `src/styles/base.css`
- [X] T021 [P] [US3] Style `.settings-view`, `.settings-header`, `.settings-grid`, `.settings-card`, and responsive mobile layout (`>=44×44px` touch targets, zero overflow) in `src/styles/layout.css`

**Checkpoint**: Settings controls work live across all modes, persist across reload, and enforce in-app reduced motion cleanly.

---

## Phase 6: User Story 4 - Accessibility, Bilingual & Multi-Viewport Verification (Priority: P3)

**Goal**: Verify complete bilingual ergonomics, `axe-core` WCAG AA compliance, keyboard focus/Escape layering, icon-only tooltip contracts, `>=44×44px` mobile touch targets, and zero horizontal overflow across `320px`, `390px`, `768px`, and `1440px` viewports for all three modes (FR-012, SC-001–SC-004).

### Tests for User Story 4

- [X] T022 [P] [US4] Create `tests/integration/modes-album-settings.test.tsx` testing alchemical top navigation bar (3 distinct SVG symbols, IT/EN labels, `aria-current="page"`, Presentation Mode hiding), reading-spread preservation across mode switches, Album 22-card canonical order, live search/empty-state/single-card-nav-hiding, read-only Album detail & lightbox + 2-level Escape focus restoration, Settings live sync & reload persistence (`locale`, `dealFaceDown`, `reduceMotion`, `reset`), and same-tab `#r=` share-hash auto-switch back to `reading`
- [X] T023 [P] [US4] Expand `tests/integration/accessibility.test.tsx` to run `axe-core` WCAG AA and icon-only tooltip/label audits across Album gallery, Album card inspection dialog, Album artwork lightbox, and Settings mode
- [X] T024 [US4] Expand `tests/e2e/bookclub-tarot.spec.ts` with multi-viewport E2E tests covering alchemical top bar (3 symbols, active state, zero overflow, `>=44×44px` mobile touch targets), 22-card Album browsing/search/inspection/full-artwork zoom, Settings live sync & reload persistence (language, face-down, reduced motion, reset), and `@axe-core/playwright` WCAG AA audits across `1440×900`, `768×1024`, `390×844`, and `320×667`

---

## Phase 7: Polish & Full Verification Gate

**Purpose**: Final formatting, linting, static checks, build, and full E2E sign-off per Constitution Principles I & II and `quickstart.md`.

- [X] T025 Format all files via Prettier (`npm run format`) and inspect for dead code or unused styles across `src/`
- [X] T026 Run full automated verification suite (`npm run verify`) and multi-viewport Playwright E2E suite (`npm run test:e2e`), resolving any warnings or failures before convergence check

---

## Dependencies & Execution Order

- **Phase 1 (Setup)**: `T001` baseline verification.
- **Phase 2 (Foundational)**: `T002`–`T007` (`T002`, `T003`, `T004`, `T005` run in parallel; `T006` depends on `T004`/`T005`; `T007` verifies `T004`).
- **Phase 3 (US1 - P1)**: `T008`–`T010` depend on Phase 2 (`T002`, `T003`, `T005`, `T006`).
- **Phase 4 (US2 - P1)**: `T011`–`T015` and `T017` run in parallel; `T016` integrates into `App.tsx` after `T009`, `T011`, `T013`–`T015`.
- **Phase 5 (US3 - P2)**: `T018`, `T020`, `T021` run in parallel; `T019` integrates into `App.tsx` after `T006`, `T009`, `T018`.
- **Phase 6 (US4 - P3)**: `T022`, `T023` run in parallel, followed by `T024` E2E expansion.
- **Phase 7 (Polish)**: `T025`, `T026`.

## Implementation Strategy

1. **Foundation (`T001`–`T007`)**: Add `AppMode`, alchemical SVG icons, `reduceMotion` storage/hook support, and bilingual copy.
2. **Alchemical Top Bar MVP (`T008`–`T010`)**: Render the 3 alchemical modes at the top of the app with state preservation.
3. **22-Card Collector Album (`T011`–`T017`)**: Add pure album search/step helpers, collector grid, read-only detail inspection, and full-artwork lightbox.
4. **Centralized Settings (`T018`–`T021`)**: Wire Language, Deal face-down, Reduce animations, Session reset, and About the Deck.
5. **Comprehensive Verification (`T022`–`T026`)**: Prove WCAG AA, multi-viewport responsiveness, persistence, and zero regressions with `npm run verify` + `npm run test:e2e`.
