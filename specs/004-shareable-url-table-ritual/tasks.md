# Tasks: Shareable Reading Link & Tactile Table Ritual

**Input**: Design documents from `/specs/004-shareable-url-table-ritual/`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/share-url-contract.md](./contracts/share-url-contract.md), [contracts/table-ritual-contract.md](./contracts/table-ritual-contract.md), [quickstart.md](./quickstart.md)

**Tests**: Required per Constitution Principle II (Comprehensive Testing Discipline — NON-NEGOTIABLE): unit, integration, accessibility (`vitest-axe`), and cross-viewport Playwright E2E tests are included across every user story.

**Organization**: Tasks are grouped by user story in priority order (P1 → P6) so each story is independently implementable, testable, and demonstrable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`..`[US6]`) for story phases only
- All tasks include exact repository file paths

---

## Phase 1: Setup (Shared Copy & Motion Primitives)

**Purpose**: Establish centralized bilingual IT/EN copy and GPU-composited motion tokens needed across all user stories (zero new npm dependencies).

- [X] T001 Add bilingual IT/EN dictionary keys (`UiDictionary` and `UI_COPY`) for shareable links, interactive empty slots, face-down toggle & reveal cues, single-card redraw, card reorder controls, invalid-link recovery notices, and screen-reader announcements in `src/data/i18n.ts`
- [X] T002 [P] Add centralized GPU-composited motion presets (`CARD_DEAL_FACE_DOWN_INITIAL`, `CARD_FACE_DOWN_ANIMATE`, `getCardRevealTransition`, and `< 600 ms` `DECK_SHUFFLE_KEYFRAMES`) in `src/motion/presets.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core domain types and backward-compatible session persistence required by all user stories.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T003 Extend domain types for `DrawnSlot.position`, `DrawnSlot.cardId`, `DrawnSlot.modifierId`, `DrawnSlot.revealed`, `ReadingState.locale`, `ReadingState.drawn`, `ReadingState.remainingPool`, `ReadingState.discardedPool`, `ReadingState.dealFaceDown`, `ReadingState.activeCardIndex`, `ReadingState.copyStatus`, and `PersistedReadingV1.version`, `PersistedReadingV1.locale`, `PersistedReadingV1.drawnCardIds`, `PersistedReadingV1.modifiers`, `PersistedReadingV1.revealed`, `PersistedReadingV1.dealFaceDown` per `data-model.md` in `src/domain/types.ts`
- [X] T004 Update `RestoredReadingInput`, `createInitialReadingState`, `drawNextCard`, and `resetReading` to initialize and maintain `DrawnSlot.revealed`, `ReadingState.dealFaceDown`, and `ReadingState.discardedPool` per `data-model.md` in `src/domain/reading.ts`
- [X] T005 [P] Extend `loadReadingSession` and `saveReadingSession` to persist and backward-compatibly default `PersistedReadingV1.revealed` and `PersistedReadingV1.dealFaceDown` alongside `PersistedReadingV1.version`, `PersistedReadingV1.locale`, `PersistedReadingV1.drawnCardIds`, and `PersistedReadingV1.modifiers` per `data-model.md` in `src/storage/session-storage.ts`
- [X] T006 [P] Update and extend unit tests covering legacy `PersistedReadingV1` loading and `PersistedReadingV1.revealed` / `PersistedReadingV1.dealFaceDown` persistence in `tests/unit/session-storage.test.ts`

**Checkpoint**: Foundation ready — user stories can now proceed in priority order or in parallel.

---

## Phase 3: User Story 1 - Share & Reopen an Exact Reading via Link (Priority: P1) 🎯 MVP

**Goal**: Allow any reader to copy a compact self-contained shareable link for the active reading and let any recipient reopen the exact spread (order, modifiers, reveal states, language) cleanly without backend services or browser history pollution.

**Independent Test**: Draw a multi-card spread with modifiers, copy the shareable link (and verify fallback dialog when clipboard is blocked), reopen that link in a fresh or pre-populated session, edit the reading and verify `replaceState` clears the stale hash so reload preserves edits, and verify malformed links recover cleanly with a notice.

### Tests for User Story 1

