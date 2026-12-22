# Data Model: Alchemical Top Navigation Bar, Card Album & Settings Modes

**Feature**: `008-alchemical-modes-album` | **Date**: 2026-12-22

## 1. Domain & Navigation Types (`src/domain/types.ts`)

### `AppMode`

| Field / Type | Constraints | Notes |
|---|---|---|
| `AppMode` | Union literal: `'reading' \| 'album' \| 'settings'` | Transient top-level workspace mode; defaults to `'reading'` on initial load and whenever a shared `#r=` link is hydrated |

### `PersistedReadingV1` (Backward-Compatible Extension)

| Field (`PersistedReadingV1.<field>`) | Type | Constraints | Notes |
|---|---|---|---|
| `PersistedReadingV1.version` | `1` | Literal `1` | Existing schema version (unchanged) |
| `PersistedReadingV1.locale` | `Locale` | `'it' \| 'en'`; defaults to `'it'` | Persisted interface language (synced with top bar & Settings) |
| `PersistedReadingV1.drawnCardIds` | `readonly CardId[]` | Unique valid IDs, `length <= 5` | Existing drawn spread persistence |
| `PersistedReadingV1.modifiers` | `readonly (ModifierId \| null)[] \| undefined` | Optional array aligned to `drawnCardIds` | Existing modifier persistence |
| `PersistedReadingV1.revealed` | `readonly boolean[] \| undefined` | Optional array aligned to `drawnCardIds` | Existing face-down state persistence |
| `PersistedReadingV1.dealFaceDown` | `boolean \| undefined` | Optional boolean; defaults to `false` | Persisted dealing preference (synced with reading table & Settings) |
| `PersistedReadingV1.reduceMotion` | `boolean \| undefined` | Optional boolean; defaults to `false` when missing or non-boolean | Persisted in-app reduced-motion preference controlled from Settings |

## 2. Session Storage (`src/storage/session-storage.ts`)

### `RestoredSession` & `SaveReadingSessionInput`

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `RestoredSession.reduceMotion` | `boolean` | Required boolean (`false` fallback on missing/invalid/corrupt data) | Restored into `useReadingSession` even when a `#r=` share hash hydrates the spread |
| `SaveReadingSessionInput.reduceMotion` | `boolean \| undefined` | Optional boolean (`=== true` normalized on save) | Persisted alongside `locale`, `drawn`, and `dealFaceDown` |

## 3. Album Domain Logic (`src/domain/album.ts`)

### `AlbumViewState` (Managed in `App.tsx`)

| Field (`AlbumViewState.<field>`) | Type | Constraints | Notes |
|---|---|---|---|
| `AlbumViewState.query` | `string` | Free-text search string; trimmed/normalized for matching | Cleared via inline clear button or empty-state reset button |
| `AlbumViewState.activeCardId` | `CardId \| null` | Valid `CardId` in `TAROT_DECK` or `null` | Opens `AlbumCardDialog` when non-null; cleared when leaving Album mode |
| `AlbumViewState.isLightboxOpen` | `boolean` | Only `true` when `activeCardId !== null` | Opens `AlbumLightbox` above `AlbumCardDialog` |
| `AlbumViewState.navDirection` | `-1 \| 0 \| 1` | Directional transition hint | Controls slide direction when stepping cards in `AlbumCardDialog` / `AlbumLightbox` |

### Pure Helpers

- `filterAlbumCards(deck: readonly TarotCard[], query: string, locale: Locale): readonly TarotCard[]` — Returns cards in canonical ascending `arcanaNumber` (`0`..`21`) matching case-insensitive, diacritic-normalized `query` against `card.title[locale]`, `card.numeral`, `String(card.arcanaNumber)`, or any entry in `card.keywords[locale]`. Empty/whitespace `query` returns all 22 cards.
- `stepAlbumCardId(cards: readonly TarotCard[], currentId: CardId, delta: -1 | 1): CardId | null` — Returns the next/previous card ID cyclically within `cards`, or `null` if `cards.length < 2` or `currentId` is not present.

## 4. New Shared Icons (`src/components/icons/UiIcons.tsx`)

- `AlchemySunIcon` — Alchemical Sun / Gold emblem (Tarot Reading mode)
- `AlchemyStoneIcon` — Alchemical Philosopher's Stone emblem (Album mode)
- `AlchemyMercuryIcon` — Alchemical Mercury / Quicksilver emblem (Settings mode)
- `SearchIcon` — Magnifying lens icon for the Album search field

All accept `UiIconProps` (`size?: number`, `className?: string`) and render `24×24` vector `<svg>` with `aria-hidden="true"`.

## 5. `UiDictionary` Additions (`src/data/i18n.ts`)

