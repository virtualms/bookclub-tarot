# Phase 0 Research: Alchemical Top Navigation Bar, Card Album & Settings Modes

**Feature**: `008-alchemical-modes-album` | **Date**: 2026-12-22

## Design Decisions

### Decision 1: Three Bespoke Vector Alchemical Symbols in `src/components/icons/UiIcons.tsx`

- **Decision**: Craft three crisp 24×24 geometric SVG alchemical emblems following the exact `stroke="currentColor"`, `strokeWidth={2}` specification of `UiIcons.tsx`:
  - **`AlchemySunIcon` (Lettura Tarocchi / Tarot Reading)**: Classical Sun / Gold emblem — outer circle (`r=8.5`) with a centered solid point (`r=2.2`).
  - **`AlchemyStoneIcon` (Album)**: Classical Philosopher's Stone emblem — outer circle (`r=9`) enclosing an inscribed upward equilateral triangle and inner circle (`r=2.6`), symbolizing the Magnum Opus / complete 22-Arcana collection.
  - **`AlchemyMercuryIcon` (Settings)**: Classical Mercury / Quicksilver emblem — crescent horns atop a central circle above a small cross, symbolizing calibration, adaptability, and system control.
- **Rationale**: Each silhouette is unmistakably alchemical, razor-sharp at 18–20px across high-DPI and standard displays, visually distinct at a glance, and avoids ambiguous glyphs (such as a plain crescent moon that users frequently misread as a dark-mode toggle).
- **Alternatives considered**:
  - Unicode alchemical characters (`☉`, `☿`, `🜃`): Rejected — inconsistent font availability across Linux/Windows/Android and uneven vertical alignment; violates Constitution Principle V (crisp vector SVG iconography).
  - Plain crescent moon for Album: Rejected — widely associated with dark/light theme toggles in modern web top bars.

### Decision 2: Clean Separation Between Reading Detail Dialog & Read-Only Album Inspection Dialog

- **Decision**: Create dedicated lightweight components `AlbumCardDialog.tsx` and `AlbumLightbox.tsx` that reuse `ModalDialog`, `ArtNouveauFrameSvg`, `UiIcons.tsx`, and existing `.dialog-*` / `.lightbox-*` CSS classes rather than overloading `CardDetailDialog` / `CardArtworkLightbox` with conditional reading-vs-album branches.
- **Rationale**: `CardDetailDialog` manages spread-slot indices, narrative modifiers, card-level icebreaker highlighting, and redraw focus restoration. Keeping Album inspection separate guarantees zero chance of mutating an active spread while browsing the Album (FR-004, FR-007) and keeps both components simple and single-responsibility (Constitution Principles I & III).
- **Alternatives considered**:
  - Adding an `albumMode?: boolean` prop to `CardDetailDialog` and `CardArtworkLightbox`: Rejected — couples spread-slot index state (`ReadingState.activeCardIndex`) with album `CardId` state and adds branching complexity.

### Decision 3: Backward-Compatible In-App Reduced-Motion Persistence

- **Decision**: Extend `PersistedReadingV1` with an optional `reduceMotion?: boolean` field (defaulting to `false` when absent or invalid in legacy payloads). Wire it simultaneously to `<MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>` and a `[data-reduced-motion="true"]` attribute on `document.documentElement` / `.tarot-shell` whose CSS rules mirror `@media (prefers-reduced-motion: reduce)`.
- **Rationale**: Ensures that enabling "Riduci animazioni" / "Reduce animations" in Settings immediately suppresses BOTH Motion JS springs/flips AND CSS hover lifts/rotations, persists reliably across reloads without breaking existing `v1` storage payloads, and still respects OS-level `prefers-reduced-motion: reduce` automatically when the toggle is off.
- **Alternatives considered**:
  - Separate `localStorage` key for preferences: Rejected — splits state persistence and complicates test storage injection (`BookclubTarotAppProps.storage`).
  - Only wiring `<MotionConfig>` without CSS attribute: Rejected — leaves CSS hover lifts and icon rotations active even when the user explicitly chose "Reduce animations".

### Decision 4: Top Bar Composition & Compact Mobile Ergonomics (`320px–1440px+`)

- **Decision**: Place `<nav className="mode-nav">` (3 alchemical mode pills) and the compact `.lang-switch` (`IT` / `EN`) in a clean `.tarot-topbar` bar at the top of `.tarot-shell`. On desktop/tablet (`> 760px`), `.mode-nav` sits centered/leading and `.lang-switch` sits at the trailing edge on one sleek row. On mobile (`<= 760px`), `.mode-nav` displays all 3 alchemical mode buttons evenly across a full-width pill bar with `>= 44×44px` touch targets (concise label below or beside each alchemical symbol, adapting smoothly at `320px`) while `.lang-switch` sits neatly right-aligned above or beside it with zero horizontal overflow.
- **Rationale**: Preserves one-tap access to all 3 modes AND live `IT`/`EN` switching on every viewport while keeping the top bar clean, symmetrical, and strictly `<= 100vw` even on 320px screens.
- **Alternatives considered**:
  - Hamburger menu on mobile: Rejected — hides the 3 primary modes behind an extra tap when 3 compact alchemical tabs fit comfortably in a single row.
  - Removing `IT / EN` from the top bar completely: Rejected — FR-011 explicitly requires keeping quick language switching accessible without regression.
