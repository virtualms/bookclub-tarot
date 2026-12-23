# Quickstart Validation Guide: Consistent Celestial Text Separator Across All Pages

**Feature**: `010-page-header-divider` | **Date**: 2026-12-23
**References**: [spec.md](./spec.md) · [data-model.md](./data-model.md) · [contracts/page-header-divider-contract.md](./contracts/page-header-divider-contract.md)

## Prerequisites

- Node.js & npm dependencies installed (`npm ci` / `npm install`)
- Playwright Chromium browser available for E2E verification (`npm run test:e2e`)

## Automated Verification Suite

Run the complete local verification suite covering formatting, linting (ESLint & Stylelint), TypeScript strict type-checking, unit/integration tests, production build, and multi-viewport Playwright E2E + `axe-core` WCAG AA audits:

```bash
npm run verify
npm run test:e2e
```

## Expected Validation Outcomes

1. **Unit Tests (`tests/unit/mode-section-header.test.tsx`)**:
   - `ModeSectionHeader` renders `[.mode-section-title-row, svg.celestial-divider, .mode-section-subtitle]` in strict vertical order.
   - The embedded `CelestialDividerSvg` carries `aria-hidden="true"` and `focusable="false"` and contains zero focusable descendants.
2. **Integration Tests (`tests/integration/modes-album-settings.test.tsx`, `tests/integration/accessibility.test.tsx`)**:
   - **Tarot Reading** (standard), **Album**, and **Settings** each display exactly one `svg.celestial-divider` positioned directly between the title block and subtitle.
   - Switching between Italian and English preserves the divider identically across all three pages.
   - Filtering the Album (including zero-match empty state) keeps the Album header divider intact.
   - Entering Presentation Mode hides the Reading header and divider (`0` visible); exiting Presentation Mode restores them (`1` visible).
   - `axe-core` reports zero accessibility violations across Reading, Album, and Settings.
3. **Multi-Viewport E2E Tests (`tests/e2e/bookclub-tarot.spec.ts`)**:
   - Across desktop (`1440×900`), tablet (`768×1024`), mobile (`390×844`), and compact mobile (`320×667`), `svg.celestial-divider` is visible, horizontally centered, strictly positioned between title block and subtitle, and matches dimensions across all three pages with zero horizontal overflow and zero WCAG AA violations.

## Manual Visual Spot-Check (Optional)

```bash
npm run dev
```

Open the local URL, switch between **Lettura Tarocchi**, **Album**, and **Settings** in both Italian and English, resize down to `320px` width, and verify visual parity of the golden celestial star divider on every page.