| Key (`UiDictionary.<key>`) | Constraints | IT | EN |
|---|---|---|---|
| `UiDictionary.modeNavAria` | Non-empty localized `<nav>` label | `'Modalità applicazione'` | `'Application modes'` |
| `UiDictionary.modeReadingLabel` | Non-empty localized mode label | `'Lettura Tarocchi'` | `'Tarot Reading'` |
| `UiDictionary.modeAlbumLabel` | Non-empty localized mode label | `'Album'` | `'Album'` |
| `UiDictionary.modeSettingsLabel` | Non-empty localized mode label | `'Settings'` | `'Settings'` |
| `UiDictionary.albumTitle` | Non-empty `<h1>` title | `'Album degli Arcani'` | `'Arcana Album'` |
| `UiDictionary.albumSubtitle` | Non-empty concise subtitle | `'Esplora i 22 Arcani Maggiori con illustrazioni, significati narrativi e spunti di discussione.'` | `'Explore all 22 Major Arcana with illustrations, narrative meanings, and discussion prompts.'` |
| `UiDictionary.albumSearchLabel` | Non-empty accessible label | `'Cerca carta per nome, numero o parola chiave'` | `'Search card by title, numeral, or keyword'` |
| `UiDictionary.albumSearchPlaceholder` | Non-empty input placeholder | `'Cerca per titolo, numero romano o parola chiave…'` | `'Search by title, Roman numeral, or keyword…'` |
| `UiDictionary.albumClearSearchAria` | Non-empty icon-button label/tooltip | `'Cancella ricerca'` | `'Clear search'` |
| `UiDictionary.albumCountSummary` | `(visible: number, total: number) => string` | `visible === total ? `${total} Arcani Maggiori` : `${visible} di ${total} carte`` | `visible === total ? `${total} Major Arcana` : `${visible} of ${total} cards`` |
| `UiDictionary.albumEmptyTitle` | Non-empty empty-search heading | `'Nessun Arcano trovato'` | `'No Arcana found'` |
| `UiDictionary.albumEmptyHint` | Non-empty empty-search hint | `'Prova con un altro titolo, numero romano o parola chiave letteraria.'` | `'Try a different title, Roman numeral, or literary keyword.'` |
| `UiDictionary.albumResetFilterCta` | Non-empty reset button label | `'Mostra tutte le carte'` | `'Show all cards'` |
| `UiDictionary.albumCardAria` | `(numeral: string, title: string) => string` | `` `${numeral} ${title}. Premi per aprire illustrazione e spunti di discussione.` `` | `` `${numeral} ${title}. Activate to open illustration and discussion hints.` `` |
| `UiDictionary.albumPositionBadge` | `(current: number, total: number) => string` | `` `Arcano ${current} di ${total}` `` | `` `Arcana ${current} of ${total}` `` |
| `UiDictionary.settingsTitle` | Non-empty `<h1>` title | `'Settings'` | `'Settings'` |
| `UiDictionary.settingsSubtitle` | Non-empty concise subtitle | `'Personalizza lingua, rituale di pesca, animazioni e sessione corrente.'` | `'Customize language, dealing ritual, animations, and your current session.'` |
| `UiDictionary.settingsLanguageHeading` | Non-empty card heading | `'Lingua'` | `'Language'` |
| `UiDictionary.settingsLanguageDesc` | Non-empty description | `'Scegli la lingua dell’interfaccia, delle carte e degli spunti di discussione.'` | `'Choose the language for the interface, card texts, and discussion prompts.'` |
| `UiDictionary.settingsLanguageIt` | Non-empty choice label | `'Italiano'` | `'Italiano'` |
| `UiDictionary.settingsLanguageEn` | Non-empty choice label | `'English'` | `'English'` |
| `UiDictionary.settingsDealingHeading` | Non-empty card heading | `'Rituale di pesca'` | `'Dealing ritual'` |
| `UiDictionary.settingsDealingDesc` | Non-empty description | `'Quando attivo, le nuove carte pescate compaiono coperte per una rivelazione graduale.'` | `'When enabled, newly drawn cards land face-down for spoiler-safe group reveals.'` |
| `UiDictionary.settingsMotionHeading` | Non-empty card heading | `'Animazioni'` | `'Animations'` |
| `UiDictionary.settingsMotionLabel` | Non-empty switch label | `'Riduci animazioni'` | `'Reduce animations'` |
| `UiDictionary.settingsMotionDesc` | Non-empty description | `'Disattiva transizioni decorative, sollevamenti e mescolamenti del mazzo oltre alle preferenze di sistema.'` | `'Suppresses decorative transitions, card hover lifts, and deck riffle animations in addition to system settings.'` |
| `UiDictionary.settingsSessionHeading` | Non-empty card heading | `'Sessione di lettura'` | `'Reading session'` |
| `UiDictionary.settingsSessionStatus` | `(drawn: number, max: number) => string` | `drawn === 0 ? 'Nessuna carta sul tavolo in questo momento.' : `${drawn} di ${max} carte attualmente sul tavolo.`` | `drawn === 0 ? 'No cards on the table right now.' : `${drawn} of ${max} cards currently on the table.`` |
| `UiDictionary.settingsAboutHeading` | Non-empty card heading | `'Il mazzo del Book Club'` | `'About the Deck'` |
| `UiDictionary.settingsAboutDesc` | Non-empty concise deck overview | `'22 Arcani Maggiori illustrati in stile Midnight Celestial & Art Nouveau, con chiavi di lettura narrative e spunti bilingui salvati localmente nel browser.'` | `'22 Major Arcana illustrated in Midnight Celestial & Art Nouveau style, with bilingual literary commentary and discussion prompts stored locally in your browser.'` |
| `UiDictionary.announceReduceMotionToggled` | `(enabled: boolean) => string` | `enabled ? 'Animazioni ridotte attivate.' : 'Animazioni complete ripristinate.'` | `enabled ? 'Reduced animations enabled.' : 'Full animations restored.'` |
| `UiDictionary.announceModeChanged` | `(modeLabel: string) => string` | `` `Modalità attiva: ${modeLabel}.` `` | `` `Active mode: ${modeLabel}.` `` |
