# Quickstart & Validation Guide: React + TypeScript Migration & Master Autobuild

**Feature**: `002-react-ts-migration` | **Date**: 2026-12-22

Use this guide to validate the migrated React + TypeScript application and its automated build pipeline end-to-end. For detailed contracts and state models, see [data-model.md](./data-model.md), [component-contracts.md](./contracts/component-contracts.md), and [ci-workflow-contract.md](./contracts/ci-workflow-contract.md).

---

## Prerequisites

- Node.js 22+ and npm 10+
- Chromium browser installed via Playwright (`npx playwright install chromium`) for E2E verification

---

## 1. Local Setup & Verification Gate

Run from the repository root:

```bash
npm ci
npm run verify
```

**Expected outcome**:
- Prettier formatting check passes with zero diffs.
- ESLint passes across all `.ts` and `.tsx` files (including React Hooks rules) with zero errors and zero warnings.
- Stylelint passes across `src/styles/**/*.css` with zero warnings.
- `tsc --noEmit` passes with zero strict-mode errors.
- Vitest runs all unit, React component, integration, and `axe-core` accessibility tests with 100% pass rate.
- `vite build` produces a clean static bundle in `dist/` with relative asset URLs.

---

## 2. End-to-End & WCAG AA Browser Suite

```bash
npm run test:e2e
```

**Expected outcome**:
- Playwright launches `vite preview` serving the built `dist/` output and executes all E2E & `@axe-core/playwright` suites across `desktop` (1440×900), `tablet` (768×1024), `mobile` (390×844), and `mobile-compact` (320×667).
- Zero axe WCAG AA violations, zero broken card images, zero horizontal overflow, `<150ms` card detail open latency, and verified mobile touch targets (`>= 44px`).

---

## 3. Manual Interactive & Animation Smoke Checks

Start the local dev server or preview server:

```bash
npm run dev
# or preview the built production bundle:
npm run preview
```

Verify the following scenarios interactively:

1. **Incremental Draw & Non-Flicker Stability (SC-003)**:
   - Draw card 1, wait for its 3D flip to finish, then draw card 2 and card 3.
   - Confirm previously drawn cards stay rock-solid (no flash, no re-flip, no image flicker) while only the newly drawn card enters and flips.
2. **Interruptible Quick-Deal Stagger (US3)**:
   - Click **Nuova lettura** (`Reset`), then trigger a 5-card quick-deal.
   - Click card 1 while cards 3–5 are still flipping; confirm the detail dialog opens immediately with complete content and artwork, and closing returns focus to card 1.
3. **Live Modifier, Language & Focus Continuity (US1, US3)**:
   - Change a card's narrative modifier on the table and verify the `<select>` keeps focus and cards do not flicker.
   - Open a card detail dialog, switch between Italian (`IT`) and English (`EN`) or toggle modifier chips, step with `←`/`→` arrows, and close with `Escape`.
4. **Reload Persistence & Copy Fallback (US1)**:
   - Reload the page and confirm exact cards, modifiers, and language persist.
   - Trigger **Copia guida di discussione** and confirm animated status feedback (or selectable fallback dialog when clipboard permissions are denied).
5. **Reduced Motion Compliance (FR-006, SC-004)**:
   - Enable `prefers-reduced-motion: reduce` in browser DevTools Rendering settings.
   - Draw, quick-deal, toggle modifiers, and open/step/close the detail dialog; confirm decorative 3D flips and motion sweeps simplify immediately with zero delay.

---

## 4. Automated `master` Push Build Validation (US2, SC-005)

1. Push the merged feature branch to `master` (or open a PR targeting `master` first to verify PR gating).
2. Open the repository's **Actions** tab on GitHub and inspect the **Verify and Deploy to GitHub Pages** workflow run:
   - Confirm `verify-and-build` triggers automatically, passes `npm run verify` and `npm run test:e2e`, and uploads the `bookclub-tarot-dist` build artifact.
   - Confirm `deploy` runs automatically on `master` pushes (and is skipped on PRs) and publishes the updated React + TypeScript build to GitHub Pages.
3. Open the deployed GitHub Pages URL and verify all 22 card WebP images, favicon, styles, and scripts load with zero 404 errors.
