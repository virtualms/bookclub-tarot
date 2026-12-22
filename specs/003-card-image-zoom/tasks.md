# Tasks: Full-Artwork Card Zoom in Detail View

**Input**: Design documents from `/specs/003-card-image-zoom/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/lightbox-contract.md`, `quickstart.md`

**Tests**: Included per Bookclub Tarot Constitution Principle II (NON-NEGOTIABLE) and `spec.md` (`SC-001`–`SC-004`).

**Organization**: Tasks are grouped by user story (`US1`–`US3`) in priority order so each story can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`) — omitted in Setup, Foundational, and Polish phases
- Exact file paths are specified in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Extend shared localization copy, motion presets, and modal dialog primitive (zero new runtime dependencies).

- [X] T001 [P] Add Italian and English lightbox copy entries in `src/data/i18n.ts` enforcing `data-model.md` (`UiDictionary.zoomArtworkCue`, `UiDictionary.zoomArtworkAria`, `UiDictionary.lightboxCloseAria`, `UiDictionary.lightboxArtworkClickAria`, `UiDictionary.lightboxBrokenFallback`, `UiDictionary.announceZoomOpened`)
- [X] T002 [P] Add lightbox entrance and directional artwork transition presets (`LIGHTBOX_SURFACE_VARIANTS`, `getLightboxArtworkVariants`) in `src/motion/presets.ts`
- [X] T003 [P] Extend `ModalDialog` in `src/components/ModalDialog.tsx` to support `variant?: 'default' | 'compact' | 'lightbox'` (`tarot-dialog--lightbox` class) per `contracts/lightbox-contract.md`

**Checkpoint**: Shared localization, motion presets, and lightbox dialog variant are ready.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Add transient zoom state and lifecycle cleanup to the reading session hook before wiring UI components.

**⚠️ CRITICAL**: User story wiring depends on `isArtworkZoomed`, `openArtworkZoom`, and `closeArtworkZoom`.

- [X] T004 Extend `useReadingSession` in `src/hooks/useReadingSession.ts` with transient zoom state and `openArtworkZoom` / `closeArtworkZoom` actions enforcing `data-model.md` (`ArtworkZoomState.isArtworkZoomed`), ensuring `CLOSE_DETAIL` and `RESET` always clear `isArtworkZoomed` to `false`

**Checkpoint**: Foundation ready — user story implementation can proceed.

---

## Phase 3: User Story 1 - Open and Dismiss Full-Artwork Card View on Click (Priority: P1) 🎯 MVP

**Goal**: Enable one-click (and keyboard) opening of an unobstructed, full-artwork lightbox from inside `<CardDetailDialog>` and clean single-layer dismissal returning focus to the artwork trigger.

**Independent Test**: Open any drawn card's detail view, click/activate `[data-action="zoom-artwork"]`, confirm the full uncropped artwork opens with zero frame/text overlays covering it, and dismiss via close button, backdrop click, artwork click, and `Escape` — verifying `<CardDetailDialog>` stays open underneath and focus returns to `[data-action="zoom-artwork"]`.

- [X] T005 [P] [US1] Upgrade the card artwork container in `src/components/CardDetailDialog.tsx` to an interactive `[data-action="zoom-artwork"]` trigger button with forwarded `artworkTriggerRef` and localized `.dialog-zoom-cue` pill per `contracts/lightbox-contract.md`
- [X] T006 [P] [US1] Add interactive artwork trigger hover/focus elevation, `cursor: zoom-in`, high-contrast `.dialog-zoom-cue` badge, and reduced-motion rules in `src/styles/dialog.css`
- [X] T007 [P] [US1] Create `CardArtworkLightbox` component in `src/components/CardArtworkLightbox.tsx` using sibling `<ModalDialog variant="lightbox">` with uncropped `.lightbox-artwork-img` (zero `ArtNouveauFrameSvg` or text overlays), close button auto-focus on open, backdrop/artwork/Escape dismissal, and broken-image fallback panel per `contracts/lightbox-contract.md`
- [X] T008 [P] [US1] Create full-viewport lightbox layout and unobstructed `object-fit: contain` artwork styles in `src/styles/lightbox.css` and import `./styles/lightbox.css` in `src/main.tsx`
- [X] T009 [US1] Wire `artworkTriggerRef`, `isArtworkZoomed`, `openArtworkZoom`, `closeArtworkZoom`, focus restoration to `[data-action="zoom-artwork"]`, and sibling `<CardArtworkLightbox />` in `src/App.tsx`
- [X] T010 [US1] Create React Testing Library integration tests in `tests/integration/card-artwork-zoom.test.tsx` covering one-click/keyboard open, unobstructed artwork rendering, all 4 dismissal paths (close button, backdrop click, artwork click, Escape layering leaving detail open), focus restoration, and broken-image fallback

**Checkpoint**: User Story 1 (MVP) is functional and independently tested.

---

## Phase 4: User Story 2 - Navigate Drawn Cards & Bilingual Clarity in Enlarged View (Priority: P2)

**Goal**: Allow users in multi-card spreads to step Previous/Next (`←`/`→` or buttons) directly inside the lightbox with synchronized detail view and full Italian/English localization.

**Independent Test**: Deal 3 cards, open card 1 detail, enlarge artwork, step forward/backward via buttons and `ArrowRight`/`ArrowLeft`, close lightbox to verify the underlying detail view displays the last inspected card, confirm 1-card spreads omit Prev/Next controls, and verify IT/EN localized copy.

- [X] T011 [US2] Wire multi-card Previous/Next navigation controls (`[data-action="lightbox-prev-card"]`, `[data-action="lightbox-next-card"]`, omitted when `drawn.length <= 1`), spread position badge, and `ArrowLeft`/`ArrowRight` stepping synchronized with `stepDetail` in `src/components/CardArtworkLightbox.tsx` and `src/App.tsx`
- [X] T012 [US2] Add multi-card lightbox stepping, detail-view synchronization, single-card nav omission, and live Italian/English localization assertions to `tests/integration/card-artwork-zoom.test.tsx`

**Checkpoint**: User Stories 1 and 2 work seamlessly together and are independently verified.

---

## Phase 5: User Story 3 - Responsive Fit, Visual Craft & Accessibility (Priority: P2)

**Goal**: Guarantee 100% viewport-bounded artwork fit across desktop, tablet, mobile, compact 320px, and short-landscape viewports with `>= 44px` touch targets, reduced-motion compliance, and zero WCAG AA violations.

**Independent Test**: Verify via `axe-core`, RTL reduced-motion tests, and Playwright E2E across all viewports (including `667×375` short landscape) that the enlarged artwork fits completely inside viewport bounds, opens in `< 150ms`, meets touch target minimums, and passes WCAG AA checks.

- [X] T013 [P] [US3] Refine responsive mobile, compact 320px, and short-landscape viewport rules (`>= 45px` touch targets, zero overflow, `prefers-reduced-motion` rules) in `src/styles/lightbox.css`
- [X] T014 [P] [US3] Add `axe-core` WCAG AA check with open `<CardArtworkLightbox>` in `tests/integration/accessibility.test.tsx` and `prefers-reduced-motion: reduce` zoom test in `tests/integration/card-artwork-zoom.test.tsx`
- [X] T015 [US3] Extend Playwright E2E suite in `tests/e2e/bookclub-tarot.spec.ts` to verify `< 150ms` lightbox open latency, 100% viewport-bounded artwork fit across `desktop`, `tablet`, `mobile`, `mobile-compact`, and short landscape (`667×375`), `>= 44px` mobile touch targets, Escape layering, multi-card stepping sync, and zero `@axe-core/playwright` violations

**Checkpoint**: All 3 user stories pass responsive, visual, motion, and WCAG AA accessibility verification.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final formatting and complete end-to-end quickstart validation.

- [X] T016 Run `npm run format`, `npm run verify`, and `npm run test:e2e` per `specs/003-card-image-zoom/quickstart.md`, confirming zero Prettier, ESLint, Stylelint, or TypeScript warnings and 100% passing unit, integration, E2E, and WCAG AA tests

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — `T001`, `T002`, `T003` run in parallel.
- **Phase 2 (Foundational)**: `T004` depends on `T001` (`announceZoomOpened` in `i18n.ts`).
- **Phase 3 (US1 — MVP)**: `T005`, `T006`, `T007`, `T008` run in parallel after Phase 1/2; `T009` wires `App.tsx`; `T010` tests US1.
- **Phase 4 (US2)**: `T011` builds on `T007`/`T009`; `T012` verifies US2.
- **Phase 5 (US3)**: `T013` and `T014` run in parallel after US1/US2; `T015` runs full Playwright verification.
- **Phase 6 (Polish)**: `T016` runs after all previous phases complete.

### Parallel Example: User Story 1

```bash
# Implement US1 components and styles in parallel:
Task: "T005 [P] [US1] Upgrade card artwork trigger in src/components/CardDetailDialog.tsx"
Task: "T006 [P] [US1] Add interactive trigger styles in src/styles/dialog.css"
Task: "T007 [P] [US1] Create CardArtworkLightbox in src/components/CardArtworkLightbox.tsx"
Task: "T008 [P] [US1] Create src/styles/lightbox.css and import in src/main.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Phase 1 (`T001`–`T003`) and Phase 2 (`T004`).
2. Complete Phase 3 (`T005`–`T010`) for one-click full-artwork zoom, uncropped display, clean dismissal layering, focus restore, and broken-image fallback.

### Incremental Polish (US2 → US3 → Final Verification)

3. Complete Phase 4 (`T011`–`T012`) for multi-card Prev/Next stepping and bilingual verification.
4. Complete Phase 5 (`T013`–`T015`) for responsive mobile/landscape fit, reduced motion, `axe-core`, and Playwright E2E across all viewports.
5. Complete Phase 6 (`T016`) for final formatting and full verification gate.
