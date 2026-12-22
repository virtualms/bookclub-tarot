# Research & Architectural Decisions: Full-Artwork Card Zoom in Detail View

**Feature**: `003-card-image-zoom` | **Date**: 2026-12-22

This document resolves all technical decisions for adding a one-click full-artwork card zoom lightbox inside Bookclub Tarot's card detail view with zero new runtime dependencies.

---

## R1. Layered Modal Architecture & Escape/Backdrop Isolation

- **Decision**: Render `<CardArtworkLightbox>` as a **sibling native `<dialog>`** via the existing `<ModalDialog>` primitive (mounted immediately after `<CardDetailDialog>` in `src/App.tsx`), using a dedicated `.tarot-dialog--lightbox` variant.
- **Rationale**:
  - Calling `showModal()` on a second native `<dialog>` while `<CardDetailDialog>` is open places `<CardArtworkLightbox>` directly above it in the browser's **Top Layer** without fragile `z-index` stacking hacks or clipping inside `.tarot-dialog { overflow: hidden }`.
  - Native Top Layer automatically marks the underlying `<CardDetailDialog>` `inert` while the lightbox is active and routes the native `cancel` (`Escape`) event exclusively to the topmost dialog—guaranteeing that the first `Escape` closes only the lightbox and a second `Escape` closes the card detail dialog (`FR-004`, Edge Case: Escape key layering).
  - Mounting as a React sibling guarantees that pointer clicks (backdrop click, artwork click) and `keydown` events inside the lightbox never bubble into `<CardDetailDialog>`'s React event handlers.
  - Works consistently in both real browsers (Chromium/Firefox/Safari) and `jsdom` (Vitest + RTL) using `<ModalDialog>`'s existing `showModalSafe` / `closeModalSafe` helpers.
- **Alternatives Considered**:
  - *`position: fixed` overlay nested inside `<CardDetailDialog>`*: Clipped by `.tarot-dialog` layout bounds in some browsers, requires brittle `stopPropagation()` for Escape/backdrop events, and loses native modal inertness.
  - *Third-party lightbox library (e.g. `yet-another-react-lightbox`)*: Unnecessary runtime dependency violating Constitution Principle III (YAGNI) when `<ModalDialog>` + `motion/react` + existing design tokens already cover every requirement cleanly.

---

## R2. Uncropped Full-Viewport Artwork Fit (`FR-002`, `FR-003`, `SC-002`)

- **Decision**: Structure `<CardArtworkLightbox>` as a viewport-bounded flex column (`width: min(1120px, calc(100vw - 1.5rem))`, `height: calc(100dvh - 1.5rem)`) with a non-overlapping compact top bar (position badge, numeral + title, close button), a flexible central artwork stage (`flex: 1 1 auto; min-height: 0;`), an optional bottom navigation bar (`drawn.length > 1`), and an unobstructed `<img>` styled with `max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain;`.
- **Rationale**:
  - `object-fit: contain` combined with `min-height: 0` on the flex stage guarantees that 100% of the artwork's natural aspect ratio fits completely inside any viewport—including tall mobile portrait, compact 320px width, and short mobile landscape (`667×375`)—without cropping, distortion, or overflow.
  - Omitting `<ArtNouveauFrameSvg />` and text scrims inside the lightbox ensures zero decorative elements cover any edge or detail of the illustration (`FR-002`).
  - Wrapping the full image in a clean accessible `<button>` (or clicking the surrounding stage backdrop) lets users dismiss with a single click on either the artwork or the backdrop (`FR-004`).
- **Alternatives Considered**:
  - *CSS `aspect-ratio: 5 / 8` + `object-fit: cover`*: Crops artwork edges if any illustration's natural proportions differ slightly or overflows vertically on short viewports.

---

## R3. Transient State Placement & Synchronization (`FR-006`)

- **Decision**: Keep `isArtworkZoomed: boolean` inside `SessionReducerState` in `src/hooks/useReadingSession.ts` (outside `ReadingState` and `PersistedReadingV1`), exposing `openArtworkZoom()` and `closeArtworkZoom()` alongside existing `stepDetail(delta)`.
- **Rationale**:
  - Keeps `src/domain/types.ts`, `src/domain/reading.ts`, and `src/storage/session-storage.ts` 100% untouched—enlarged view state is transient UI presentation state and never persists across reloads.
  - Calling `stepDetail(-1 | 1)` from `<CardArtworkLightbox>` automatically updates `reading.activeCardIndex`, `detailNavDirection`, and polite screen-reader announcements in one atomic reducer transition, keeping the underlying `<CardDetailDialog>` synchronized in real time (`FR-006`).
  - Both `CLOSE_DETAIL` and `RESET` actions automatically clear `isArtworkZoomed` to `false`, preventing any stale zoomed state on future openings.
- **Alternatives Considered**:
  - *Local `useState` inside `<CardDetailDialog>`*: Would require lifting refs/portals awkwardly or nesting dialogs inside `<CardDetailDialog>`, complicating sibling Top Layer rendering and screen-reader announcements.

---

## R4. Interactive Detail Trigger, Focus Restoration & Motion (`FR-001`, `FR-005`, `FR-008`)

- **Decision**:
  - Upgrade the card artwork container in `<CardDetailDialog>` to an interactive `<button type="button" data-action="zoom-artwork">` with a subtle, high-contrast localized cue (`⤢ Ingrandisci` / `⤢ Full view`), `cursor: zoom-in`, and a forwarded ref (`artworkTriggerRef`) so closing `<CardArtworkLightbox>` always restores focus directly to the trigger button (`FR-005`).
  - Add `LIGHTBOX_SURFACE_VARIANTS` and `getLightboxArtworkVariants(direction)` to `src/motion/presets.ts`, animating `opacity` and `y`/`x` without shrinking interactive controls below 1.0 scale (preserving `>= 45px` mobile touch targets from frame 0, automatically simplified under `<MotionConfig reducedMotion="user">`).
- **Rationale**:
  - Preserves exact WCAG AA contrast, keyboard discoverability, `< 150ms` perceived open latency (`SC-001`), and zero subpixel touch-target flakiness on mobile viewports.
- **Alternatives Considered**:
  - *Separate "Zoom" button below the image only*: Forces extra visual clutter and fails the user's request to enlarge directly by clicking the card itself. Making the entire card artwork frame the button with a clear unobtrusive cue satisfies both intuitive clickability and keyboard accessibility.

---

## R5. Broken-Image Fallback & Bilingual Localization (`FR-007`, `FR-010`)

- **Decision**:
  - Extend `UiDictionary` in `src/data/i18n.ts` with localized Italian (default) and English copy for the enlarge cue, trigger ARIA label, lightbox close label, artwork click-to-close ARIA label, broken-image fallback copy, and screen-reader open announcement.
  - Track `brokenCardId` per `card.id` inside `<CardArtworkLightbox>`; when `onError` fires, hide the broken `<img>` cleanly and display an accessible Midnight Celestial fallback panel containing the card numeral, title, `card.visualDescription[locale]`, and localized unavailable message—with zero console errors and the close control always operable.
- **Rationale**:
  - Directly satisfies `FR-007` and `FR-010` while matching the existing resilient pattern already proven in `<TarotCard>` and `<CardDetailDialog>`.
