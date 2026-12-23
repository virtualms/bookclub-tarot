---

description: "Actionable, dependency-ordered task list for Consistent Celestial Text Separator Across All Pages"
---

# Tasks: Consistent Celestial Text Separator Across All Pages

**Input**: Design documents from `specs/010-page-header-divider/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/page-header-divider-contract.md`, `quickstart.md`

**Tests**: Comprehensive unit, integration, and multi-viewport E2E tests are included per Bookclub Tarot Constitution Principle II (NON-NEGOTIABLE).

**Organization**: Tasks are grouped by user story (P1 → P2 → P3) so each increment is independently testable and verifiable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`[US1]`, `[US2]`, `[US3]`) for story phases only
- Every task includes exact repository-relative file path(s)

---

## Phase 1: Setup (Baseline Verification)

**Purpose**: Confirm the workspace starts from a clean baseline before editing code.

- [X] T001 Verify baseline formatting, linting, type-checking, and tests pass via `package.json` (`npm run verify`)

---

## Phase 2: Foundational (Shared Divider Styling)

**Purpose**: Ensure the shared `.celestial-divider` primitive renders with deterministic flex-box sizing across every page masthead before wiring pages.

- [X] T002 Add `display: block` and `flex: 0 0 auto` to `.celestial-divider` in `src/styles/layout.css` per `specs/010-page-header-divider/contracts/page-header-divider-contract.md`

**Checkpoint**: Shared divider CSS foundation ready — user story work can begin.

---

## Phase 3: User Story 1 - Celestial Text Separator on Every Application Page (Priority: P1) 🎯 MVP

**Goal**: Display the identical centered celestial text separator (`CelestialDividerSvg`) between the title block and introductory subtitle on **Tarot Reading**, **Album**, and **Settings** by consolidating the Album and Settings headers into a shared `ModeSectionHeader` component.

**Independent Test**: Visit **Tarot Reading**, **Album**, and **Settings** in turn and confirm each page renders exactly one `svg.celestial-divider` directly between its title block (`h1` / `.mode-section-title-row`) and its introductory subtitle.

### Tests for User Story 1 (TDD — Write First, Confirm Failure Before Implementation)

- [X] T003 [P] [US1] Create unit tests for `ModeSectionHeader` verifying strict child order `[.mode-section-title-row, svg.celestial-divider, .mode-section-subtitle]`, `ModeSectionHeaderProps.headingId` binding (per `specs/010-page-header-divider/data-model.md`), and decorative attributes (`aria-hidden="true"`, `focusable="false"`, zero focusable descendants) in `tests/unit/mode-section-header.test.tsx`
- [X] T004 [P] [US1] Add integration tests asserting exactly one `svg.celestial-divider` positioned directly between title block and subtitle on Reading, Album, and Settings pages in `tests/integration/modes-album-settings.test.tsx`

### Implementation for User Story 1

- [X] T005 [US1] Create shared `ModeSectionHeader` component in `src/components/ModeSectionHeader.tsx` implementing `ModeSectionHeaderProps.headingId`, `ModeSectionHeaderProps.title`, `ModeSectionHeaderProps.subtitle`, and `ModeSectionHeaderProps.emblem` (per `specs/010-page-header-divider/data-model.md`) and rendering `<CelestialDividerSvg />` between `.mode-section-title-row` and `.mode-section-subtitle` per `specs/010-page-header-divider/contracts/page-header-divider-contract.md`
- [X] T006 [P] [US1] Refactor `AlbumView` header in `src/components/AlbumView.tsx` to use `ModeSectionHeader` with `ModeSectionHeaderProps.headingId` (`"album-heading"`), `ModeSectionHeaderProps.title`, `ModeSectionHeaderProps.subtitle`, and `ModeSectionHeaderProps.emblem` (`<AlchemyStoneIcon size={24} />`) per `specs/010-page-header-divider/data-model.md`
- [X] T007 [P] [US1] Refactor `SettingsView` header in `src/components/SettingsView.tsx` to use `ModeSectionHeader` with `ModeSectionHeaderProps.headingId` (`"settings-heading"`), `ModeSectionHeaderProps.title`, `ModeSectionHeaderProps.subtitle`, and `ModeSectionHeaderProps.emblem` (`<AlchemyMercuryIcon size={24} />`) per `specs/010-page-header-divider/data-model.md`

**Checkpoint**: User Story 1 (MVP) complete — every top-level page displays the celestial separator between title block and subtitle.

---

## Phase 4: User Story 2 - Unified Visual Consistency Across Languages & Page States (Priority: P2)

