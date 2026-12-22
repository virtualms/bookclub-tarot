# Tasks: Streamlined Intuitive UX & Icon-First Controls

**Input**: Design documents from `/specs/007-streamline-intuitive-ux/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ux-controls-contract.md`, `quickstart.md`

**Tests**: Required by Constitution Principle II (Comprehensive Testing Discipline — NON-NEGOTIABLE). Each user story includes targeted integration and/or E2E tests covering core behavior, edge cases, bilingual copy, responsive touch targets, and WCAG AA accessibility.

**Organization**: Tasks are grouped by user story in priority order (`US1` → `US2` → `US3` → `US4`) so every story is an independently testable increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story traceability label (`[US1]`, `[US2]`, `[US3]`, `[US4]`)
- Every task cites exact repository file paths and references `data-model.md` `Entity.field` definitions where applicable.

---

## Phase 1: Setup

**Purpose**: Verify baseline repository health before implementing UX changes.

- [X] T001 Verify clean baseline build and test suite via `npm run verify` using `package.json`

---

## Phase 2: Foundational (Shared Vector Icon Primitives)

**Purpose**: Create the unified vector SVG icon library required across all icon-only controls in US2, US3, and US4 (FR-010, Constitution Principles III & V).

**⚠️ CRITICAL**: Complete before starting US2 and US3 component updates.

- [X] T002 Create shared 24×24 SVG icon module exporting `CloseIcon`, `RedrawIcon`, `ArrowLeftIcon`, `ArrowRightIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ExpandIcon`, `FullscreenIcon`, `LinkIcon`, `CopyIcon`, and `CheckIcon` honoring `data-model.md` (`UiIconProps.size`, `UiIconProps.className`) in `src/components/icons/UiIcons.tsx`
- [X] T003 Refactor inline toolbar and toast SVGs in `src/components/DeckAltar.tsx` to reuse `FullscreenIcon`, `LinkIcon`, `CopyIcon`, `RedrawIcon`, and `CheckIcon` from `src/components/icons/UiIcons.tsx`

**Checkpoint**: Shared crisp vector icon primitives are ready for every dismiss, toolbar, zoom, and navigation control.

---

## Phase 3: User Story 1 - Decluttered Reading Table & Unobstructed Cards via Intuitive Affordances (Priority: P1) 🎯 MVP

**Goal**: Remove repetitive instructional text cues from the tabletop deck, empty slots, revealed cards, face-down card backs, card detail modifier section, and page footer while preserving tactile visual affordances and full screen-reader clarity (FR-001, FR-002, FR-003, FR-009).

**Independent Test**: Render the reading table in IT and EN across empty, partial, face-down, and 5-card full states and verify zero `"Tocca per pescare"` / `"Tap to draw"`, `"Stesa completa"` / `"Spread full"`, `"Apri spunti"` / `"View hints"`, `"Rivela"` / `"Reveal"` card-back pills, modifier helper prose, or basic footer instructions appear while all draw, flip, open, and reset flows work identically.

### Implementation for User Story 1

