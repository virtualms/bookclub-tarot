# Phase 0 Research: Streamlined Intuitive UX & Icon-First Controls

**Feature**: `007-streamline-intuitive-ux` | **Date**: 2026-12-22

## Design Decisions

### Decision 1: Unified Internal SVG Icon Module (`src/components/icons/UiIcons.tsx`) vs. External Icon Library or Unicode Glyphs

- **Decision**: Introduce a single, lightweight internal module `src/components/icons/UiIcons.tsx` exporting crisp 24×24 stroke SVG components (`CloseIcon`, `RedrawIcon`, `ArrowLeftIcon`, `ArrowRightIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ExpandIcon`, `FullscreenIcon`, `LinkIcon`, `CopyIcon`, `CheckIcon`) with consistent `stroke="currentColor"`, `strokeWidth={2}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, and `aria-hidden="true"`.
- **Rationale**: Eliminates cross-platform Unicode glyph inconsistency (`✕`, `↻`, `←`, `→`, `⤢` render at different baselines/weights across Linux, macOS, Windows, iOS, and Android), satisfies Constitution Principle V (crisp vector SVG iconography) and Principle III (zero new npm dependencies, consolidated UI primitives), and deduplicates inline SVGs already present in `DeckAltar.tsx`.
- **Alternatives considered**:
  - Adding `lucide-react`: Rejected — adds a third-party dependency for only ~10 geometric icons, violating YAGNI.
  - Keeping raw Unicode characters (`✕`, `↻`, `←`, `→`, `⤢`): Rejected — inconsistent font metrics and stroke weights across platforms and mismatched against `DeckAltar`'s vector icons.

### Decision 2: Deck Stack Full State & Mobile Presentation Without Bottom Cue Pill

- **Decision**: Remove `[data-testid="deck-cue"]` completely from `DeckStack.tsx`. Communicate availability through the tactile stacked-card styling, pointer cursor, hover lift, and golden glow; communicate full spread (5/5) through dimmed opacity (`0.52`), `disabled` state, suppressed hover motion, and localized `aria-label` + `title` tooltip (`deckLimitReached`). On mobile (`<= 760px`), retain the compact `.slot-header` (`Mazzo` / `Deck`) cleanly alongside the `78px` deck stack so the tabletop deck remains clearly anchored and oriented without any instructional text.
- **Rationale**: Directly fulfills FR-001 while maintaining immediate visual clarity on both desktop and mobile viewports with zero layout shift between 0..4 and 5 drawn cards.
- **Alternatives considered**:
  - Hiding the deck completely at 5/5: Rejected — causes horizontal layout shift in the spread grid and violates the edge-case requirement to stay anchored in place.
  - Keeping `"Stesa completa"` only when full: Rejected — FR-001 explicitly requires zero bottom text cue badges beneath the deck in all states.

### Decision 3: Icebreaker Spotlight Header Layout for Top-Right `X` Dismiss

- **Decision**: Wrap `.icebreaker-spotlight__meta` and the dismiss button in a `.icebreaker-spotlight__head` flex header (`justify-content: space-between; align-items: flex-start; gap: var(--space-3)`), placing the circular icon-only `X` button (`data-action="icebreaker-dismiss"`) in the upper-right corner and keeping `.icebreaker-spotlight__actions` strictly for `"Un altro spunto"` / `"Pick another"` and `"Apri carta"` / `"Open card"`.
- **Rationale**: Matches universal banner/card dismissal ergonomics (top-right `X`) while giving the quote and two primary actions cleaner visual focus and fewer wrapping buttons on mobile.
- **Alternatives considered**:
  - Leaving the icon-only `X` inside the bottom action bar: Rejected — breaks standard card-dismiss spatial expectation and mixes a close glyph with labeled action pills.

### Decision 4: Discreet Corner Zoom Badge on Card Detail Artwork

- **Decision**: Replace the centered bottom pill `.dialog-zoom-cue` (`⤢ Ingrandisci` / `⤢ Full view`) inside `CardDetailDialog` with a compact `34×34px` circular translucent corner icon badge (`.dialog-zoom-badge`) anchored at bottom-right (`right: 0.65rem; bottom: 0.65rem;`) containing `<ExpandIcon size={16} />`, paired with `aria-label` and `title` on the enclosing artwork button.
- **Rationale**: Keeps the center and focal area of every tarot illustration completely unobstructed while signaling zoomability immediately on both pointer and touch devices.
- **Alternatives considered**:
  - Hover-only zoom icon: Rejected — invisible on touch devices (iOS/Android), hurting discoverability.
  - Keeping a text pill: Rejected — directly conflicts with FR-007 and the user's low-clutter UX direction.

### Decision 5: Compact Icon-Only Navigation Footers in Card Detail & Lightbox

- **Decision**: Render previous/next navigation buttons in both `CardDetailDialog` and `CardArtworkLightbox` as clean circular icon-only buttons (`btn btn--secondary btn--icon`) containing `<ChevronLeftIcon />` and `<ChevronRightIcon />` with localized `aria-label` and `title` tooltips, keeping fixed circular dimensions (`44×44px` on desktop, `45×45px` on mobile) centered with balanced gap rather than full-width stretched mobile grid cells.
- **Rationale**: Gives maximum viewport area to tarot artwork (especially in the lightbox and on compact phones), ensures fixed non-jittering button geometry during rapid stepping, and guarantees `>=44×44px` touch targets across all breakpoints.
- **Alternatives considered**:
  - Full-width 2-column stretched icon buttons on mobile: Rejected — visually awkward for single chevron icons and wastes horizontal chrome.
