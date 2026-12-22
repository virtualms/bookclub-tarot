# Implementation Plan: Interactive Component Migration & Automated Master Build

**Branch**: `feat/react-porting` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Note**: This plan was produced by `/speckit-plan` for feature directory `specs/002-react-ts-migration`.

## Summary

Migrate the Bookclub Tarot presentation layer from imperative HTML-string rendering (`innerHTML` replacement) to a modular, strictly typed **React 19 + TypeScript 5.8** application powered by **Vite 6** and **`motion/react`** (`MotionConfig reducedMotion="user"`), while preserving 100% of the existing pure TypeScript domain, bilingual deck data, local persistence, Midnight Celestial & Art Nouveau design tokens, and WCAG AA accessibility invariants. In parallel, harden and align the **GitHub Actions** CI/CD workflow (`.github/workflows/deploy.yml`) so every push to `master` automatically executes the complete quality verification suite, runs Playwright E2E + accessibility tests, builds and archives the static production bundle (`dist/`), and deploys to GitHub Pages.

## Technical Context

**Language/Version**: TypeScript 5.8 (`strict: true`, `jsx: "react-jsx"`, `noUncheckedIndexedAccess: true`), React 19, HTML5, CSS3 (Design Tokens)

**Primary Dependencies**: `react`, `react-dom`, `motion` (`motion/react`), `@vitejs/plugin-react` (build plugin); existing Vite 6 static bundler (`base: './'`). Zero backend/API runtime dependencies.

**Storage**: Client-side `localStorage` (`bookclub-tarot:reading:v1` via existing `src/storage/session-storage.ts`, 100% backward-compatible schema)

**Testing**: Vitest 3 (`jsdom`) + `@testing-library/react` + `@testing-library/user-event` + `axe-core` (unit, React component, integration, accessibility); Playwright 1.51 + `@axe-core/playwright` across 4 viewports (`desktop`, `tablet`, `mobile`, `mobile-compact`); ESLint 9 (`typescript-eslint` + `eslint-plugin-react-hooks` + `eslint-plugin-react-refresh`), Stylelint 16, Prettier 3, `tsc --noEmit`

**Target Platform**: Modern evergreen desktop & mobile browsers (Chrome, Firefox, Safari, Edge), deployed as a static web app on GitHub Pages (root or repository subpath)

**Project Type**: Client-side single-page static web application (React + TypeScript SPA) with GitHub Actions CI/CD

**Performance Goals**: 60fps GPU-composited animations (`transform`, `opacity`), `< 150ms` card detail open and first-paint response (SC-004), zero full-table redraw flicker or layout shift (CLS ≈ 0), CI build & verification completing in `< 5 minutes` on `ubuntu-latest` (SC-005)

**Constraints**: Zero regressions across all 22 bilingual Major Arcana cards and existing E2E/accessibility contracts; WCAG AA color contrast and keyboard/screen-reader parity; full `prefers-reduced-motion` support; relative asset resolution (`base: './'`) for subpath hosting; zero `dangerouslySetInnerHTML` usage

**Scale/Scope**: Single-screen interactive reading table (0–5 drawn cards from 22 Major Arcana, 5 optional narrative modifiers, 2 locales `it`/`en`, 2 accessible modal dialogs, ~11 modular React components, 1 custom session hook, 1 centralized motion preset module, and 1 GitHub Actions workflow)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Gate (Before Phase 0)

| Principle | Gate Criteria | Status | Plan Alignment |
|---|---|---|---|
| **I. Code Quality & Clean Architecture** | Zero formatting, lint, or strict TS warnings; explicit separation of domain logic, state management, and UI presentation; no dead code or swallowed errors | **PASS** | Pure `src/domain/`, `src/data/`, `src/storage/` remain untouched; new `src/hooks/useReadingSession.ts` mediates state; `src/components/` handles presentation only; ESLint updated for `.tsx` + React Hooks with zero warnings. |
| **II. Comprehensive Testing Discipline** | Automated unit, component/integration, and E2E tests covering core flows, edge cases, and regressions; zero flaky/skipped tests; isolated from live network | **PASS** | Existing `tests/unit/` preserved; `tests/integration/` migrated to `@testing-library/react` plus new tests for non-flicker/focus stability and animation state; Playwright E2E + axe suite validates built React bundle across 4 viewports. |
| **III. Maintainability & Sustainable Simplicity** | YAGNI; every dependency justifies its maintenance cost; cohesive reusable modules; incremental test-backed migration | **PASS** | Only essential dependencies added (`react`, `react-dom`, `motion`, `@vitejs/plugin-react`, `@testing-library/react`, React ESLint plugins). No external state manager (Redux/Zustand) or CSS framework churn. |
| **IV. Exceptional UX & Accessibility** | Responsive mobile/tablet/desktop; clear states; full keyboard navigation, visible focus, screen-reader announcements, WCAG AA contrast, `prefers-reduced-motion` | **PASS** | Native `<dialog>` wrapped in `<ModalDialog>` preserves focus trapping & restoration; `<MotionConfig reducedMotion="user">` + CSS media queries handle reduced motion; polite live region preserved; axe-core + Playwright verify WCAG AA. |
| **V. Visual Craft & Graphic Excellence** | Cohesive Midnight Celestial & Art Nouveau design system, centralized tokens, crisp SVG/WebP assets, 60fps GPU-composited motion | **PASS** | Existing WCAG-verified `tokens.css` & Art Nouveau stylesheets preserved; SVG ornaments converted to typed React components; `motion/react` uses GPU-composited `transform`/`opacity` with centralized presets in `src/motion/presets.ts`. |

### Post-Design Re-Evaluation (After Phase 1 Design)