- [X] T004 [P] [US1] Remove `[data-testid="deck-cue"]` bottom text cue badge from `src/components/DeckStack.tsx` and add localized `title` tooltip alongside `aria-label` per `data-model.md` (`UiDictionary.drawCardAria`, `UiDictionary.deckLimitReached`)
- [X] T005 [P] [US1] Remove `.empty-slot-cue` text from empty slots in `src/components/SpreadSlot.tsx` while preserving the celestial star emblem and accessible label per `data-model.md` (`UiDictionary.emptySlotDrawAria`)
- [X] T006 [P] [US1] Remove `.tarot-card-cue` from revealed card fronts and `.tarot-back-cue` from face-down card backs in `src/components/TarotCard.tsx` while preserving accessible labels per `data-model.md` (`UiDictionary.cardAriaLabel`, `UiDictionary.cardFaceDownAria`)
- [X] T007 [P] [US1] Remove the inactive `.modifier-section-hint` helper paragraph from the optional modifier section in `src/components/CardDetailDialog.tsx`
- [X] T008 [US1] Update `src/data/i18n.ts` to shorten `UiDictionary.footerNote` to the concise IT/EN brand signature and remove obsolete keys (`UiDictionary.deckDrawCue`, `UiDictionary.deckFullCue`, `UiDictionary.emptySlotCue`, `UiDictionary.clickCardCue`, `UiDictionary.revealCardCue`, `UiDictionary.modifierSectionHint`) per `data-model.md`
- [X] T009 [P] [US1] Remove dead `.deck-station__cue`, `.deck-station__cue--full`, and `.empty-slot-cue` CSS rules and keep mobile `.deck-station` cleanly oriented with its subtle deck heading in `src/styles/layout.css`
- [X] T010 [P] [US1] Remove dead `.tarot-card-cue` and `.tarot-back-cue` CSS rules and refine `.tarot-title-plate` vertical balance in `src/styles/card.css`
- [X] T011 [P] [US1] Remove dead `.modifier-section-hint` CSS rule in `src/styles/dialog.css`

### Tests for User Story 1

- [X] T012 [P] [US1] Update `tests/integration/reading-flow.test.tsx` to assert absence of `[data-testid="deck-cue"]`, `"Tocca per pescare"` / `"Tap to draw"`, `"Stesa completa"` / `"Spread full"`, and `"Apri spunti"` / `"View hints"` across empty, partial, and 5-card spreads while preserving deck and empty-slot draw interactions
- [X] T013 [P] [US1] Update `tests/integration/table-ritual.test.tsx` to assert face-down cards render clean unobstructed card backs without `"Rivela"` / `"Reveal"` text pills while remaining clickable with accessible labels
- [X] T014 [P] [US1] Update `tests/integration/locale-and-copy.test.tsx` to assert removed instructional cues/modifier hint, concise IT/EN footer signature, and preserved localized deck `aria-label` and `title` tooltips

**Checkpoint**: User Story 1 delivers a completely decluttered, intuitive reading table with unobstructed tarot artwork and passing tests.

---

## Phase 4: User Story 2 - Unified Icon-Only Close & Dismiss Controls Across Every Surface (Priority: P1)

**Goal**: Standardize all 6 dismissible surfaces (CardDetailDialog, CardArtworkLightbox, CopyFallbackDialog, IcebreakerSpotlight, PresentationBar, and DeckAltar invalid share notice) to use crisp icon-only `CloseIcon` (`X`) buttons with localized `aria-label` and `title` tooltips and zero visible `"Chiudi"` / `"Close"` / `"Dismiss"` / `"Esci"` / `"Exit"` text (FR-004, FR-005, FR-010, FR-011).

**Independent Test**: Open and dismiss all 6 surfaces in IT and EN via pointer and keyboard (`Escape` and Enter/Space), confirming each close button contains an SVG `X` icon, zero visible text, localized `aria-label` + `title`, and intact focus restoration.

### Implementation for User Story 2