- [X] T007 [P] [US1] Add unit tests for `encodeShareHash`, `buildShareUrl`, and `decodeShareHash` covering 1–5 card round-trips, locales, modifiers, concealed flags, and malformed/duplicate/>5-card/wrong-version recovery in `tests/unit/share-url.test.ts`

### Implementation for User Story 1

- [X] T008 [P] [US1] Implement pure URL codec (`SHARE_HASH_PREFIX`, `SHARE_FORMAT_VERSION`, `encodeShareHash`, `buildShareUrl`, `decodeShareHash`) returning `ShareDecodeResult.kind`, `ShareDecodeResult.payload`, and `ShareDecodeResult.reason` per `data-model.md` and `contracts/share-url-contract.md` in `src/domain/share-url.ts`
- [X] T009 [P] [US1] Generalize `CopyFallbackDialog` with optional `title` and `hint` props so it serves both Discussion Guide and Share Link manual-copy fallbacks in `src/components/CopyFallbackDialog.tsx`
- [X] T010 [US1] Wire incoming `shareHash` hydration (precedence over `localStorage`), `history.replaceState` hash cleanup on user edits, `shareSpread`, `closeShareFallback`, `dismissShareNotice`, and `SessionReducerState.shareStatus`, `SessionReducerState.shareNotice`, `SessionReducerState.announcement`, `SessionReducerState.isArtworkZoomed`, `SessionReducerState.detailNavDirection` per `data-model.md` in `src/hooks/useReadingSession.ts`
- [X] T011 [US1] Add Share Spread button (`[data-action="share-spread"]`), share copied banner (`[data-testid="share-status-banner"]`), invalid-link warning notice (`[data-testid="share-invalid-notice"]`), and share fallback modal focus management per `contracts/table-ritual-contract.md` in `src/components/DeckAltar.tsx`, `src/App.tsx`, and `src/styles/layout.css`
- [X] T012 [US1] Add integration tests for share link copy, blocked-clipboard manual fallback, incoming link precedence over `localStorage`, edit-clears-hash via `replaceState` (without `pushState`), and malformed link recovery notice in `tests/integration/shareable-url.test.tsx`

**Checkpoint**: User Story 1 (MVP) is complete and independently verifiable.

---

## Phase 4: User Story 2 - Draw Directly from Empty Spread Slots (Priority: P2)

**Goal**: Turn passive empty spread slots (`01`–`05`) into inviting interactive triggers that draw the next sequential card on click or keyboard activation.

**Independent Test**: Start with an empty or partial table, click or press Enter/Space on any empty slot, and verify cards fill sequentially `01`..`05` until no empty slots remain.

### Implementation & Tests for User Story 2

- [X] T013 [US2] Upgrade empty slot placeholders to accessible buttons (`[data-action="draw-from-slot"]`) and wire `onDrawOne` through `src/components/SpreadSlot.tsx`, `src/components/SpreadGrid.tsx`, and `src/App.tsx` per `contracts/table-ritual-contract.md`
- [X] T014 [P] [US2] Style interactive `.empty-slot-btn` hover, focus-visible, active, reduced-motion, and `>= 44×44 px` mobile touch states in `src/styles/layout.css`
- [X] T015 [US2] Add integration tests verifying pointer click and keyboard activation on empty slots fill `01`–`05` sequentially in `tests/integration/table-ritual.test.tsx`

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Concealed Deal & Progressive One-by-One Reveal (Priority: P3)

**Goal**: Provide an optional "Deal face-down" toggle so cards land concealed on the table and can be flipped face-up one by one or via "Reveal All", with zero spoilers in screen-reader labels, detail stepping, or copied discussion guides.

**Independent Test**: Enable "Deal face-down", deal 3 cards, confirm all 3 are concealed with spoiler-free ARIA labels and Copy Guide disabled, tap one card to flip it and verify only that card exports and opens without Prev/Next nav, then trigger "Reveal All" and verify full reveal.

### Implementation & Tests for User Story 3

