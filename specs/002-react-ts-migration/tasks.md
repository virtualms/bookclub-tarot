# Tasks: Interactive Component Migration & Automated Master Build

**Input**: Design documents from `/specs/002-react-ts-migration/`  
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/component-contracts.md`, `contracts/ci-workflow-contract.md`, `quickstart.md`

**Tests**: Included per Bookclub Tarot Constitution Principle II (NON-NEGOTIABLE) and `spec.md` (`FR-011`, `SC-001`, `SC-002`).

**Organization**: Tasks are grouped by user story (`US1`–`US4`) in priority order so each story can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`, `[US4]`) — omitted in Setup, Foundational, and Polish phases
- Exact file paths are specified in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install React 19, Motion, React testing/linting packages, and update TypeScript, Vite, Vitest, and ESLint configurations.

- [X] T001 Add `react`, `react-dom`, `motion`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-react`, `@testing-library/react`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` to `package.json` and install dependencies cleanly
- [X] T002 [P] Enable `"jsx": "react-jsx"` while preserving strict TypeScript compiler checks in `tsconfig.json`
- [X] T003 [P] Add `@vitejs/plugin-react` while preserving `base: './'` and static `dist/` build settings in `vite.config.ts`
- [X] T004 [P] Update Vitest test glob patterns to include `.ts` and `.tsx` unit/integration tests in `vitest.config.ts`
- [X] T005 [P] Extend ESLint 9 configuration to lint `**/*.{ts,tsx}` with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` in `eslint.config.js`

**Checkpoint**: React + TypeScript toolchain, strict typecheck, lint, and Vitest configurations are ready.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core reusable utilities, SVG primitives, centralized motion presets, modal dialog wrapper, and session state hook required by all user stories.

**⚠️ CRITICAL**: No user story component work should begin until this phase is complete.

- [X] T006 [P] Extract pure browser clipboard helper `copyTextToClipboard` into `src/utils/clipboard.ts`
- [X] T007 [P] Create typed decorative SVG components `ArtNouveauFrameSvg` in `src/components/artwork/ArtNouveauFrameSvg.tsx` and `CelestialDividerSvg` in `src/components/artwork/CelestialDividerSvg.tsx`
- [X] T008 [P] Create centralized motion tokens and variants (spring curves, card deal/flip, quick-deal stagger interval, hover/tap transforms, dialog content transitions, banner transitions) in `src/motion/presets.ts`
- [X] T009 [P] Implement reusable accessible native `<dialog>` primitive `ModalDialog` (jsdom-safe `showModal()`/`close()`, Escape and backdrop dismissal, `aria-labelledby`, `compact` variant) per `contracts/component-contracts.md` in `src/components/ModalDialog.tsx`
- [X] T010 Implement `useReadingSession` custom hook in `src/hooks/useReadingSession.ts` wrapping pure reducers in `src/domain/reading.ts` and storage in `src/storage/session-storage.ts`, enforcing all state invariants in `data-model.md` (`ReadingState.locale`, `ReadingState.drawn`, `ReadingState.remainingPool`, `ReadingState.activeCardIndex`, `ReadingState.copyStatus`, `PersistedReadingV1.version`, `PersistedReadingV1.locale`, `PersistedReadingV1.drawnCardIds`, `PersistedReadingV1.modifiers`, `CardDealAnimationMeta.dealBatch`, `CardDealAnimationMeta.dealDirection`, `LiveAnnouncement.id`, `LiveAnnouncement.message`, `UiSessionRuntime.reading`, `UiSessionRuntime.dealBatch`, `UiSessionRuntime.detailNavDirection`, `UiSessionRuntime.fallbackGuideText`, `UiSessionRuntime.announcement`)

**Checkpoint**: Foundation ready — user story implementation can now proceed.

---

## Phase 3: User Story 1 - Seamless Feature Parity in the Upgraded Reading Experience (Priority: P1) 🎯 MVP

**Goal**: Deliver the full Bookclub Tarot application in React + TypeScript with 100% functional, visual, bilingual, persistence, copy-guide, and WCAG AA accessibility parity.

**Independent Test**: Render `BookclubTarotApp` and execute the complete reading flow (empty table in Italian, 1–5 quick-deal & incremental draws with strict 5-card limit, optional narrative modifiers, card detail dialog & keyboard navigation with focus restoration, live Italian/English switching, reload persistence, discussion guide copy & fallback, and reading reset) verifying zero regressions and zero `axe-core` violations.

### Implementation for User Story 1

- [X] T011 [P] [US1] Implement `TarotHeader` component (Italian/English `aria-pressed` switcher, brand title, `CelestialDividerSvg`, subtitle) per `contracts/component-contracts.md` in `src/components/TarotHeader.tsx`
- [X] T012 [P] [US1] Implement `DeckAltar` component (interactive deck stack button, `[data-testid="drawn-counter"]`, status hint, primary/secondary action buttons, conditional 1–5 quick-deal presets, copy status banner) per `contracts/component-contracts.md` in `src/components/DeckAltar.tsx`
- [X] T013 [P] [US1] Implement `CardModifierBar` component (localized modifier `<select>` and randomize `✦` button) enforcing `data-model.md` (`NarrativeModifier.id`, `NarrativeModifier.label`, `DrawnSlot.position`, `DrawnSlot.modifierId`) in `src/components/CardModifierBar.tsx`
- [X] T014 [P] [US1] Implement `TarotCard` component (card face/back button keyed by card ID, broken-image resilient artwork, `ArtNouveauFrameSvg`, numeral badge, title plate) enforcing `data-model.md` (`TarotCard.id`, `TarotCard.arcanaNumber`, `TarotCard.numeral`, `TarotCard.imagePath`, `TarotCard.accentTheme`, `TarotCard.title`, `TarotCard.visualDescription`, `DrawnSlot.position`, `DrawnSlot.cardId`) in `src/components/TarotCard.tsx`
- [X] T015 [US1] Implement `SpreadSlot` in `src/components/SpreadSlot.tsx` and `SpreadGrid` in `src/components/SpreadGrid.tsx` (ordered 5-slot spread `<ol>`, slot headers `01`–`05`, empty placeholders, `TarotCard` + `CardModifierBar`, and card button ref registration for focus restoration)
- [X] T016 [P] [US1] Implement `CardDetailDialog` component (enlarged card showcase, keywords, literary commentary, interactive narrative modifier chips + active callout, discussion hints list, Prev/Next footer, `ArrowLeft`/`ArrowRight`/`Escape` keyboard navigation) enforcing `data-model.md` (`TarotCard.keywords`, `TarotCard.literaryDescription`, `TarotCard.discussionHints`, `NarrativeModifier.cue`, `ReadingState.activeCardIndex`) in `src/components/CardDetailDialog.tsx`
- [X] T017 [P] [US1] Implement `CopyFallbackDialog` component (accessible read-only selectable `<textarea>`, Select All & Close buttons, automatic focus/selection on open) per `contracts/component-contracts.md` in `src/components/CopyFallbackDialog.tsx`
- [X] T018 [US1] Implement root `BookclubTarotApp` component in `src/App.tsx` (wrapping `<MotionConfig reducedMotion="user">`, syncing `document.documentElement.lang` and `document.title`, rendering polite `sr-only` live region, wiring `useReadingSession` and focus restoration for both dialogs)
- [X] T019 [US1] Create React 19 entry point in `src/main.tsx`, update entry script to `/src/main.tsx` in `index.html`, and delete superseded imperative UI files (`src/main.ts`, `src/ui/app-controller.ts`, `src/ui/render-table.ts`, `src/ui/render-card.ts`, `src/ui/render-detail-dialog.ts`, `src/ui/clipboard.ts`, `src/artwork/frame.ts`)

### Tests for User Story 1

- [X] T020 [P] [US1] Migrate drawing flow, 5-card limit, quick-deal, card detail navigation, focus restoration, and modifier integration tests to `@testing-library/react` in `tests/integration/reading-flow.test.tsx` and remove `tests/integration/reading-flow.test.ts`
- [X] T021 [P] [US1] Migrate bilingual Italian/English live switching, reload persistence, and discussion-guide copy + fallback integration tests to `@testing-library/react` in `tests/integration/locale-and-copy.test.tsx` and remove `tests/integration/locale-and-copy.test.ts`
- [X] T022 [P] [US1] Migrate automated `axe-core` accessibility tests (empty table, 5-card spread, detail dialog, copy fallback dialog) to `@testing-library/react` in `tests/integration/accessibility.test.tsx` and remove `tests/integration/accessibility.test.ts`

**Checkpoint**: User Story 1 (MVP) is complete — the migrated React + TypeScript application passes all unit, integration, and `axe-core` parity tests.

---

## Phase 4: User Story 2 - Automated Build and Verification on Master Push (Priority: P1)

**Goal**: Ensure every push to `master` (and PR targeting `master`) automatically installs dependencies, runs all quality gates and E2E/accessibility tests, builds and archives the static React + TypeScript bundle (`dist/`), and deploys verified `master` builds to GitHub Pages.

**Independent Test**: Validate `.github/workflows/deploy.yml` against `contracts/ci-workflow-contract.md`, run `npm run verify` and `npm run test:e2e` locally to simulate the exact CI job steps, and confirm `dist/` resolves relative assets cleanly.

- [X] T023 [US2] Update `.github/workflows/deploy.yml` per `contracts/ci-workflow-contract.md` and `data-model.md` (Section 4: `push`/`pull_request` triggers on `master` and `main`, `pages` concurrency with `cancel-in-progress: false`, Node 22 + npm cache, `npm ci`, `npm run verify`, Playwright Chromium + `npm run test:e2e`, `actions/upload-artifact@v4` for `bookclub-tarot-dist`, and non-PR GitHub Pages deploy)
- [X] T024 [P] [US2] Update project documentation to reflect the React + TypeScript + Motion stack, local verification commands, and automated `master` build/deploy workflow in `README.md`
- [X] T025 [US2] Verify local CI parity by running `npm run verify` and `npm run test:e2e` and confirming `dist/index.html` and `dist/.nojekyll` emit valid relative asset paths

**Checkpoint**: Automated `master` autobuild & deployment pipeline and local verification gate are aligned and passing.

---

## Phase 5: User Story 3 - Fluid, Interruptible Animations and Tactile Motion Polish (Priority: P2)

**Goal**: Upgrade card dealing, staggered quick-deal flips, hover/focus micro-interactions, status banners, modifier callouts, and card detail transitions with smooth, interruptible `motion/react` animations that never re-animate existing cards and honor `prefers-reduced-motion`.

**Independent Test**: Verify via component and Playwright E2E tests that drawing a new card or changing a modifier leaves previously drawn cards undisturbed with zero flicker or focus loss, quick-deal staggers are immediately interruptible by clicking any card, detail dialog transitions animate smoothly, and reduced-motion mode suppresses decorative motion.

- [X] T026 [P] [US3] Enhance `TarotCard` in `src/components/TarotCard.tsx` and `src/styles/card.css` with interruptible `motion/react` 3D deal-and-flip choreography, staggered multi-card quick-deal delays driven by `CardDealAnimationMeta.dealBatch` (`data-model.md`), and tactile hover/tap elevation
- [X] T027 [P] [US3] Enhance `DeckAltar` in `src/components/DeckAltar.tsx` with `AnimatePresence` entrance/exit transitions for the quick-deal bar, contextual secondary buttons, and copy confirmation status banner
- [X] T028 [P] [US3] Enhance `CardDetailDialog` in `src/components/CardDetailDialog.tsx`, `ModalDialog` in `src/components/ModalDialog.tsx`, and `src/styles/dialog.css` with smooth dialog surface entrance, directional card-to-card content transitions driven by `CardDealAnimationMeta.dealDirection` (`data-model.md`), and animated active modifier callout transitions
- [X] T029 [US3] Add React integration tests in `tests/integration/motion-and-customization.test.tsx` verifying non-flicker DOM identity on incremental draws and modifier/locale changes, focus continuity, interruptible mid-animation card inspection, and reduced-motion behavior
- [X] T030 [US3] Extend Playwright E2E tests in `tests/e2e/bookclub-tarot.spec.ts` to verify existing-card DOM stability during incremental draws, rapid repeated draw clicks, live locale switching with an open detail dialog, and reduced-motion compliance across desktop, tablet, mobile, and mobile-compact viewports

**Checkpoint**: Fluid, interruptible animations and non-flicker state updates are implemented and verified in both jsdom and real Chromium viewports.

---

## Phase 6: User Story 4 - Modular, Customizable Foundation for Future Capabilities (Priority: P2)

**Goal**: Solidify centralized visual/motion tokens, clean module boundaries, and isolated component testability so future theme, animation, and book-club enhancements require minimal, localized edits.

**Independent Test**: Verify that design tokens and motion presets are centralized without ad-hoc overrides, public interfaces are cleanly documented, and isolated component tests pass using injected dependencies (`storage`, `rng`, `copyFn`) without touching unrelated modules.

- [X] T031 [P] [US4] Audit and refine centralized visual and motion CSS custom properties (removing any leftover imperative-only rules and ensuring consistent token usage) across `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/layout.css`, `src/styles/card.css`, and `src/styles/dialog.css`
- [X] T032 [P] [US4] Document public component props, hook API, and motion customization extension points with concise JSDoc comments in `src/motion/presets.ts`, `src/hooks/useReadingSession.ts`, and `src/App.tsx`
- [X] T033 [US4] Add isolated component customization and dependency-injection tests (verifying `TarotCard`, `CardModifierBar`, motion preset tokens, and `BookclubTarotApp` test doubles) in `tests/integration/motion-and-customization.test.tsx`

**Checkpoint**: Codebase architecture, design tokens, and motion presets provide a clean, documented foundation for future customization.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final formatting, static quality checks, dead-code verification, and full quickstart validation across all stories.

- [X] T034 Format all modified and new files via `npm run format` and confirm zero Prettier, ESLint, Stylelint, or strict TypeScript warnings across `src/`, `tests/`, and root config files
- [X] T035 Execute the complete local validation suite from `specs/002-react-ts-migration/quickstart.md` (`npm run verify` and `npm run test:e2e`), confirming zero `dangerouslySetInnerHTML` usages, zero orphaned legacy files in `src/ui/` or `src/artwork/`, and 100% passing unit, integration, E2E, and WCAG AA accessibility tests

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — starts immediately.
- **Phase 2 (Foundational)**: Depends on Phase 1 completion — BLOCKS all user stories.
- **Phase 3 (US1 — P1 MVP)**: Depends on Phase 2 completion.
- **Phase 4 (US2 — P1)**: Workflow update (`T023`, `T024`) can run right after Phase 1/2, while final CI parity validation (`T025`) runs after Phase 3 (US1) completes.
- **Phase 5 (US3 — P2)**: Depends on Phase 3 (US1) components (`TarotCard`, `DeckAltar`, `CardDetailDialog`, `ModalDialog`).
- **Phase 6 (US4 — P2)**: Depends on Phase 5 (US3) completion so stylesheet/token audit and JSDoc cover final animated components.
- **Phase 7 (Polish)**: Depends on Phases 3–6 completion.

### User Story Dependencies

- **US1 (P1)**: Independent MVP after Foundational (Phase 2).
- **US2 (P1)**: Workflow definition is independent; final end-to-end build verification validates US1's React output.
- **US3 (P2)**: Layers fluid `motion/react` animations onto US1 components without breaking US1 contracts.
- **US4 (P2)**: Consolidates token/motion customization and documentation across US1 + US3 components.

### Parallel Opportunities

- **Setup**: `T002`, `T003`, `T004`, `T005` run in parallel immediately after `T001`.
- **Foundational**: `T006`, `T007`, `T008`, `T009` run in parallel alongside or ahead of `T010`.
- **US1**: Leaf components (`T011`, `T012`, `T013`, `T014`, `T016`, `T017`) run in parallel; integration test migrations (`T020`, `T021`, `T022`) run in parallel once `T018`/`T019` complete.
- **US3**: Motion enhancements across `TarotCard` (`T026`), `DeckAltar` (`T027`), and dialogs (`T028`) run in parallel.
- **US4**: CSS token audit (`T031`) and JSDoc documentation (`T032`) run in parallel.

---

## Parallel Example: User Story 1

```bash
# Implement leaf UI components in parallel:
Task: "T011 [P] [US1] Implement TarotHeader in src/components/TarotHeader.tsx"
Task: "T012 [P] [US1] Implement DeckAltar in src/components/DeckAltar.tsx"
Task: "T013 [P] [US1] Implement CardModifierBar in src/components/CardModifierBar.tsx"
Task: "T014 [P] [US1] Implement TarotCard in src/components/TarotCard.tsx"
Task: "T016 [P] [US1] Implement CardDetailDialog in src/components/CardDetailDialog.tsx"
Task: "T017 [P] [US1] Implement CopyFallbackDialog in src/components/CopyFallbackDialog.tsx"

