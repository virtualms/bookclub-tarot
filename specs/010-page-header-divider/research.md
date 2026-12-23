# Phase 0 Research: Consistent Celestial Text Separator Across All Pages

**Feature**: `010-page-header-divider` | **Date**: 2026-12-23

## Decision 1: Reuse `CelestialDividerSvg` via a Shared `ModeSectionHeader` Primitive

- **Decision**: Keep `src/components/artwork/CelestialDividerSvg.tsx` as the single vector ornament source of truth (`viewBox="0 0 220 18"`, `aria-hidden="true"`, `focusable="false"`, default class `.celestial-divider`) and introduce a small, strictly typed `src/components/ModeSectionHeader.tsx` component used by both `AlbumView` and `SettingsView` to render the emblem + `<h1>` row, `<CelestialDividerSvg />`, and `<p className="mode-section-subtitle">`.
- **Rationale**:
  - `AlbumView` and `SettingsView` currently duplicate the exact `.mode-section-head` / `.mode-section-title-row` / `.mode-section-emblem` / `.mode-section-title` / `.mode-section-subtitle` JSX structure.
  - Consolidating them into `ModeSectionHeader` directly honors Constitution Principle III (consolidating shared UI primitives instead of copy-pasting) and guarantees structurally that every current and future mode section header includes `<CelestialDividerSvg />` between the title row and subtitle.
  - `TarotHeader` stays cleanly decoupled because the Reading page masthead (`.tarot-brand`) lives inside `<header className="tarot-header">` and renders a larger brand `<h1>` (`tarot-title`) without an emblem, already placing `<CelestialDividerSvg />` directly between `.tarot-title` and `.tarot-subtitle`.
- **Alternatives Considered**:
  1. *Inline `<CelestialDividerSvg />` separately in `AlbumView.tsx` and `SettingsView.tsx`*: Works functionally, but keeps the duplicated `.mode-section-head` wrapper structure in two places and makes it easy for future pages to forget the divider.
  2. *Move Album and Settings headers up into `TarotHeader.tsx`*: Would break the semantic `aria-labelledby="album-heading"` / `aria-labelledby="settings-heading"` landmarks on `<section className="album-view">` and `<section className="settings-view">`, and couple `TarotHeader` tightly to every mode's heading copy and icons.

## Decision 2: Styling & Visual Parity Across Mastheads

- **Decision**: Retain the shared `.celestial-divider` CSS rules (`width: min(220px, 60vw)`, `height: 18px`, `color: var(--gold-border)`) and add `display: block; flex: 0 0 auto;` defensively in `src/styles/layout.css` so the ornament never collapses in flex columns or picks up inline baseline descent spacing.
- **Rationale**:
  - Both `.tarot-brand` and `.mode-section-head` already use identical flex-column centering (`display: flex; flex-direction: column; align-items: center; gap: var(--space-2); max-width: 680px;`).
  - Rendering `<CelestialDividerSvg />` as a direct flex child inside `.mode-section-head` automatically yields identical horizontal centering, exact `min(220px, 60vw)` × `18px` sizing, identical `--gold-border` tint, and identical `--space-2` vertical spacing rhythm between title block and subtitle across all three pages.
  - On narrow `320px` viewports, `min(220px, 60vw)` resolves to `192px`, comfortably centered inside the content width with zero horizontal overflow even when localized titles or subtitles wrap onto multiple lines.
- **Alternatives Considered**:
  1. *Custom CSS pseudo-elements or border lines*: Would fail visual parity with the bespoke four-point star and accent dots of `CelestialDividerSvg` and violate Constitution Principle V.
  2. *Per-page custom divider widths*: Would break visual uniformity across pages (`FR-002` / `SC-002`).

## Decision 3: Accessibility, Presentation Mode, and Scope Boundaries

- **Decision**: Keep `CelestialDividerSvg` purely decorative (`aria-hidden="true"`, `focusable="false"`), keep Presentation Mode hiding `TarotHeader` (and therefore its divider) when `activeMode === 'reading' && isPresentationMode`, and exclude transient modal/lightbox overlays from page-masthead changes.
- **Rationale**:
  - Matches `FR-005`, `FR-006`, and existing Presentation Mode tests (`tests/integration/icebreaker-presentation.test.tsx` and `tests/integration/modes-album-settings.test.tsx`).
  - Prevents screen readers from announcing decorative dividers and avoids adding non-interactive tab stops.
- **Alternatives Considered**:
  1. *Add `role="separator"` to the SVG*: Unnecessary and noisy for screen-reader users between a heading and its immediately related subtitle; `aria-hidden="true"` is the accessible pattern for purely ornamental visual flourishes.
