# Phase 1 Data Model: Multiple Selectable Decks & "Scrittori Famosi" Deck

**Feature**: `011-multiple-tarot-decks` | **Date**: 2026-12-23

## Core Entities & Types (`src/domain/types.ts`)

### `DeckId` & `DeckPrefix`

| Symbol | Values | Constraints |
| --- | --- | --- |
| `DECK_IDS` / `DeckId` | `'classic' \| 'writers'` | Canonical non-empty deck identifiers; `DEFAULT_DECK_ID = 'classic'` |
| `DeckPrefix` | `'c' \| 'w'` | Unique lowercase alphabetic short prefix per deck for shareable URL tokens |
| `AlbumDeckFilter` | `DeckId \| 'all'` | Default `'classic'`; `'all'` shows all registered decks in catalog order |

### `DeckDefinition`

| Field | Type | Constraints |
| --- | --- | --- |
| `DeckDefinition.id` | `DeckId` | Globally unique deck identifier (`'classic'` or `'writers'`) |
| `DeckDefinition.sharePrefix` | `DeckPrefix` | Globally unique lowercase alphabetic prefix (`'c'` or `'w'`) used in shareable URL card tokens |
| `DeckDefinition.assetFolder` | `string` | Subfolder under `public/cards/` (`'classic'` or `'writers'`) |
| `DeckDefinition.cardBackImagePath` | `string` | Relative WebP path `./cards/${assetFolder}/card-back.webp` |
| `DeckDefinition.deckBackAlt` | `LocalizedCopy<string>` | Non-empty IT & EN alt text describing the deck's card back |
| `DeckDefinition.name` | `LocalizedCopy<string>` | Localized display name (`Classico`/`Classic`, `Scrittori famosi`/`Famous Writers`) |
| `DeckDefinition.description` | `LocalizedCopy<string>` | Short IT & EN description of the deck theme |
| `DeckDefinition.cards` | `readonly TarotCard[]` | Exactly 22 cards ordered `arcanaNumber` `0` through `21` (`0` through `XXI`) |

### `TarotCard` (Extended with `deckId` & Deck-Prefixed `id`)

| Field | Type | Constraints |
| --- | --- | --- |
| `TarotCard.id` | `CardId` | Globally unique deck-prefixed ID: `classic-00-fool` … `classic-21-world` or `writers-00-cervantes` … `writers-21-proust` |
| `TarotCard.deckId` | `DeckId` | Owning deck identifier (`'classic'` or `'writers'`) |
| `TarotCard.arcanaNumber` | `number` | Integer `0..21`, unique within its deck |
| `TarotCard.numeral` | `string` | `'0'` through `'XXI'`, unique within its deck |
| `TarotCard.imagePath` | `string` | Deck-scoped path `./cards/${assetFolder}/${slug}.webp` (e.g. `./cards/classic/00-fool.webp`, `./cards/writers/00-cervantes.webp`) |
| `TarotCard.accentTheme` | `CardArtworkTheme` | One of `'sapphire' \| 'amethyst' \| 'emerald' \| 'crimson' \| 'amber' \| 'celestial'` |
| `TarotCard.title` | `LocalizedCopy<string>` | Non-empty IT & EN title / author name |
| `TarotCard.visualDescription` | `LocalizedCopy<string>` | Non-empty IT & EN visual alt description (>15 chars) |
| `TarotCard.keywords` | `LocalizedCopy<KeywordsTuple>` | 3–4 localized literary keywords per language |
| `TarotCard.literaryDescription` | `LocalizedCopy<string>` | Non-empty IT & EN narrative commentary (>40 chars), unique per card |
| `TarotCard.discussionHints` | `LocalizedCopy<readonly string[]>` | 3–5 unique localized discussion prompts per language |

### `ReadingState` (Extended with `deckId`)

| Field | Type | Constraints |
| --- | --- | --- |
| `ReadingState.deckId` | `DeckId` | Currently active deck on the Reading table; defaults to `'classic'` |
| `ReadingState.locale` | `Locale` | `'it' \| 'en'`; defaults to `'it'` |
| `ReadingState.drawn` | `readonly DrawnSlot[]` | `0..5` slots; every `slot.cardId` MUST belong to `ReadingState.deckId` with zero duplicates |
| `ReadingState.remainingPool` | `readonly CardId[]` | Undrawn card IDs strictly belonging to `ReadingState.deckId` |
| `ReadingState.discardedPool` | `readonly CardId[]` | Redrawn/discarded card IDs strictly belonging to `ReadingState.deckId` |
| `ReadingState.dealFaceDown` | `boolean` | Preserved across deck switches and resets |
| `ReadingState.activeCardIndex` | `number \| null` | Cleared (`null`) on deck switch or reset |
| `ReadingState.copyStatus` | `CopyStatus` | Reset to `'idle'` on deck switch or spread mutation |

### `PersistedReadingV1` (`src/storage/session-storage.ts`)

| Field | Type | Constraints |
| --- | --- | --- |
| `PersistedReadingV1.version` | `1` | Backward-compatible schema version `1` |
| `PersistedReadingV1.deckId` | `DeckId \| undefined` | Optional on read (defaults to `'classic'` for legacy stored sessions); always written on save |
| `PersistedReadingV1.locale` | `Locale` | `'it' \| 'en'` |
| `PersistedReadingV1.drawnCardIds` | `readonly CardId[]` | `0..5` unique IDs belonging to `deckId`; legacy unprefixed Classic IDs (`'00-fool'`) are normalized to `'classic-00-fool'` on read |
| `PersistedReadingV1.modifiers` | `readonly (ModifierId \| null)[] \| undefined` | Aligned with `drawnCardIds` |
| `PersistedReadingV1.revealed` | `readonly boolean[] \| undefined` | Aligned with `drawnCardIds` |
| `PersistedReadingV1.dealFaceDown` | `boolean \| undefined` | Defaults to `false` |
| `PersistedReadingV1.reduceMotion` | `boolean \| undefined` | Defaults to `false` |

## State Transitions

1. **`selectDeck(state, nextDeckId, rng)` (`src/domain/reading.ts`)**:
   - If `nextDeckId === state.deckId` or `!isDeckId(nextDeckId)`: returns `state` unchanged (no-op; existing drawn cards untouched).
   - Otherwise: returns fresh `ReadingState` with `deckId: nextDeckId`, `drawn: []`, `remainingPool: shuffleItems(getDeckCardIds(nextDeckId), rng)`, `discardedPool: []`, `activeCardIndex: null`, `copyStatus: 'idle'`, preserving `state.locale` and `state.dealFaceDown`.
2. **`drawNextCard` / `redrawCard` / `resetReading` (`src/domain/reading.ts`)**:
   - Always source card pools and recycling candidates exclusively from `getDeckCardIds(state.deckId)` so zero cross-deck leakage can ever occur.
3. **Album Filter Transition (`App.tsx` + `src/domain/album.ts`)**:
   - `albumDeckFilter` (`'classic'` default, `'writers'`, or `'all'`) selects base cards via `getAlbumCardsForFilter(albumDeckFilter)`, then `filterAlbumCards(baseCards, albumQuery, locale)` applies text matching while preserving catalog deck order and ascending `arcanaNumber` (`0..21`). Never mutates `ReadingState`.
