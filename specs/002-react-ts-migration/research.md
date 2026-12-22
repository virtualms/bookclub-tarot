# Research & Architectural Decisions: React + TypeScript Migration & Automated Master Build

**Feature**: `002-react-ts-migration` | **Date**: 2026-12-22

This document resolves all technical decisions for migrating Bookclub Tarot from imperative HTML-string rendering to a modular React + TypeScript application with fluid animations and an automated GitHub Actions build pipeline on `master` push.

---

## R1. React & TypeScript Build Configuration

- **Decision**: Adopt **React 19** (`react`, `react-dom`, `@types/react`, `@types/react-dom`) with **TypeScript 5.8** (`"jsx": "react-jsx"`, strict mode retained) and **`@vitejs/plugin-react`** on top of the existing **Vite 6** static bundler (`base: './'`, `outDir: 'dist'`).
- **Rationale**:
  - React 19 is the current stable release, pairs natively with Vite 6 and TypeScript 5.8, and removes unnecessary boilerplate (such as `forwardRef` wrappers and legacy JSX imports).
  - Keeping Vite 6 with `base: './'` guarantees zero regressions for subpath static hosting (GitHub Pages `/<repo-name>/`) and preserves fast HMR and tree-shaken production bundles.
  - Existing strict TypeScript flags (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`, `noFallthroughCasesInSwitch`) extend seamlessly to `.tsx` files, honoring Constitution Principle I.
- **Alternatives Considered**:
  - *Preact*: Smaller runtime, but weaker ecosystem compatibility with React animation libraries and deviates from the user's explicit React request.
  - *Next.js / Remix*: Overkill for a 100% client-side static GitHub Pages app; adds unnecessary server/routing complexity violating Constitution Principle III (YAGNI).

---

## R2. State Management & Domain Layer Reuse

- **Decision**: Preserve `src/domain/`, `src/data/`, and `src/storage/` verbatim as pure, UI-independent TypeScript modules and wrap them in a single cohesive React custom hook (`src/hooks/useReadingSession.ts`) using `useReducer` / `useState` + `useEffect` (plus optional dependency injection props on `<App />` for deterministic tests).
- **Rationale**:
  - The existing domain layer (`reading.ts`, `shuffle.ts`, `discussion-guide.ts`, `deck.ts`, `i18n.ts`, `positions.ts`, `session-storage.ts`) is already immutable, strictly typed, and covered by fast unit tests. Reusing it directly eliminates rewrite risk and maintains strict separation between domain logic and UI presentation (Constitution Principle I).
  - React's built-in state primitives easily manage a 5-card spread, locale, dialog selection, copy feedback, and newly-drawn tracking without adding an external state library (Constitution Principle III).
  - Accepting optional `{ storage, rng, copyFn }` props on `<App />` keeps integration tests deterministic and isolated without global mocks (Constitution Principle II).
- **Alternatives Considered**:
  - *Zustand / Redux Toolkit*: Unnecessary dependency and boilerplate for a single-screen local reading session with ~10 pure state transitions.
  - *Multiple scattered component states*: Would risk desynchronizing the spread table, detail dialog, locale switcher, and `localStorage` persistence.

---

## R3. Animation & Motion Architecture

- **Decision**: Adopt **`motion`** (`motion/react`, the modern React 19-compatible package from Framer Motion) wrapped in `<MotionConfig reducedMotion="user">` at the app root, paired with centralized, customizable motion presets in `src/motion/presets.ts` and GPU-composited properties (`transform`, `opacity`).
- **Rationale**:
  - The user explicitly chose React for *better customization, capabilities, and animation*. `motion/react` unlocks declarative spring physics, interruptible deal-and-flip choreography, staggered multi-card quick-deals, `AnimatePresence` mount/unmount transitions (quick-deal bar, status banner, card detail content cross-fade, modifier callout), and tactile hover/tap micro-interactions without blocking rapid user input.
  - `<MotionConfig reducedMotion="user">` automatically respects OS/browser `prefers-reduced-motion: reduce` across every animated component (Constitution Principle IV), complemented by CSS `@media (prefers-reduced-motion: reduce)` fallbacks.
  - Centralizing spring curves, durations, and stagger timings in `src/motion/presets.ts` (alongside CSS tokens in `src/styles/tokens.css`) gives maintainers a single customization surface for future theme or motion tuning (SC-006).
  - Keying each drawn card slot by `slot.cardId` (and tracking which card IDs were freshly dealt vs. restored from storage) guarantees that drawing card #4 or changing card #1's modifier NEVER re-animates or flickers cards #1–#3 (SC-003).
- **Alternatives Considered**:
  - *Pure CSS transitions/keyframes only*: Works for basic flips, but cannot cleanly choreograph exit transitions (`AnimatePresence`), interruptible spring physics, or layout-aware transitions when switching cards/modifiers/banners.
  - *GSAP*: Imperative timeline API feels less idiomatic in declarative React components and carries a heavier licensing/abstraction model than needed here.

---

## R4. Accessible Modal Dialogs & Focus Management

- **Decision**: Implement a reusable `<ModalDialog>` React primitive built on the native HTML `<dialog>` element, synchronizing its open state cleanly via `useEffect` (`showModal()` / `close()` with safe fallback for jsdom), handling Escape/backdrop dismissal, trapping focus natively in browsers, restoring focus to the triggering element on close, and animating inner dialog surfaces via `motion/react`.
- **Rationale**:
  - Native `<dialog>` provides top-layer rendering, built-in `::backdrop`, automatic inert background behavior, and strong screen-reader semantics with zero portal/z-index bugs.
  - Preserving `<dialog class="tarot-dialog" aria-modal="true" aria-labelledby="card-detail-title">` and `<dialog class="tarot-dialog tarot-dialog--compact" aria-modal="true" aria-labelledby="copy-fallback-title">` ensures 100% compatibility with WCAG AA accessibility requirements and Playwright E2E checks (including `<150ms` open latency and mobile touch-target layout).
  - Animating the inner content panel (and cross-fading card content keyed by `card.id` on Prev/Next navigation) avoids any `<dialog>` top-layer animation quirks while remaining instant under reduced motion.
- **Alternatives Considered**:
  - *Radix UI Dialog / Headless UI*: Adds another runtime dependency and replaces native `<dialog>` semantics already verified by existing axe-core and Playwright tests.

---

## R5. Styling & Visual Craft Continuity

- **Decision**: Retain and refine the existing **Midnight Celestial & Art Nouveau** design tokens (`src/styles/tokens.css`) and modular stylesheets (`base.css`, `layout.css`, `card.css`, `dialog.css`), migrating SVG ornaments (`src/artwork/frame.ts`) into crisp typed React SVG components (`src/components/artwork/`).
- **Rationale**:
  - All color tokens are already WCAG AA/AAA verified against the deep velvet palette, and responsive layouts are proven across 1440px, 768px, 390px, and 320px viewports.
  - Keeping centralized CSS custom properties makes visual theming and future customization (e.g., alternate tarot themes) trivial without runtime CSS-in-JS overhead.
  - Converting `renderArtNouveauFrameSvg()` and `renderCelestialDividerSvg()` into pure React SVG components eliminates raw HTML string injection (`dangerouslySetInnerHTML` is banned completely across the app).
- **Alternatives Considered**:
  - *Tailwind CSS rewrite*: High churn with zero visual benefit, risks subtle contrast/spacing regressions against the verified Midnight Celestial & Art Nouveau tokens.
  - *CSS-in-JS (styled-components / Emotion)*: Adds runtime style injection overhead and weakens Stylelint static CSS verification.

---

## R6. Testing & Static Quality Toolchain

- **Decision**: Extend the existing quality suite with **`@testing-library/react`**, **`eslint-plugin-react-hooks`**, and **`eslint-plugin-react-refresh`**, keeping Vitest (unit + React component + integration + `axe-core`), Stylelint, Prettier, TypeScript (`tsc --noEmit`), and Playwright E2E (`@axe-core/playwright` across 4 viewports).
- **Rationale**:
  - Every layer of Constitution Principle II is covered cleanly:
    - **Unit tests** (`tests/unit/*.test.ts`): Unchanged, fast, deterministic domain/storage/deck tests.
    - **Component & Integration tests** (`tests/integration/*.test.tsx`): Migrated to `@testing-library/react` (`render`, `fireEvent`/`userEvent`, `within`, `waitFor`) testing full user flows, focus stability, non-re-rendering of existing cards on subsequent draws, locale/modifier updates inside open dialogs, clipboard fallback, and `axe-core` compliance.
    - **E2E tests** (`tests/e2e/bookclub-tarot.spec.ts`): Run against the built React production bundle (`dist/`) across desktop, tablet, mobile, and mobile-compact viewports, including reduced-motion and `<150ms` detail open timing.
  - Keeping a single `npm run verify` command ensures local and CI verification never diverge.
- **Alternatives Considered**:
  - *Enzyme / shallow rendering*: Deprecated and incompatible with React 19.

---

## R7. GitHub Actions Autobuild & Deployment on `master` Push

- **Decision**: Configure `.github/workflows/deploy.yml` (and verify its job structure) as the automated CI/CD workflow triggered on `push` to `master` (and `main`), `pull_request` targeting `master` (and `main`), and `workflow_dispatch`:
  1. **`verify-and-build` job** (runs on every `master` push and PR):
     - Checks out repo, sets up Node 22 with `npm` cache, installs dependencies via `npm ci`.
     - Runs `npm run verify` (Prettier check, ESLint TS/TSX + React Hooks, Stylelint, `tsc --noEmit`, Vitest unit/component/integration tests, Vite React production build into `dist/`).
     - Installs Playwright Chromium and runs `npm run test:e2e` against the built `dist/` bundle.
     - Uploads `dist/` as a standard build artifact (`actions/upload-artifact@v4`) so every push/PR produces an inspectable build output.
     - On `master`/`main` pushes (non-PR), also prepares the GitHub Pages artifact (`actions/configure-pages@v5` + `actions/upload-pages-artifact@v3`).
  2. **`deploy` job** (`needs: verify-and-build`, runs only on non-PR pushes to `master`/`main`):
     - Deploys the verified `dist/` bundle to GitHub Pages via `actions/deploy-pages@v4`.
     - Uses safe workflow concurrency (`group: pages`, `cancel-in-progress: false` for deploys; or per-branch build concurrency) so rapid pushes to `master` never corrupt an active deployment and always converge on the latest verified commit.
- **Rationale**:
  - Directly satisfies FR-009, FR-010, and SC-005: every push to `master` automatically runs the full verification suite, builds the React + TypeScript production app, archives the build output, and deploys to GitHub Pages—blocking deployment on any failure.
  - Preserves compatibility with the repository's existing GitHub Pages deployment setup documented in `README.md`.
- **Alternatives Considered**:
  - *Separate disconnected `build.yml` and `deploy.yml`*: Duplicates `npm ci`, `npm run verify`, and Playwright runs on every push to `master`, doubling CI minutes and risking drift between build and deploy steps.