- [X] T016 [US3] Implement `setDealFaceDown`, `revealCard`, `revealAllCards`, and spoiler-safe `openCardDetail` / `stepCardDetail` enforcing `DrawnSlot.revealed`, `ReadingState.dealFaceDown`, and `ReadingState.activeCardIndex` per `data-model.md` and `contracts/table-ritual-contract.md` in `src/domain/reading.ts`
- [X] T017 [P] [US3] Filter `formatDiscussionGuide` to include only slots where `DrawnSlot.revealed` is `true` per `data-model.md` in `src/domain/discussion-guide.ts`
- [X] T018 [P] [US3] Add unit tests for `setDealFaceDown`, `revealCard`, `revealAllCards`, spoiler-safe `openCardDetail` / `stepCardDetail`, and spoiler-free `formatDiscussionGuide` in `tests/unit/reading.test.ts` and `tests/unit/discussion-guide.test.ts`
- [X] T019 [US3] Wire `toggleDealFaceDown`, `revealCard`, `revealAll`, and `SessionReducerState.dealBatch` / `SessionReducerState.revealBatch` per `data-model.md` in `src/hooks/useReadingSession.ts`
- [X] T020 [US3] Implement 3D face-down landing/flip motion, back-face reveal cue, and spoiler-free concealed button (`[data-action="reveal-card"]`, hiding `CardModifierBar` until revealed) in `src/components/TarotCard.tsx`, `src/components/SpreadSlot.tsx`, and `src/styles/card.css`
- [X] T021 [US3] Add "Deal face-down" switch (`[data-action="toggle-face-down"]`), "Reveal All" button (`[data-action="reveal-all"]`), revealed-only Copy Guide disablement, and revealed-only Prev/Next nav in `src/components/DeckAltar.tsx`, `src/components/CardDetailDialog.tsx`, `src/components/CardArtworkLightbox.tsx`, `src/App.tsx`, and `src/styles/layout.css`
- [X] T022 [US3] Add integration tests for concealed deal, single-card flip reveal, Reveal All cascade, zero spoilers in guide export & detail navigation, and default face-up preservation in `tests/integration/table-ritual.test.tsx`

**Checkpoint**: User Stories 1, 2, and 3 all work independently and together (including sharing concealed spreads via US1).

---

## Phase 6: User Story 4 - Replace a Single Card ("Redraw / Mulligan") (Priority: P4)

**Goal**: Let readers swap any single revealed card for a fresh card from the remaining deck (from either the slot bar or `CardDetailDialog`) without resetting the spread, preserving that slot's narrative modifier and auto-recycling discarded cards so redraw never dead-ends.

**Independent Test**: Draw a spread, attach a modifier to a revealed card, trigger Redraw from the slot and again from inside `CardDetailDialog`, and verify only that slot updates to a new card not on the table while keeping its modifier and keeping the detail dialog open.

### Implementation & Tests for User Story 4

- [X] T023 [US4] Implement `redrawCard` in `src/domain/reading.ts` using `ReadingState.remainingPool` and `ReadingState.discardedPool` auto-recycling while preserving `DrawnSlot.position`, `DrawnSlot.modifierId`, and `DrawnSlot.revealed` per `data-model.md` and `contracts/table-ritual-contract.md`
- [X] T024 [P] [US4] Add unit tests for `redrawCard` covering modifier preservation, unrevealed rejection, non-immediate-repeat, and `discardedPool` recycling across 20+ redraws in `tests/unit/reading.test.ts`
- [X] T025 [US4] Wire `redrawCard` in `src/hooks/useReadingSession.ts` (refreshing `dealBatch`, clearing `shareStatus`/hash, announcing replacement) and pass `onRedrawCard` through `src/App.tsx` and `src/components/SpreadGrid.tsx`
- [X] T026 [US4] Add single-card Redraw buttons on revealed slots (`[data-action="redraw-card"]`) and inside `CardDetailDialog` (`[data-action="redraw-detail-card"]`) with `>= 44×44 px` mobile touch styling in `src/components/SpreadSlot.tsx`, `src/components/CardDetailDialog.tsx`, `src/styles/layout.css`, and `src/styles/dialog.css`
- [X] T027 [US4] Add integration tests for slot redraw, in-dialog redraw keeping focus & open state, modifier preservation, and hiding redraw on face-down cards in `tests/integration/table-ritual.test.tsx`

**Checkpoint**: User Story 4 is independently functional and tested.

---

## Phase 7: User Story 5 - Reorder Drawn Cards Across Slots (Priority: P5)

