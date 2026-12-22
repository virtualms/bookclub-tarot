# Implementation Plan: Shareable Reading Link & Tactile Table Ritual

**Branch**: `004-shareable-url-table-ritual` | **Date**: 2026-12-22 | **Spec**: [spec.md](./spec.md)

## Summary

Add zero-backend client-side shareable reading links (`#r=1.<locale>.<slots>`) and five tactile reading-table ritual improvements to Book Club Tarot:
1. **Shareable Reading Link (US1)**: Pure URL codec (`src/domain/share-url.ts`), clipboard copy with manual-copy fallback reuse, incoming link hydration taking precedence over `localStorage`, automatic `history.replaceState` cleanup on first user edit (no Back-button pollution), and graceful recovery with notice banner on malformed links.
2. **Interactive Empty Slots (US2)**: Upgrade passive empty spread placeholders into accessible draw-trigger buttons (`01`–`05`).
3. **Concealed Deal & Progressive Reveal (US3)**: Optional "Deal face-down" switch (`dealFaceDown`), per-card `revealed` state reusing the existing GPU-composited 3D flip card, "Reveal All" staggered cascade, and strict spoiler protection across screen-reader labels, detail Prev/Next navigation, and Discussion Guide export.
4. **Single-Card Redraw / Mulligan (US4)**: Pure `redrawCard` domain transition with transient `discardedPool` auto-recycling (never re-draws the just-replaced card, never dead-ends), preserving slot modifiers, accessible from both slot controls and `CardDetailDialog`.
5. **Card Reordering (US5)**: Pure `reorderCards` domain transition driven by both native HTML5 Drag-and-Drop and accessible `←`/`→` move buttons (keyboard & mobile friendly), keeping cards, modifiers, reveal states, detail view, guide export, and share URLs synchronized.
6. **Tactile Deck Shuffle Feedback (US6)**: Non-blocking `< 600 ms` GPU-composited deck riffle animation on `New Reading`, keyed via `shuffleVersion`, honoring `prefers-reduced-motion`.

## Technical Context

**Language/Version**: TypeScript 5.8 (`strict: true`, `noUncheckedIndexedAccess: true`) + React 19 + CSS3 custom properties  
**Primary Dependencies**: `react`, `react-dom`, `motion` (`motion/react`), Vite 6 — **zero new runtime or dev dependencies required**  
**Storage**: Browser `localStorage` (`bookclub-tarot:reading:v1`, backward-compatible extension) + self-contained URL hash fragment (`#r=1....`)  
**Testing**: Vitest 3 + React Testing Library + `vitest-axe` (unit & integration), Playwright + `@axe-core/playwright` (E2E across 4 viewports)  
**Target Platform**: Modern evergreen desktop & mobile browsers (GitHub Pages static deployment, `base: './'`)  
**Project Type**: Static client-side single-page web application  
**Performance Goals**: 60fps GPU-composited card flips, drag feedback, and `< 600 ms` non-blocking deck shuffle; zero layout shift (`CLS = 0`); instant URL encode/decode (`< 1 ms`)  
**Constraints**: Zero backend services; zero new dependencies; WCAG AA contrast & keyboard navigation; `>= 44×44 px` mobile touch targets; 100% IT/EN bilingual parity; `prefers-reduced-motion` compliance; zero `dangerouslySetInnerHTML`  
**Scale/Scope**: 22 Major Arcana cards, 1–5 spread slots, 5 narrative modifiers, single-user/shared-link reading sessions

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Pre-Design Check | Post-Design Re-Evaluation |
| --- | --- | --- |
| **I. Code Quality & Clean Architecture** | PASS — Pure domain logic stays in `src/domain/`, persistence in `src/storage/`, state orchestration in `src/hooks/`, presentation in `src/components/`. | PASS — New `src/domain/share-url.ts` is pure and DOM-free; `reading.ts` owns all state invariants; zero lint/type/style warnings expected. |
| **II. Comprehensive Testing Discipline** | PASS — Unit tests for URL codec & domain transitions, RTL integration tests for every flow & axe check, Playwright E2E across all 4 viewports. | PASS — Every FR (FR-001..FR-017) and SC (SC-001..SC-006) maps to deterministic unit, integration, and E2E assertions with injectable `storage`, `rng`, `copyFn`, and `shareHash`. |
| **III. Maintainability & Sustainable Simplicity** | PASS — Zero new libraries; reuses existing 3D card markup, `ModalDialog`, `CopyFallbackDialog`, and `sessionReducer`. | PASS — Native HTML5 DnD + accessible `←`/`→` controls avoid heavy DnD dependencies; compact `#r=1.` grammar needs no compression library; `PersistedReadingV1` remains v1-compatible. |
| **IV. Exceptional UX & Accessibility** | PASS — Full keyboard parity, screen-reader announcements, spoiler-free concealed labels, `>= 44px` mobile touch targets, `prefers-reduced-motion`. | PASS — Verified focus continuity on reorder & redraw, non-blocking shuffle, manual-copy fallback for blocked clipboard, and zero Back-history pollution. |
| **V. Visual Craft & Graphic Excellence** | PASS — Uses centralized Midnight Celestial & Art Nouveau tokens in `src/styles/tokens.css`, GPU-composited motion in `src/motion/presets.ts`. | PASS — Deck shuffle layers, face-down reveal cue, interactive empty-slot glow, and compact slot action bar preserve card artwork clarity across all viewports. |

