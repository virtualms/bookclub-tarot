# Implementation Plan: Full-Artwork Card Zoom in Detail View

**Branch**: `feat/react-porting` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

**Note**: Produced by `/speckit-plan` for feature directory `specs/003-card-image-zoom`.

## Summary

Add a one-click full-artwork card zoom lightbox (`<CardArtworkLightbox>`) accessible from inside `<CardDetailDialog>`. Clicking or keyboard-activating the card illustration opens a sibling native `<dialog>` in the browser's Top Layer displaying 100% of the tarot illustration uncropped (`object-fit: contain`, zero obstructing frame/text overlays), sized to fit any viewport (desktop, tablet, mobile portrait, compact 320px, and short landscape). Dismissing via close button, backdrop click, artwork click, or `Escape` closes only the lightbox, keeps `<CardDetailDialog>` open underneath, and restores keyboard focus to the card artwork trigger. Multi-card spreads support `←`/`→` stepping synced with the detail view, full Italian/English localization, broken-image fallback, `<MotionConfig reducedMotion="user">` transitions, and zero new runtime dependencies.

## Technical Context

**Language/Version**: TypeScript 5.8 (`strict: true`, `jsx: "react-jsx"`), React 19, HTML5, CSS3 (Design Tokens)

**Primary Dependencies**: Existing `react`, `react-dom`, `motion` (`motion/react`), Vite 6 — **zero new runtime or dev dependencies**

**Storage**: N/A — enlarged artwork state (`isArtworkZoomed`) is strictly transient UI state and never persisted to `localStorage`

**Testing**: Existing Vitest 3 (`jsdom`) + `@testing-library/react` + `axe-core`, Playwright 1.51 + `@axe-core/playwright` across 4 viewports plus short-landscape viewport assertion, ESLint 9, Stylelint 16, Prettier 3, `tsc --noEmit`

**Target Platform**: Modern evergreen desktop & mobile browsers (GitHub Pages static SPA)

**Project Type**: Client-side React + TypeScript single-page web application (incremental feature addition)

**Performance Goals**: `< 150ms` lightbox open latency (`SC-001`), 60fps GPU-composited transitions (`opacity`, `transform`), zero layout shift, 100% full-artwork fit inside viewport bounds (`SC-002`)

**Constraints**: Zero new dependencies; strict Escape/backdrop layering (never closes underlying detail dialog); `>= 44px` mobile touch targets; WCAG AA contrast and axe compliance; full `prefers-reduced-motion` compliance; zero broken-image console errors

**Scale/Scope**: 1 new React component (`CardArtworkLightbox.tsx`), 1 new dedicated stylesheet (`lightbox.css`), targeted updates to `ModalDialog.tsx`, `CardDetailDialog.tsx`, `App.tsx`, `useReadingSession.ts`, `presets.ts`, `i18n.ts`, `dialog.css`, `main.tsx`, plus dedicated RTL integration, axe accessibility, and Playwright E2E tests

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design & Post-Design Gate

| Principle | Gate Criteria | Status | Plan Alignment |
|---|---|---|---|
| **I. Code Quality & Clean Architecture** | Zero lint/format/type warnings; clean separation of domain, state, and UI; explicit error handling | **PASS** | Pure domain/storage modules untouched; transient `isArtworkZoomed` managed atomically in `useReadingSession.ts`; `<CardArtworkLightbox>` cleanly isolated as a focused single-responsibility component with explicit broken-image fallback. |
| **II. Comprehensive Testing Discipline** | Automated unit/integration, E2E, and accessibility tests covering core flows and edge cases | **PASS** | Dedicated `tests/integration/card-artwork-zoom.test.tsx`, extended `accessibility.test.tsx` (axe with open lightbox), and extended `tests/e2e/bookclub-tarot.spec.ts` covering all 4 viewports + short landscape, `<150ms` timing, and Escape layering. |
| **III. Maintainability & Sustainable Simplicity** | YAGNI; justify dependencies; reuse existing UI primitives | **PASS** | Zero new dependencies; reuses `<ModalDialog>` (native Top Layer `<dialog>`), centralized `src/motion/presets.ts`, and `src/styles/tokens.css`. |
| **IV. Exceptional UX & Accessibility** | Responsive across all viewports; keyboard navigation, focus containment/restoration, WCAG AA contrast, reduced motion | **PASS** | Sibling Top Layer `<dialog>` provides native focus containment and isolated Escape handling; focus restores directly to `[data-action="zoom-artwork"]`; polite live region announces zoom open; `<MotionConfig reducedMotion="user">` simplifies animations. |
| **V. Visual Craft & Graphic Excellence** | Cohesive Midnight Celestial & Art Nouveau design system, crisp uncropped high-DPI artwork, 60fps transitions | **PASS** | Lightbox uses Midnight Celestial dark velvet blur backdrop, burnished gold accents, unobstructed edge-to-edge `object-fit: contain` artwork rendering, and smooth GPU-composited Motion transitions. |

Post-Phase-1 re-evaluation confirms zero Constitution violations and full alignment with all Design & Technical Standards.

## Project Structure

### Documentation (this feature)

```text
specs/003-card-image-zoom/
├── plan.md                             # This file (/speckit-plan output)
├── research.md                         # Phase 0 architectural decisions
├── data-model.md                       # Phase 1 transient state & i18n schema
├── quickstart.md                       # Phase 1 validation guide
├── contracts/
│   └── lightbox-contract.md            # Component, hook, DOM & a11y contracts
└── tasks.md                            # Phase 2 output (/speckit-tasks — not created here)
```

### Source Code (repository root — touched & added files)

```text
src/
├── main.tsx                            # Import ./styles/lightbox.css
├── App.tsx                             # Wire artworkTriggerRef, isArtworkZoomed & sibling <CardArtworkLightbox />
├── data/
│   └── i18n.ts                         # Add bilingual IT/EN lightbox & zoom cue copy
├── hooks/
│   └── useReadingSession.ts            # Add transient isArtworkZoomed state + openArtworkZoom / closeArtworkZoom
├── motion/
│   └── presets.ts                      # Add LIGHTBOX_SURFACE_VARIANTS & getLightboxArtworkVariants
├── components/
│   ├── ModalDialog.tsx                 # Support variant="lightbox" (tarot-dialog--lightbox)
│   ├── CardDetailDialog.tsx            # Interactive [data-action="zoom-artwork"] trigger button + cue + ref
│   └── CardArtworkLightbox.tsx         # NEW: Full-viewport unobstructed artwork lightbox with Prev/Next & fallback
└── styles/
    ├── dialog.css                      # Interactive zoom trigger hover/focus & cue pill styles
    └── lightbox.css                    # NEW: Full-viewport lightbox layout, object-fit: contain artwork & responsive rules

tests/
├── integration/
│   ├── card-artwork-zoom.test.tsx      # NEW: Zoom open/dismiss, Escape layering, focus restore, Prev/Next, fallback, reduced motion
│   └── accessibility.test.tsx          # Extend axe-core audit to open <CardArtworkLightbox>
└── e2e/
    └── bookclub-tarot.spec.ts          # Extend Playwright E2E + axe across 4 viewports + short landscape fit & Escape layering
```

**Structure Decision**: Incremental addition inside the existing React + TypeScript single-project layout. Separating `<CardArtworkLightbox>` and `src/styles/lightbox.css` keeps `<CardDetailDialog>` focused on literary commentary/modifiers while reusing `<ModalDialog>`, `useReadingSession`, `presets.ts`, and `tokens.css`.

## Complexity Tracking

No Constitution violations requiring justification. Zero new dependencies are introduced.
