# Data Model: Streamlined Intuitive UX & Icon-First Controls

**Feature**: `007-streamline-intuitive-ux` | **Date**: 2026-12-22

No domain state (`ReadingState`), persistence (`PersistedReadingV1`), or shareable URL (`#r=`) schemas change in this feature. All changes are strictly presentation-layer icon primitives, component props/markup, and localized UI copy (`UiDictionary`).

## 1. Shared Icon Primitives (`src/components/icons/UiIcons.tsx`)

### `UiIconProps`

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `size` | `number \| undefined` | Optional positive integer; default `18` | Sets explicit SVG `width` and `height` to prevent layout shift |
| `className` | `string \| undefined` | Optional CSS class string | Appended to base `btn__icon-svg` class (e.g. `btn__icon-svg--refresh`) |

### Exported Icon Components

All exported icons render a `24×24` viewBox `<svg>` with `fill="none"`, `stroke="currentColor"`, `strokeWidth={2}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, and `aria-hidden="true"`:

- `CloseIcon` — Universal `X` close/dismiss icon (all 6 dismissible surfaces)
- `RedrawIcon` — Circular refresh arrow (tabletop slot redraw, detail dialog redraw, new reading reset)
- `ArrowLeftIcon` — Left directional arrow (slot reorder left)
- `ArrowRightIcon` — Right directional arrow (slot reorder right)
- `ChevronLeftIcon` — Previous card chevron (detail dialog & lightbox navigation)
- `ChevronRightIcon` — Next card chevron (detail dialog & lightbox navigation)
- `ExpandIcon` — Diagonal expand/zoom icon (card detail artwork corner badge)
- `FullscreenIcon` — Corner brackets icon (presentation mode toolbar toggle)
- `LinkIcon` — Chain link icon (share spread toolbar button)
- `CopyIcon` — Overlapping sheets icon (copy discussion guide toolbar button)
- `CheckIcon` — Confirmation checkmark (floating copy/share status toast)

## 2. `UiDictionary` Updates (`src/data/i18n.ts`)

### Removed Keys (Dead Code Elimination per Constitution Principle I)

| Field (`UiDictionary.<key>`) | Reason Removed |
|---|---|
| `UiDictionary.deckDrawCue` | Tabletop deck no longer displays `"Tocca per pescare"` / `"Tap to draw"` (FR-001) |
| `UiDictionary.deckFullCue` | Tabletop deck no longer displays `"Stesa completa"` / `"Spread full"` badge (FR-001) |
| `UiDictionary.emptySlotCue` | Empty spread slots no longer repeat `"Tocca per pescare"` / `"Tap to draw"` (FR-002) |
| `UiDictionary.clickCardCue` | Revealed cards no longer repeat `"Apri spunti"` / `"View hints"` (FR-003) |
| `UiDictionary.revealCardCue` | Face-down card backs no longer display `"Rivela"` / `"Reveal"` overlay pill (FR-003) |
| `UiDictionary.icebreakerDismissCta` | Icebreaker spotlight dismiss is now icon-only `X` reusing `closeLabel` (FR-004, FR-005) |
| `UiDictionary.presentationExitCta` | Presentation mode exit is now icon-only `X` using `presentationExitAria` (FR-004) |
| `UiDictionary.zoomArtworkCue` | Card detail artwork zoom is now a corner icon badge using `zoomArtworkAria` (FR-007) |
| `UiDictionary.modifierSectionHint` | Redundant explanatory sentence removed from optional modifier section (FR-009) |

### Updated Keys

| Field (`UiDictionary.<key>`) | Constraints | IT | EN |
|---|---|---|---|
| `UiDictionary.footerNote` | Non-empty concise brand signature without basic click instructions (FR-009) | `'22 Arcani Maggiori per lettori curiosi'` | `'22 Major Arcana for curious readers'` |

### Retained Accessibility & Tooltip Keys (Key Mapping)

| Field (`UiDictionary.<key>`) | Constraints | Used For |
|---|---|---|
| `UiDictionary.closeLabel` | Non-empty localized string (`'Chiudi'` / `'Close'`) | `aria-label` & `title` on CardDetailDialog, CopyFallbackDialog, IcebreakerSpotlight `X` buttons; `title` on Lightbox `X` button |
| `UiDictionary.lightboxCloseAria` | Non-empty localized string | `aria-label` on CardArtworkLightbox `X` button |
| `UiDictionary.dismissNoticeAria` | Non-empty localized string | `aria-label` & `title` on invalid share-link notice `X` button |
| `UiDictionary.presentationExitAria` | Non-empty localized string | `aria-label` & `title` on PresentationBar `X` button |
| `UiDictionary.redrawCardCta` | Non-empty localized string (`'Ripesca'` / `'Redraw'`) | `title` tooltip on icon-only tabletop slot redraw button |
| `UiDictionary.redrawCardAria` | `(position, title) => string` | `aria-label` on tabletop slot redraw button and detail dialog redraw button |
| `UiDictionary.redrawDetailCta` | Non-empty localized string (`'Ripesca carta'` / `'Redraw card'`) | Visible text label retained on standalone CardDetailDialog redraw button (FR-012) |
| `UiDictionary.moveCardLeftAria` | `(position) => string` | `aria-label` & `title` on tabletop slot move-left button |
| `UiDictionary.moveCardRightAria` | `(position) => string` | `aria-label` & `title` on tabletop slot move-right button |
| `UiDictionary.zoomArtworkAria` | `(title) => string` | `aria-label` & `title` on CardDetailDialog zoomable artwork button |
| `UiDictionary.prevCardLabel` | Non-empty localized string | `aria-label` & `title` on icon-only previous-card buttons (CardDetailDialog & Lightbox) |
| `UiDictionary.nextCardLabel` | Non-empty localized string | `aria-label` & `title` on icon-only next-card buttons (CardDetailDialog & Lightbox) |
| `UiDictionary.drawCardAria` | Non-empty localized string | `aria-label` & `title` on DeckStack button when `!isFull` |
| `UiDictionary.deckLimitReached` | Non-empty localized string | `aria-label` & `title` on DeckStack button when `isFull` |
| `UiDictionary.emptySlotDrawAria` | `(position) => string` | `aria-label` on empty spread slot buttons |
| `UiDictionary.cardAriaLabel` | `(pos, num, title, mod) => string` | `aria-label` on revealed tarot card buttons |
| `UiDictionary.cardFaceDownAria` | `(position) => string` | `aria-label` on face-down tarot card buttons |