**Goal**: Guarantee the celestial text separator remains singular, stable, and visually consistent across IT/EN language switching, Album active/empty search filtering, rapid mode switching, reduced-motion toggles, and Presentation Mode enter/exit transitions.

**Independent Test**: Toggle IT/EN in Settings, switch rapidly across all three pages, filter Album to both matching and zero-match states, toggle reduced motion, and enter/exit Presentation Mode while verifying `PageHeaderMasthead` invariants (per `specs/010-page-header-divider/data-model.md`).

### Tests & Verification for User Story 2

- [X] T008 [US2] Add integration tests verifying `PageHeaderMasthead` invariants (per `specs/010-page-header-divider/data-model.md`) across IT/EN language switching, Album active and zero-match search states, rapid page switches, reduced-motion toggle, and Presentation Mode hide/restore (`0` hidden vs `1` visible) in `tests/integration/modes-album-settings.test.tsx`

**Checkpoint**: User Story 2 complete — divider visibility and placement are verified across all dynamic states and languages.

---

## Phase 5: User Story 3 - Responsive Scaling & Non-Intrusive Accessibility (Priority: P3)

**Goal**: Verify responsive sizing, centering, visual parity across all three pages (`320px–1440px+`), zero horizontal overflow, keyboard non-focusability, and zero WCAG AA violations.

**Independent Test**: Run `axe-core` accessibility checks across Reading, Album, and Settings plus multi-viewport Playwright E2E geometry assertions across `1440×900`, `768×1024`, `390×844`, and `320×667`.

### Tests & Verification for User Story 3

- [X] T009 [P] [US3] Add `axe-core` WCAG AA and decorative non-focusability assertions (`aria-hidden="true"`, `focusable="false"`, no `tabindex`) across Reading, Album, and Settings headers in `tests/integration/accessibility.test.tsx`
- [X] T010 [P] [US3] Add multi-viewport Playwright E2E assertions verifying visible `svg.celestial-divider` geometry (matching width/height and color across Reading, Album, and Settings, horizontal centering, strict vertical order between title block and subtitle, zero horizontal overflow across `320px–1440px+`, Presentation Mode hide/restore, and zero `axe-core` WCAG AA violations) in `tests/e2e/bookclub-tarot.spec.ts`

**Checkpoint**: User Story 3 complete — responsive craft and WCAG AA accessibility verified end-to-end.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final constitution compliance audit and full automated verification gate.

- [X] T011 Audit `src/components/ModeSectionHeader.tsx`, `src/components/TarotHeader.tsx`, `src/components/AlbumView.tsx`, `src/components/SettingsView.tsx`, and `src/styles/layout.css` for zero dead code, clean TypeScript types, and strict design-token compliance per `.specify/memory/constitution.md`
- [X] T012 Run the full automated verification suite (`npm run verify` and `npm run test:e2e`) per `specs/010-page-header-divider/quickstart.md` and confirm zero errors and zero warnings

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: `T001` runs first to confirm a clean baseline.
- **Phase 2 (Foundational)**: `T002` sets shared `.celestial-divider` CSS box rules before UI story tasks.
- **Phase 3 (US1 — P1 MVP)**: `T003` and `T004` (failing tests) → `T005` (`ModeSectionHeader`) → `T006` & `T007` (`AlbumView` & `SettingsView` in parallel).
- **Phase 4 (US2 — P2)**: `T008` depends on US1 (`T005`–`T007`) completing.
- **Phase 5 (US3 — P3)**: `T009` and `T010` can run in parallel after US1 (`T005`–`T007`) completes.
- **Phase 6 (Polish)**: `T011` → `T012` after all story phases complete.

### Parallel Opportunities

```bash
# US1 TDD tests (different test files):
T003: tests/unit/mode-section-header.test.tsx
T004: tests/integration/modes-album-settings.test.tsx

# US1 page integrations (after T005):
T006: src/components/AlbumView.tsx
T007: src/components/SettingsView.tsx

# US3 verification suites (different test files):
T009: tests/integration/accessibility.test.tsx
T010: tests/e2e/bookclub-tarot.spec.ts
```

### Implementation Strategy

1. **MVP First (Phases 1–3)**: Land `ModeSectionHeader` + `.celestial-divider` polish and wire `AlbumView` and `SettingsView` with failing-then-passing unit and integration tests.
2. **State & Bilingual Hardening (Phase 4)**: Verify IT/EN switching, Album search/empty states, reduced motion, and Presentation Mode hide/restore.
3. **Responsive & Accessibility Proof (Phase 5–6)**: Prove geometry parity, `320px–1440px+` zero-overflow layout, and `axe-core` WCAG AA compliance across unit, integration, and Playwright E2E suites.
