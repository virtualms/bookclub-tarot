# UI & Accessibility Contract: Consistent Celestial Text Separator Across All Pages

**Feature**: `010-page-header-divider` | **Date**: 2026-12-23 | **Spec**: [../spec.md](../spec.md)

## 1. Component Contracts

### `CelestialDividerSvg` (`src/components/artwork/CelestialDividerSvg.tsx`)

- **Props**: `{ readonly className?: string }` (defaults to `'celestial-divider'`)
- **Markup**: Inline `<svg className={className} viewBox="0 0 220 18" fill="none" aria-hidden="true" focusable="false">` containing two horizontal rules, centered four-point star path, and two flanking dots using `currentColor`.
- **Styling (`src/styles/layout.css`)**:
  - `display: block;`
  - `flex: 0 0 auto;`
  - `width: min(220px, 60vw);`
  - `height: 18px;`
  - `color: var(--gold-border);`

### `ModeSectionHeader` (`src/components/ModeSectionHeader.tsx`)

- **Props**:
  - `headingId: string`
  - `title: string`
  - `subtitle: string`
  - `emblem: ReactNode`
- **Markup Order** (direct children of `<div className="mode-section-head">`):
  1. `<div className="mode-section-title-row">` containing `<span className="mode-section-emblem" aria-hidden="true">{emblem}</span>` and `<h1 id={headingId} className="mode-section-title">{title}</h1>`
  2. `<CelestialDividerSvg />`
  3. `<p className="mode-section-subtitle">{subtitle}</p>`

### Page Integrations

- **`TarotHeader` (`src/components/TarotHeader.tsx`)**:
  - When `activeMode === 'reading'` (and not in Presentation Mode), renders `.tarot-brand` with `[h1.tarot-title, CelestialDividerSvg, p.tarot-subtitle]`.
  - When `activeMode !== 'reading'`, `.tarot-brand` is not rendered (avoiding duplicate dividers on Album and Settings).
- **`AlbumView` (`src/components/AlbumView.tsx`)**:
  - Replaces inline `.mode-section-head` block with `<ModeSectionHeader headingId="album-heading" title={copy.albumTitle} subtitle={copy.albumSubtitle} emblem={<AlchemyStoneIcon size={24} />} />`.
  - Remains mounted regardless of `query` or `cards.length === 0`.
- **`SettingsView` (`src/components/SettingsView.tsx`)**:
  - Replaces inline `.mode-section-head` block with `<ModeSectionHeader headingId="settings-heading" title={copy.settingsTitle} subtitle={copy.settingsSubtitle} emblem={<AlchemyMercuryIcon size={24} />} />`.

## 2. Visual, Responsive & Accessibility Guarantees

| Requirement | Verification Target |
| --- | --- |
| **FR-001 / FR-004** | Exactly `1` visible `svg.celestial-divider` on Reading (normal), Album, and Settings; `0` in Presentation Mode |
| **FR-002** | `svg.celestial-divider` rendered dimensions (`width`, `height`), computed `color`, and horizontal centering relative to its masthead container match across Reading, Album, and Settings (tolerance `<= 1px`) |
| **FR-003** | On Album and Settings, `divider.top >= titleRow.bottom - 1` and `subtitle.top >= divider.bottom - 1` (strictly between title+emblem row and subtitle) |
| **FR-005** | Entering Presentation Mode hides `TarotHeader` and removes `svg.celestial-divider` (`count === 0`); exiting restores `count === 1` |
| **FR-006** | `aria-hidden="true"`, `focusable="false"`, no `tabindex`, `0` WCAG AA violations via `axe-core` on Reading, Album, and Settings |
| **FR-007** | Across `1440×900`, `768×1024`, `390×844`, and `320×667`, divider stays fully within viewport bounds with `documentElement.scrollWidth <= documentElement.clientWidth` |