- [X] T015 [P] [US2] Convert header close button to circular icon-only `<CloseIcon />` with `aria-label` and `title` per `data-model.md` (`UiDictionary.closeLabel`) in `src/components/CardDetailDialog.tsx`
- [X] T016 [P] [US2] Convert header close button to circular icon-only `<CloseIcon />` with `aria-label` (`UiDictionary.lightboxCloseAria`) and `title` (`UiDictionary.closeLabel`) per `data-model.md` in `src/components/CardArtworkLightbox.tsx`
- [X] T017 [P] [US2] Convert header close button to circular icon-only `<CloseIcon />` with `aria-label` and `title` per `data-model.md` (`UiDictionary.closeLabel`) in `src/components/CopyFallbackDialog.tsx`
- [X] T018 [P] [US2] Move spotlight dismiss button into an upper-right `.icebreaker-spotlight__head` row as a circular icon-only `<CloseIcon />` with `aria-label` and `title` per `data-model.md` (`UiDictionary.closeLabel`), keeping `.icebreaker-spotlight__actions` focused on Pick another and Open card in `src/components/IcebreakerSpotlight.tsx`
- [X] T019 [P] [US2] Convert Presentation Mode exit button to circular icon-only `<CloseIcon />` (`btn btn--primary btn--icon`) with `aria-label` and `title` per `data-model.md` (`UiDictionary.presentationExitAria`) in `src/components/PresentationBar.tsx`
- [X] T020 [P] [US2] Replace raw Unicode `✕` in the invalid share-link warning banner with `<CloseIcon size={15} />` and add localized `title` alongside `aria-label` per `data-model.md` (`UiDictionary.dismissNoticeAria`) in `src/components/DeckAltar.tsx`
- [X] T021 [US2] Remove obsolete `UiDictionary.icebreakerDismissCta` and `UiDictionary.presentationExitCta` keys per `data-model.md` in `src/data/i18n.ts`
- [X] T022 [P] [US2] Style circular icon-only `.dialog-close-btn` (`40×40px` desktop, `45×45px` mobile) in `src/styles/dialog.css` and `.lightbox-close-btn` in `src/styles/lightbox.css`
- [X] T023 [P] [US2] Style `.icebreaker-spotlight__head`, `.icebreaker-spotlight__dismiss`, circular `.presentation-bar__exit` (`flex: 0 0 auto` on mobile), and `.status-banner__dismiss` vector alignment in `src/styles/layout.css`

### Tests for User Story 2

- [X] T024 [P] [US2] Update `tests/integration/icebreaker-presentation.test.tsx` to assert top-right icon-only `X` spotlight dismiss (zero `"Chiudi"`/`"Dismiss"` text, localized `aria-label` + `title`) and circular icon-only `X` presentation exit (zero `"Esci"`/`"Exit"` text, localized `aria-label` + `title`) with focus restoration preserved
- [X] T025 [P] [US2] Update `tests/integration/reading-flow.test.tsx`, `tests/integration/card-artwork-zoom.test.tsx`, and `tests/integration/shareable-url.test.tsx` to assert icon-only `X` buttons (SVG icon, zero visible text, localized `aria-label` + `title`) across CardDetailDialog, CardArtworkLightbox, CopyFallbackDialog, and the invalid share-link notice

**Checkpoint**: All 6 dismissible surfaces share one unified, accessible icon-only `X` pattern.

---

## Phase 5: User Story 3 - Icon-First Micro-Controls for Card Toolbars, Artwork Zoom & Overlay Navigation (Priority: P2)

**Goal**: Complete the icon-first UX polish across tabletop per-card toolbars (symmetrical `←`, `↻`, `→` SVG icon buttons), card detail artwork zoom (discreet bottom-right corner `<ExpandIcon />` badge), and card-to-card overlay navigation (compact `<ChevronLeftIcon />` / `<ChevronRightIcon />` buttons in CardDetailDialog and CardArtworkLightbox) while retaining concise text labels on domain-specific actions (FR-006, FR-007, FR-008, FR-010, FR-012).

**Independent Test**: Deal 3+ revealed cards, verify symmetrical icon-only tabletop slot controls (`←`, `↻`, `→` with zero `"Ripesca"`/`"Redraw"` text), open CardDetailDialog to verify the discreet corner zoom icon badge (zero `"Ingrandisci"`/`"Full view"` text), standalone labeled `"Ripesca carta"`/`"Redraw card"` button with `<RedrawIcon />`, and icon-only previous/next navigation buttons in both CardDetailDialog and CardArtworkLightbox.

### Implementation for User Story 3