# Migrate all React integration & accessibility suites in parallel after App.tsx & main.tsx:
Task: "T020 [P] [US1] Migrate reading-flow tests to tests/integration/reading-flow.test.tsx"
Task: "T021 [P] [US1] Migrate locale-and-copy tests to tests/integration/locale-and-copy.test.tsx"
Task: "T022 [P] [US1] Migrate axe-core accessibility tests to tests/integration/accessibility.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 + User Story 2)

1. Complete **Phase 1 (Setup)** and **Phase 2 (Foundational)** to stand up React 19, TypeScript, Vite, ESLint, Vitest, SVG primitives, `ModalDialog`, `presets.ts`, and `useReadingSession`.
2. Complete **Phase 3 (User Story 1)** to deliver a 100% feature-parity React + TypeScript application backed by migrated React Testing Library and `axe-core` tests.
3. Complete **Phase 4 (User Story 2)** to ensure automated build, verification, E2E testing, artifact upload, and GitHub Pages deployment run cleanly on every `master` push.
4. **STOP & VALIDATE**: Confirm `npm run verify` and `npm run test:e2e` pass 100%.

### Incremental Polish (User Story 3 → User Story 4 → Polish)

5. Complete **Phase 5 (User Story 3)** to elevate card deal/flip, quick-deal stagger, banner, modifier, and dialog animations with `motion/react` and add non-flicker/reduced-motion tests.
6. Complete **Phase 6 (User Story 4)** to audit design/motion tokens, add JSDoc extension docs, and add isolated component customization tests.
7. Complete **Phase 7 (Polish)** to format, verify zero warnings, and run full `quickstart.md` validation before merging to `master`.

---

## Phase 8: Convergence

- [X] T036 Bind `announcement.id` on an inner `<span key={announcement.id}>` inside the `aria-live="polite"` region in `src/App.tsx` so consecutive identical announcements trigger screen-reader updates, and add a regression assertion in `tests/integration/reading-flow.test.tsx` per FR-007, data-model.md LiveAnnouncement.id (partial)
- [X] T037 Add React Testing Library integration tests in `tests/integration/motion-and-customization.test.tsx` covering interruptible mid-quick-deal card inspection and `prefers-reduced-motion: reduce` behavior per T029, US3/AC2, US3/AC5 (partial)
- [X] T038 Add broken-image `onError` fallback state (applying `.tarot-card-img--broken` and resetting cleanly per `card.id`) to the enlarged card artwork in `src/components/CardDetailDialog.tsx` per spec.md Edge Cases (Broken artwork), FR-003 (partial)
