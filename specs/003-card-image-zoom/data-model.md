# Data Model: Full-Artwork Card Zoom in Detail View

**Feature**: `003-card-image-zoom` | **Date**: 2026-12-22

This feature introduces transient UI lightbox state inside `useReadingSession` and localized UI dictionary fields in `src/data/i18n.ts`, while leaving all persisted domain schemas (`TarotCard`, `DrawnSlot`, `ReadingState`, `PersistedReadingV1`) completely unchanged.

---

## 1. Transient UI State Extension (`src/hooks/useReadingSession.ts`)

### `ArtworkZoomState` (field on `SessionReducerState` / `UseReadingSessionResult`)

| Field | Type | Validation / Invariants |
|---|---|---|
| `isArtworkZoomed` | `boolean` | Defaults to `false`. Can only be `true` when `ReadingState.activeCardIndex !== null` and `ReadingState.drawn[activeCardIndex]` exists. Automatically coerced to `false` on `CLOSE_DETAIL` and `RESET`. Never written to `PersistedReadingV1`. |

---

## 2. Localized Copy Extension (`src/data/i18n.ts`)

### `UiDictionary` (new fields in both `it` and `en` dictionaries)

| Field | Type | Validation / Invariants |
|---|---|---|
| `zoomArtworkCue` | `string` | Concise visible cue on detail artwork trigger (`'Ingrandisci'` / `'Full view'`) |
| `zoomArtworkAria` | `(title: string) => string` | Accessible button label describing full-artwork zoom action for the given card title |
| `lightboxCloseAria` | `string` | Accessible label for closing only the enlarged artwork view |
| `lightboxArtworkClickAria` | `(title: string) => string` | Accessible label indicating clicking the enlarged artwork closes the lightbox and returns to details |
| `lightboxBrokenFallback` | `string` | User-friendly fallback message when a card illustration fails to load in the lightbox |
| `announceZoomOpened` | `(title: string) => string` | Polite screen-reader announcement emitted when the enlarged view opens |

---

## 3. State Transitions

| Trigger | Precondition | Next State | Side Effects & Focus |
|---|---|---|---|
| **Open Artwork Zoom** (`OPEN_ARTWORK_ZOOM`) | `reading.activeCardIndex !== null` and target slot exists | `isArtworkZoomed = true`; `detailNavDirection = 0`; `announcement` updated with `announceZoomOpened(title)` | Opens sibling `<ModalDialog>` in Top Layer; focuses lightbox close button |
| **Step Card in Lightbox** (`STEP_DETAIL`) | `isArtworkZoomed === true` and `reading.drawn.length > 1` | `reading.activeCardIndex` advances `(idx + delta + len) % len`; `detailNavDirection = delta`; `isArtworkZoomed` remains `true`; `announcement` updated with new card position & title | Lightbox artwork & caption update with directional Motion transition; underlying `<CardDetailDialog>` stays synchronized on the new card |
| **Close Artwork Zoom** (`CLOSE_ARTWORK_ZOOM`) | `isArtworkZoomed === true` | `isArtworkZoomed = false`; `reading.activeCardIndex` preserved | Closes only `<CardArtworkLightbox>`; underlying `<CardDetailDialog>` remains open; focus restores to `[data-action="zoom-artwork"]` trigger button |
| **Close Card Detail** (`CLOSE_DETAIL`) | `reading.activeCardIndex !== null` | `reading.activeCardIndex = null`; `isArtworkZoomed = false` | Closes detail dialog; focus restores to triggering spread card button |
| **Reset Reading** (`RESET`) | Any state | `reading` cleared to empty spread; `isArtworkZoomed = false` | Closes any open dialogs cleanly |
| **Switch Locale** (`SET_LOCALE`) | Any state (including `isArtworkZoomed === true`) | `reading.locale` updated; `isArtworkZoomed` preserved | All lightbox labels, title, alt text, and fallback copy update live |