- [X] T026 [P] [US3] Replace Unicode arrows and `"Ripesca"`/`"Redraw"` text in `.slot-actions-bar` with symmetrical icon-only `<ArrowLeftIcon size={16} />`, `<RedrawIcon size={16} />`, and `<ArrowRightIcon size={16} />` buttons with localized `aria-label` and `title` per `data-model.md` (`UiDictionary.moveCardLeftAria`, `UiDictionary.redrawCardAria`, `UiDictionary.redrawCardCta`, `UiDictionary.moveCardRightAria`) in `src/components/SpreadSlot.tsx`
- [X] T027 [P] [US3] Replace centered `.dialog-zoom-cue` text pill with discreet corner `.dialog-zoom-badge` (`<ExpandIcon size={16} />`) with `title` per `data-model.md` (`UiDictionary.zoomArtworkAria`), upgrade `.dialog-redraw-btn` to use `<RedrawIcon size={16} />` alongside retained `UiDictionary.redrawDetailCta`, and convert footer previous/next controls to icon-only `<ChevronLeftIcon />` / `<ChevronRightIcon />` buttons with `aria-label` and `title` per `data-model.md` (`UiDictionary.prevCardLabel`, `UiDictionary.nextCardLabel`) in `src/components/CardDetailDialog.tsx`
- [X] T028 [P] [US3] Convert lightbox footer previous/next controls to compact icon-only `<ChevronLeftIcon />` / `<ChevronRightIcon />` buttons (`btn btn--secondary btn--icon lightbox-nav-btn`) with `aria-label` and `title` per `data-model.md` (`UiDictionary.prevCardLabel`, `UiDictionary.nextCardLabel`) in `src/components/CardArtworkLightbox.tsx`
- [X] T029 [US3] Remove obsolete `UiDictionary.zoomArtworkCue` key per `data-model.md` in `src/data/i18n.ts`
- [X] T030 [P] [US3] Update `.slot-tool-btn` and `.slot-tool-btn--redraw` in `src/styles/layout.css` for symmetrical fixed-size icon buttons (`36×36px` desktop, `44×44px` mobile), remove dead `.slot-tool-btn__label` rule, and add reduced-motion-safe hover rotation on slot redraw icons
- [X] T031 [P] [US3] Replace `.dialog-zoom-cue` with discreet bottom-right `.dialog-zoom-badge` and style compact centered icon-only `.dialog-footer` navigation (`44×44px` desktop, `45×45px` mobile) in `src/styles/dialog.css`
- [X] T032 [P] [US3] Style compact centered icon-only `.lightbox-footer` navigation buttons (`44×44px` desktop, `45×45px` mobile) without stretched full-width mobile grids in `src/styles/lightbox.css`

### Tests for User Story 3

- [X] T033 [P] [US3] Update `tests/integration/table-ritual.test.tsx` to assert symmetrical icon-only tabletop slot buttons (`move-card-left`, `redraw-card`, `move-card-right`) render SVG icons with zero visible text and localized `aria-label` + `title` tooltips in IT and EN
- [X] T034 [P] [US3] Update `tests/integration/card-artwork-zoom.test.tsx` to assert corner `.dialog-zoom-badge` renders `<svg>` with zero `"Ingrandisci"` / `"Full view"` text, zoom trigger exposes localized `aria-label` + `title`, and both CardDetailDialog and CardArtworkLightbox navigation buttons render icon-only chevrons with localized tooltips and keyboard ArrowLeft/ArrowRight stepping

**Checkpoint**: All tabletop micro-controls, corner zoom badge, and overlay navigation controls follow one cohesive icon-first vector design.

---

## Phase 6: User Story 4 - Accessible, Responsive & Bilingual Ergonomics Without Visual Clutter (Priority: P3)

**Goal**: Verify WCAG AA compliance, bilingual live-switching of tooltips/accessible names, keyboard focus/Escape contracts, retained domain-control labels (FR-012), `>=44×44px` mobile touch targets, and zero horizontal overflow across `320px`, `390px`, `768px`, and `1440px` viewports (FR-011, FR-012, FR-013).

**Independent Test**: Run `axe-core` integration tests and multi-viewport Playwright E2E tests covering IT↔EN switching, all 6 icon-only `X` controls, zero removed text labels, retained domain labels, mobile touch targets (`>=44×44px`), and zero horizontal overflow.

### Tests for User Story 4

