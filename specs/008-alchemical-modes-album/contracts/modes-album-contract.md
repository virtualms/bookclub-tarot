# Modes, Album & Settings UI Contract

**Feature**: `008-alchemical-modes-album` | **Date**: 2026-12-22

## 1. Alchemical Top Navigation Bar Contract (FR-001, FR-002, FR-003, FR-011)

- Rendered inside `<header className="tarot-header">` (hidden in Presentation Mode).
- `<nav className="mode-nav" aria-label={copy.modeNavAria}>` contains exactly 3 mode buttons:
  1. `data-action="set-mode" data-mode="reading"` — `<AlchemySunIcon />` + `Lettura Tarocchi` / `Tarot Reading`
  2. `data-action="set-mode" data-mode="album"` — `<AlchemyStoneIcon />` + `Album`
  3. `data-action="set-mode" data-mode="settings"` — `<AlchemyMercuryIcon />` + `Settings`
- Active mode button carries `aria-current="page"` and `.mode-nav__btn--active` styling.
- Quick `.lang-switch` (`IT` / `EN`) remains visible in `.tarot-topbar` alongside `.mode-nav`.
- Switching modes closes any active reading detail dialog/lightbox or album inspection dialog/lightbox so overlays never leak across modes, while leaving `ReadingState.drawn` completely intact.
- Receiving or loading a `#r=...` shareable hash automatically sets `activeMode = 'reading'`.

## 2. Album Mode Contract (FR-005, FR-006, FR-007, FR-008)

- Root container: `<section className="album-view" data-testid="album-view">` with single `<h1>` (`copy.albumTitle`), subtitle, live count badge (`data-testid="album-count"`), and search input (`data-testid="album-search"`).
- Clear search button (`data-action="clear-album-search"`) renders when `query.length > 0` as a crisp icon-only `<CloseIcon />` button with `aria-label` and `title`.
- Card grid: `<ol className="album-grid" data-testid="album-grid">` rendering matching cards in canonical order (`0`..`XXI`).
- Each card button (`data-action="open-album-card" data-card-id={card.id}`) displays unobstructed artwork with `ArtNouveauFrameSvg`, Roman numeral badge, and clean title plate (`aria-label={copy.albumCardAria(card.numeral, card.title[locale])}`).
- Empty search state (`data-testid="album-empty"`) shows message + reset button (`data-action="reset-album-filter"`).
- **Album Inspection Dialog (`AlbumCardDialog`)**:
  - `<dialog aria-labelledby="album-detail-title">` with icon-only `<CloseIcon />` (`data-action="close-album-dialog"`, `aria-label` + `title`), corner `.dialog-zoom-badge` (`data-action="zoom-album-artwork"`), keywords, literary interpretation, and discussion hints.
  - MUST NOT render `[data-action="redraw-detail-card"]` or `.dialog-modifier-section`.
  - When `visibleCards.length > 1`: renders icon-only `<ChevronLeftIcon />` (`data-action="album-prev-card"`) and `<ChevronRightIcon />` (`data-action="album-next-card"`) and handles `ArrowLeft`/`ArrowRight`. When `visibleCards.length <= 1`: hides footer navigation.
  - Closing restores focus to `[data-action="open-album-card"][data-card-id="..."]` for the currently inspected card.
- **Album Lightbox (`AlbumLightbox`)**:
  - `<dialog aria-labelledby="album-lightbox-title">` rendered as a top-layer sibling above `AlbumCardDialog`, zero `ArtNouveauFrameSvg`, icon-only `<CloseIcon />` (`data-action="close-album-lightbox"`), backdrop/artwork click dismiss, icon-only prev/next chevrons (when `visibleCards.length > 1`), broken-image fallback, and layered `Escape` focus restoration back to `[data-action="zoom-album-artwork"]`.

## 3. Settings Mode Contract (FR-009)

- Root container: `<section className="settings-view" data-testid="settings-view">` with single `<h1>` (`copy.settingsTitle`) and organized settings cards:
  1. **Language**: `data-action="settings-set-locale" data-locale="it" | "en"` (`aria-pressed`), synced with top bar `.lang-switch` and persisted.
  2. **Dealing Ritual**: `role="switch"` (`data-action="settings-toggle-face-down"`, `aria-checked={dealFaceDown}`), synced with reading table switch and persisted.
  3. **Animations**: `role="switch"` (`data-action="settings-toggle-reduce-motion"`, `aria-checked={reduceMotion}`), sets `<MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>` and `[data-reduced-motion="true"]`, persisted across reloads.
  4. **Reading Session**: displays current drawn count status and `data-action="settings-reset-reading"` button (disabled when `drawnCount === 0`, triggers `reset()` and emits live-region announcement).
  5. **About the Deck**: concise bilingual deck & local-storage summary.

## 4. Accessibility & Responsive Contract (FR-012)

- Zero `axe-core` WCAG AA violations across all 3 modes and Album overlays.
- Every icon-only button exposes both non-empty localized `aria-label` and `title`.
- Zero horizontal overflow (`scrollWidth <= clientWidth`) across `320px`, `390px`, `768px`, and `1440px` viewports.
- All interactive controls on mobile (`<= 760px`) meet `>= 44×44px` touch targets.