**Goal**: Enable rearranging drawn cards across slots `01`–`05` via both native HTML5 Drag-and-Drop and accessible `←`/`→` move controls so the group can shape the spread's narrative arc.

**Independent Test**: Draw 3 cards (including modifiers and/or a face-down card), reorder via move buttons and drag-and-drop, and confirm card, modifier, and reveal state travel together while slot numbers `01`–`03`, detail stepping, guide export, and share URL all reflect the new sequence.

### Implementation & Tests for User Story 5

- [X] T028 [US5] Implement `reorderCards` in `src/domain/reading.ts` maintaining contiguous `DrawnSlot.position`, preserving `DrawnSlot.modifierId` and `DrawnSlot.revealed` on moved slots, and keeping `ReadingState.activeCardIndex` synchronized per `data-model.md`
- [X] T029 [P] [US5] Add unit tests for `reorderCards` covering adjacent moves, non-adjacent drag moves, boundary no-ops, modifier & reveal preservation, and active detail index tracking in `tests/unit/reading.test.ts`
- [X] T030 [US5] Wire `reorderCard` in `src/hooks/useReadingSession.ts` (with bilingual position announcement) and connect `onReorderCard` through `src/App.tsx` and `src/components/SpreadGrid.tsx`
- [X] T031 [US5] Implement native HTML5 Drag-and-Drop (`draggable`, drop-target highlight, safe outside-drop cancellation) and accessible `←`/`→` move buttons (`[data-action="move-card-left"]`, `[data-action="move-card-right"]`) with focus continuity and `>= 44×44 px` mobile touch targets in `src/components/SpreadGrid.tsx`, `src/components/SpreadSlot.tsx`, and `src/styles/layout.css`
- [X] T032 [US5] Add integration tests for move-left/move-right buttons, drag-and-drop reordering, edge disablement, 1-card control hiding, and synchronized detail/guide/share-URL order in `tests/integration/table-ritual.test.tsx`

**Checkpoint**: User Story 5 is independently functional and tested.

---

## Phase 8: User Story 6 - Tactile Deck Shuffle Feedback on New Reading (Priority: P6)

**Goal**: Give unmistakable, non-blocking `< 600 ms` visual shuffle choreography on the deck pile whenever "New Reading" is clicked, respecting `prefers-reduced-motion`.

**Independent Test**: Draw cards, click "New Reading", verify shuffle animation triggers on the deck stack, immediately click Draw mid-shuffle and verify the card deals without delay, and verify reduced-motion mode suppresses lateral/rotational movement.

### Implementation & Tests for User Story 6

- [X] T033 [US6] Track `SessionReducerState.shuffleVersion` (per `data-model.md`, incremented on `RESET`) in `src/hooks/useReadingSession.ts` and pass `shuffleVersion` from `src/App.tsx` to `src/components/DeckAltar.tsx`
- [X] T034 [US6] Render decorative GPU-composited deck shuffle layers on `.deck-stack-btn` driven by `shuffleVersion` (`< 600 ms`, non-blocking, reduced-motion safe) in `src/components/DeckAltar.tsx` and `src/styles/layout.css`
- [X] T035 [US6] Add integration tests verifying shuffle version trigger on New Reading, immediate non-blocking draw mid-shuffle, and reduced-motion behavior in `tests/integration/table-ritual.test.tsx`

**Checkpoint**: All 6 user stories are complete and independently verified.

---

## Phase 9: Polish, Accessibility & End-to-End Verification

**Purpose**: Cross-cutting accessibility audits, cross-viewport Playwright E2E coverage, and full static/build verification.