All Phase 1 artifacts ([research.md](./research.md), [data-model.md](./data-model.md), [component-contracts.md](./contracts/component-contracts.md), [ci-workflow-contract.md](./contracts/ci-workflow-contract.md), [quickstart.md](./quickstart.md)) were checked against all five Core Principles and Design & Technical Standards:

- **No violations detected.** Every dependency (`react`, `react-dom`, `motion`) maps directly to the user's explicit request for React + TypeScript and richer animations/customization.
- **No dead code left behind**: Old imperative UI files (`src/ui/app-controller.ts`, `src/ui/render-table.ts`, `src/ui/render-card.ts`, `src/ui/render-detail-dialog.ts`, `src/artwork/frame.ts`, `src/main.ts`) will be cleanly replaced by the React entry and component tree (`src/main.tsx`, `src/App.tsx`, `src/components/`, `src/hooks/`, `src/motion/`, `src/utils/clipboard.ts`).
- **CI/Local parity preserved**: Single-command `npm run verify` runs locally and inside `.github/workflows/deploy.yml` on every `master` push and PR.

## Project Structure

### Documentation (this feature)

```text
specs/002-react-ts-migration/
├── plan.md                             # This file (/speckit-plan output)
├── research.md                         # Phase 0 architectural decisions
├── data-model.md                       # Phase 1 domain, UI/motion, and CI entities
├── quickstart.md                       # Phase 1 end-to-end validation guide
├── contracts/
│   ├── component-contracts.md          # React component, hook, DOM/a11y & token contracts
│   └── ci-workflow-contract.md         # GitHub Actions master-push autobuild contract
└── tasks.md                            # Phase 2 output (/speckit-tasks — not created here)
```

### Source Code (repository root)

```text
.github/
└── workflows/
    └── deploy.yml                      # Autobuild, verify, E2E, artifact upload & GitHub Pages deploy on master push

index.html                              # Updated entry script pointing to /src/main.tsx
vite.config.ts                          # Vite 6 + @vitejs/plugin-react (base: './', outDir: 'dist')
vitest.config.ts                        # Vitest jsdom config covering tests/**/*.test.{ts,tsx}
tsconfig.json                           # Strict TypeScript with jsx: "react-jsx"
eslint.config.js                        # ESLint 9 for .ts/.tsx + react-hooks + react-refresh

public/
├── .nojekyll
├── favicon.svg
└── cards/                              # Existing 22 Major Arcana + card-back WebP illustrations

src/
├── main.tsx                            # React 19 createRoot mount + CSS token/stylesheet imports
├── App.tsx                             # Root <BookclubTarotApp> with <MotionConfig reducedMotion="user">
├── motion/
│   └── presets.ts                      # Centralized spring curves, card deal/flip, stagger & dialog motion tokens
├── hooks/
│   └── useReadingSession.ts            # Stateful React hook wrapping pure domain reducers, storage & announcements
├── utils/
│   └── clipboard.ts                    # Pure clipboard write helper (migrated from src/ui/clipboard.ts)
├── components/
│   ├── TarotHeader.tsx                 # Language switcher (IT/EN) + brand masthead
│   ├── DeckAltar.tsx                   # Interactive deck stack, counter, CTAs, animated quick-deal & status banner
│   ├── SpreadGrid.tsx                  # 5-slot spread list container
│   ├── SpreadSlot.tsx                  # Slot header + drawn card/modifier bar or empty placeholder
│   ├── TarotCard.tsx                   # 3D animated flip card keyed by cardId + broken-image fallback
│   ├── CardModifierBar.tsx             # Table-level modifier <select> & randomize button
│   ├── ModalDialog.tsx                 # Reusable accessible native <dialog> wrapper (jsdom-safe)
│   ├── CardDetailDialog.tsx            # Enlarged card view, modifier chips, hints, Prev/Next animated transitions
│   ├── CopyFallbackDialog.tsx          # Accessible selectable-text fallback dialog
│   └── artwork/
│       ├── ArtNouveauFrameSvg.tsx      # Typed decorative gold filigree SVG component
│       └── CelestialDividerSvg.tsx     # Typed decorative celestial divider SVG component
├── domain/                             # Preserved verbatim (types.ts, reading.ts, shuffle.ts, discussion-guide.ts)
├── data/                               # Preserved verbatim (deck.ts, i18n.ts, positions.ts)
├── storage/                            # Preserved verbatim (session-storage.ts)
└── styles/                             # Preserved & refined tokens.css, base.css, layout.css, card.css, dialog.css

tests/
├── unit/                               # Preserved verbatim (deck, discussion-guide, reading, session-storage, shuffle)
├── integration/
│   ├── reading-flow.test.tsx           # Migrated to @testing-library/react + focus & non-flicker stability checks
│   ├── locale-and-copy.test.tsx        # Migrated to @testing-library/react + live overlay locale update checks
│   ├── accessibility.test.tsx          # Migrated to @testing-library/react + axe-core checks
│   └── motion-and-customization.test.tsx # New component tests for dealBatch isolation & reduced-motion behavior
└── e2e/
    └── bookclub-tarot.spec.ts          # Extended Playwright E2E + WCAG AA suite (desktop, tablet, mobile, compact)
```

**Structure Decision**: Single-project Vite + React + TypeScript repository layout at root. Keeping `src/domain/`, `src/data/`, `src/storage/`, and `src/styles/` in place minimizes diff noise, guarantees zero domain regressions, and isolates all React UI components (`src/components/`), session state orchestration (`src/hooks/`), and animation tokens (`src/motion/`) into clean, maintainable directories.

## Complexity Tracking

No Constitution violations requiring justification. Every architectural layer and dependency (`react`, `react-dom`, `motion`, `@vitejs/plugin-react`, `@testing-library/react`, React ESLint plugins) is directly motivated by the user's request and the Constitution's testing and visual-craft standards.
