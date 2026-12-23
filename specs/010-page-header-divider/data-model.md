# Phase 1 Data & UI State Model: Consistent Celestial Text Separator Across All Pages

**Feature**: `010-page-header-divider` | **Date**: 2026-12-23

## Persisted Data Impact

None. This feature is strictly presentational:
- `PersistedReadingV1` (`src/domain/types.ts` / `src/storage/session-storage.ts`) is **unchanged**.
- Shareable URL codec (`#r=...` in `src/domain/share-url.ts`) is **unchanged**.
- Domain entities (`TarotCard`, `DrawnSlot`, `ReadingState`) are **unchanged**.

## UI Presentation State Model

### `PageHeaderMasthead` (View Projection of `AppMode` × `isPresentationMode` × `Locale`)

Each top-level page (`AppMode` in `src/domain/types.ts`) maps to a single visible masthead state:

| `AppMode` | `isPresentationMode` | Host Component | Title Block | Divider Ornament | Subtitle | Visible Count |
| --- | --- | --- | --- | --- | --- | --- |
| `'reading'` | `false` | `TarotHeader` (`.tarot-brand`) | `<h1 className="tarot-title">` (`copy.appTitle`) | `<CelestialDividerSvg />` | `<p className="tarot-subtitle">` (`copy.appSubtitle`) | `1` |
| `'reading'` | `true` | `TarotHeader` unmounted | Hidden (clean table) | Hidden | Hidden | `0` |
| `'album'` | `false` (or inactive in non-reading) | `AlbumView` → `ModeSectionHeader` (`.mode-section-head`) | `.mode-section-title-row` (`AlchemyStoneIcon` + `<h1 id="album-heading">`) | `<CelestialDividerSvg />` | `<p className="mode-section-subtitle">` (`copy.albumSubtitle`) | `1` |
| `'settings'` | `false` (or inactive in non-reading) | `SettingsView` → `ModeSectionHeader` (`.mode-section-head`) | `.mode-section-title-row` (`AlchemyMercuryIcon` + `<h1 id="settings-heading">`) | `<CelestialDividerSvg />` | `<p className="mode-section-subtitle">` (`copy.settingsSubtitle`) | `1` |

### `ModeSectionHeaderProps` (UI Primitive Interface)

| Field | Type | Required | Description & Validation Rules |
| --- | --- | --- | --- |
| `headingId` | `string` | Yes | Unique DOM `id` on `<h1>` referenced by parent `<section aria-labelledby={headingId}>` (`'album-heading'` or `'settings-heading'`) |
| `title` | `string` | Yes | Localized page title (`copy.albumTitle` or `copy.settingsTitle`) |
| `subtitle` | `string` | Yes | Localized introductory subtitle (`copy.albumSubtitle` or `copy.settingsSubtitle`) |
| `emblem` | `ReactNode` | Yes | Decorative alchemical icon rendered inside `.mode-section-emblem` (`aria-hidden="true"`) |

### Invariants

1. **Exact Single-Divider Invariant**: For any active non-presentation page (`activeMode ∈ {'reading', 'album', 'settings'}` with `!isReadingPresentation`), `document.querySelectorAll('svg.celestial-divider').length === 1`.
2. **Presentation Mode Invariant**: When `activeMode === 'reading' && isPresentationMode === true`, `document.querySelectorAll('svg.celestial-divider').length === 0`.
3. **Vertical Ordering Invariant**: Within the active page masthead container (`.tarot-brand` or `.mode-section-head`), the direct child sequence is strictly `[TitleBlock, CelestialDividerSvg, Subtitle]`.
4. **Decorative Accessibility Invariant**: Every rendered `svg.celestial-divider` carries `aria-hidden="true"` and `focusable="false"`, has zero `tabindex` attribute, and contains zero interactive/focusable children.
5. **State Stability Invariant**: Changing `locale` (`'it' <-> 'en'`) or `albumQuery` (including empty-result queries) never unmounts, duplicates, or alters the visual geometry of `svg.celestial-divider`.