**Gate Result**: **PASS** (zero violations, no waivers required).

## Project Structure

### Documentation (this feature)

```text
specs/004-shareable-url-table-ritual/
├── plan.md                              # This file
├── research.md                          # Phase 0 architectural decisions
├── data-model.md                        # Extended domain types, URL payload & invariants
├── quickstart.md                        # Validation scenarios & test commands
├── checklists/
│   └── requirements.md                  # 16/16 Spec quality checklist
└── contracts/
    ├── share-url-contract.md            # Pure URL encode/decode & validation contract
    └── table-ritual-contract.md         # Domain actions & UI/a11y selector contract
```

### Source Code (repository root)

```text
src/
├── App.tsx                              # Wire shareHash prop, share fallback dialog, new handlers & focus management
├── data/
│   └── i18n.ts                          # Bilingual IT/EN copy for share, empty slots, face-down, redraw, reorder, notices
├── domain/
│   ├── types.ts                         # Extend DrawnSlot (revealed), ReadingState (dealFaceDown, discardedPool), PersistedReadingV1
│   ├── reading.ts                       # Add setDealFaceDown, revealCard, revealAllCards, redrawCard, reorderCards; spoiler-safe detail nav
│   ├── discussion-guide.ts              # Spoiler-safe filtering (revealed cards only)
│   └── share-url.ts                     # NEW: Pure encodeShareHash, buildShareUrl, decodeShareHash
├── storage/
│   └── session-storage.ts               # Backward-compatible load/save for revealed[] and dealFaceDown
├── hooks/
│   └── useReadingSession.ts             # Incoming share hydration, replaceState cleanup, new actions, shuffleVersion, shareStatus/Notice
├── motion/
│   └── presets.ts                       # Add face-down deal pose, reveal stagger, and <600ms deck shuffle keyframes
├── components/
│   ├── DeckAltar.tsx                    # Shuffle animation layers, face-down toggle, Reveal All, Share Spread, banners
│   ├── SpreadGrid.tsx                   # Drag-and-drop coordination & pass-through handlers
│   ├── SpreadSlot.tsx                   # Interactive empty slot button, slot action bar (← / ↻ / →), DnD handlers
│   ├── TarotCard.tsx                    # Face-down/face-up 3D flip support, spoiler-free concealed aria/markup
│   ├── CardDetailDialog.tsx             # Redraw card button in artwork col & revealed-only Prev/Next nav
│   ├── CardArtworkLightbox.tsx          # Revealed-only Prev/Next nav
│   └── CopyFallbackDialog.tsx           # Generalized title/hint props for both Guide & Share Link manual copy
└── styles/
    ├── layout.css                       # Styles for face-down switch, share/warning banners, empty-slot-btn, slot-actions-bar, DnD highlights, deck shuffle
    ├── card.css                         # Back-face reveal cue & face-down focus/hover styles
    └── dialog.css                       # Redraw button styling inside CardDetailDialog artwork column

tests/
├── unit/
│   ├── share-url.test.ts                # NEW: Encode/decode round-trips, corruption, duplicates, >5 cards, locales
│   ├── reading.test.ts                  # Extend: face-down, reveal/revealAll, redraw + pool recycling, reorder, spoiler-safe stepping
│   ├── discussion-guide.test.ts         # Extend: spoiler-free filtering with face-down cards
│   └── session-storage.test.ts          # Extend: legacy v1 compatibility + revealed/dealFaceDown persistence
├── integration/
│   ├── shareable-url.test.tsx           # NEW: Share copy + fallback, URL hydration precedence, edit-then-reload replaceState, invalid link notice
│   ├── table-ritual.test.tsx            # NEW: Empty slot draw, face-down + reveal + reveal-all, redraw (slot & dialog), reorder (buttons & DnD), shuffle non-blocking
│   └── accessibility.test.tsx           # Extend: axe-core checks on new controls, face-down state, and banners
└── e2e/
    └── bookclub-tarot.spec.ts           # Extend: share link E2E, empty slot draw, concealed reveal, redraw, reorder, mobile >=44px touch targets & axe WCAG AA
```

**Structure Decision**: Single-project Vite + React + TypeScript layout following the existing strict separation (`domain/` → `storage/` → `hooks/` → `components/` → `styles/`), adding only one new domain file (`src/domain/share-url.ts`) and focused unit/integration test files.

## Complexity Tracking

No constitution violations or waivers. Zero new dependencies introduced.