- [X] T035 [P] [US4] Expand `tests/integration/accessibility.test.tsx` to verify zero `axe-core` WCAG AA violations across empty table, populated spread with slot toolbars, card detail dialog, artwork lightbox, copy fallback dialog, icebreaker spotlight, and presentation mode, and assert every icon-only button has a non-empty accessible name and `title`
- [X] T036 [P] [US4] Expand `tests/integration/locale-and-copy.test.tsx` to verify live IT ↔ EN switching updates every icon-only button's `aria-label` and `title` tooltip while preserving retained labeled domain controls (quick-deal counts, deal face-down switch, reveal all, random icebreaker, spotlight actions, detail redraw button, select all)
- [X] T037 [US4] Update and expand `tests/e2e/bookclub-tarot.spec.ts` to assert zero removed instructional labels (`"Tocca per pescare"`, `"Tap to draw"`, `"Stesa completa"`, `"Spread full"`, `"Apri spunti"`, `"View hints"`, `"Rivela"`, `"Reveal"`, `"Ingrandisci"`, `"Full view"`, tabletop `"Ripesca"`/`"Redraw"`), all 6 unified icon-only `X` close/dismiss buttons, compact icon-only overlay navigation, `>=44×44px` mobile touch targets (`390×844` and `320×667`), zero horizontal overflow across all viewports (`1440×900`, `768×1024`, `390×844`, `320×667`), and zero `@axe-core/playwright` violations

---

## Phase 7: Polish & Full Verification Gate

**Purpose**: Final formatting, linting, static typecheck, build, and end-to-end validation per Constitution Principles I & II and `quickstart.md`.

- [X] T038 Format all modified files with Prettier (`npm run format`) and verify zero unused CSS selectors or dead i18n keys across `src/`
- [X] T039 Run full automated verification suite (`npm run verify`) and multi-viewport E2E suite (`npm run test:e2e`), resolving any warnings or failures before convergence check

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Starts immediately (`T001`).
- **Phase 2 (Foundational)**: Depends on Phase 1; creates `UiIcons.tsx` (`T002`, `T003`) required by US2 and US3.
- **Phase 3 (US1 - P1)**: Independent of `UiIcons.tsx` except clean sequencing; delivers immediate MVP decluttered reading table (`T004`–`T014`).
- **Phase 4 (US2 - P1)**: Depends on `T002` (`CloseIcon`); unifies all 6 close/dismiss controls (`T015`–`T025`).
- **Phase 5 (US3 - P2)**: Depends on `T002` (`RedrawIcon`, `ArrowLeftIcon`, `ArrowRightIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ExpandIcon`); streamlines slot toolbars, artwork zoom badge, and overlay nav (`T026`–`T034`).
- **Phase 6 (US4 - P3)**: Depends on US1–US3 completion to validate end-to-end accessibility, bilingual tooltips, and multi-viewport ergonomics (`T035`–`T037`).
- **Phase 7 (Polish)**: Final formatting and full verification gate (`T038`, `T039`).

### Parallel Opportunities

- Within **US1**: `T004`, `T005`, `T006`, `T007` (component edits) and `T009`, `T010`, `T011` (stylesheet edits) target distinct files and run in parallel.
- Within **US2**: `T015`–`T020` (all 6 component close buttons) and `T022`–`T023` (stylesheets) target distinct files and run in parallel.
- Within **US3**: `T026`–`T028` (components) and `T030`–`T032` (stylesheets) target distinct files and run in parallel.
- Within **US4**: `T035` and `T036` run in parallel before `T037` E2E verification.

## Implementation Strategy

1. **MVP First**: Complete Phases 1–3 (`T001`–`T014`) to remove repetitive draw/open/reveal cues from the tabletop immediately.
2. **Unified `X` Close Controls**: Complete Phase 4 (`T015`–`T025`) so every dialog, spotlight, mode bar, and notice uses one consistent icon-only `X`.
3. **Complete Icon-First Polish**: Complete Phase 5 (`T026`–`T034`) for tabletop redraw, corner zoom badge, and compact overlay navigation.
4. **Full Accessibility & E2E Sign-Off**: Complete Phases 6–7 (`T035`–`T039`) with zero warnings and 100% green `npm run verify` + `npm run test:e2e`.