- [X] T036 [P] Extend `tests/integration/accessibility.test.tsx` with `vitest-axe` audits for interactive empty slots, face-down toggle & concealed cards, slot action bars (`←`/`↻`/`→`), share confirmation/warning banners, and share fallback dialog in IT and EN
- [X] T037 [P] Extend `tests/e2e/bookclub-tarot.spec.ts` with Playwright E2E flows across `desktop`, `tablet`, `mobile`, and `mobile-compact` covering shareable URL round-trip & invalid-link recovery, empty-slot draw, face-down & progressive reveal, single-card redraw, card reorder, `>= 44×44 px` mobile touch targets, zero horizontal overflow, and `@axe-core/playwright` WCAG AA audit
- [X] T038 Run `npm run format && npm run verify && npm run test:e2e` and verify all scenarios in `specs/004-shareable-url-table-ritual/quickstart.md` pass with zero errors and zero warnings

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — starts immediately (`T001`, `T002` in parallel).
- **Phase 2 (Foundational)**: Depends on Phase 1 (`T003` → `T004`; `T005` & `T006` in parallel after `T003`). **Blocks all user stories.**
- **Phases 3–8 (User Stories US1–US6)**: All depend on Phase 2 completion. Recommended sequential execution order follows spec priority (`US1 → US2 → US3 → US4 → US5 → US6`) because several stories touch shared UI surfaces (`DeckAltar.tsx`, `SpreadSlot.tsx`, `useReadingSession.ts`, `layout.css`), while domain + unit test tasks within each story run in parallel.
- **Phase 9 (Polish & E2E)**: Depends on completion of all desired user stories (`T036` and `T037` in parallel → `T038`).

### Parallel Opportunities

- **Phase 1**: `T001` (`i18n.ts`) and `T002` (`presets.ts`) run in parallel.
- **Phase 2**: `T004` (`reading.ts`), `T005` (`session-storage.ts`), and `T006` (`session-storage.test.ts`) run in parallel after `T003` (`types.ts`).
- **US1**: `T007` (`share-url.test.ts`), `T008` (`share-url.ts`), and `T009` (`CopyFallbackDialog.tsx`) run in parallel.
- **US3**: `T016` (`reading.ts`), `T017` (`discussion-guide.ts`), and `T018` (unit tests) can be prepared concurrently before hook/UI wiring.
- **US4 / US5**: Domain unit tests (`T024`, `T029`) pair directly with pure domain implementations (`T023`, `T028`).
- **Phase 9**: `T036` (RTL axe tests) and `T037` (Playwright E2E tests) run in parallel before final `T038`.

### Parallel Example: User Story 1

```text
Parallel batch 1 (US1):
  - T007 [P] [US1] Unit tests in tests/unit/share-url.test.ts
  - T008 [P] [US1] Pure URL codec in src/domain/share-url.ts
  - T009 [P] [US1] Generalized modal in src/components/CopyFallbackDialog.tsx
Then sequential integration:
  - T010 [US1] Hook hydration & replaceState in src/hooks/useReadingSession.ts
  - T011 [US1] UI buttons & banners in DeckAltar.tsx, App.tsx, layout.css
  - T012 [US1] Integration tests in tests/integration/shareable-url.test.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) + Phase 2 (Foundational).
2. Complete Phase 3 (US1 — Shareable Reading Link).
3. Validate US1 independently with `tests/unit/share-url.test.ts` and `tests/integration/shareable-url.test.tsx`.

### Full Incremental Delivery

1. Phase 1 + Phase 2 → Foundation ready.
2. Phase 3 (US1) → Shareable Reading Links working end-to-end.
3. Phase 4 (US2) → Interactive empty slots working.
4. Phase 5 (US3) → Concealed deal & progressive reveal working (automatically shareable via US1).
5. Phase 6 (US4) → Single-card redraw (slot + detail dialog) working.
6. Phase 7 (US5) → Reorder cards (DnD + accessible move buttons) working.
7. Phase 8 (US6) → Non-blocking tactile deck shuffle working.
8. Phase 9 → Full axe + cross-viewport Playwright E2E + `npm run verify && npm run test:e2e`.

---

## Phase 10: Convergence

- [X] T039 CRITICAL: Add a `HYDRATE_FROM_SHARE` reducer action and `window` `hashchange` listener in `src/hooks/useReadingSession.ts` (plus a same-tab `hashchange` integration test in `tests/integration/shareable-url.test.tsx`) so navigating to a valid, partial, or invalid `#r=...` link in an already-open tab immediately hydrates/recovers the reading and passes all 20 Playwright E2E tests per FR-003, FR-005, Constitution II (partial)
- [X] T040 Add an explicit `prefers-reduced-motion: reduce` test case for New Reading deck shuffle behavior in `tests/integration/table-ritual.test.tsx` and re-run `npm run verify && npm run test:e2e` to confirm zero warnings and 100% passing suites per US6/AC3, SC-005, T035 (partial)
