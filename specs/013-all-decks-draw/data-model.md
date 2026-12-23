# Phase 1 Data Model: Selectable "Tutti" (All Decks) Option for Multi-Deck Draws

**Feature**: `013-all-decks-draw` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Entities & Types

### 1. `ReadingDeckId` (Value Type)

Represents the active deck selection on the **Tarot Reading** page.

| Symbol / Field | Type | Description | Validation / Invariants |
| --- | --- | --- | --- |
| `ALL_DECKS_ID` | `'all'` | Sentinel identifier for the combined all-decks reading mode (`"Tutti"` / `"All"`). | Constant literal `'all'`. |
| `DeckId` | `'classic' \| 'writers'` | Concrete physical deck identifier (unchanged). | Must match a registered `DeckDefinition.id` in `DECK_CATALOG`. |
| `ReadingDeckId` | `DeckId \| typeof ALL_DECKS_ID` | Union of every concrete deck ID plus `'all'`. | Validated via `isReadingDeckId(value)`. Defaults to `DEFAULT_DECK_ID` (`'classic'`). |
| `AlbumDeckFilter` | `ReadingDeckId` | Read-only filter on the Album page (`'classic' \| 'writers' \| 'all'`). | Completely independent from `ReadingState.deckId`. |

### 2. `ReadingState` (Domain State — Updated)

Active reading session state managed by pure reducers in `src/domain/reading.ts`.

| Field | Type | Description | Validation / Invariants |
| --- | --- | --- | --- |
| `deckId` | `ReadingDeckId` | Currently active reading deck choice (`'classic'`, `'writers'`, or `'all'`). | Defaults to `'classic'`. Switching to a different valid `ReadingDeckId` resets `drawn`, `discardedPool`, and `activeCardIndex`, and shuffles `getReadingDeckCardIds(nextDeckId)`. |
| `locale` | `Locale` | Active UI and card language (`'it' \| 'en'`). | Preserved on deck switch. |
| `drawn` | `readonly DrawnSlot[]` | Ordered slots (`0` to `5`) currently on the reading table. | Every `slot.cardId` MUST be unique and belong to `getReadingDeckCardIds(deckId)`. When `deckId === 'all'`, slots may freely mix cards from different concrete `DeckId`s. |
| `remainingPool` | `readonly CardId[]` | Shuffled undrawn cards available for next draws/redraws. | Disjoint from `drawn` card IDs; subset of `getReadingDeckCardIds(deckId)`. |
| `discardedPool` | `readonly CardId[]` | Previously redrawn cards from the active pool. | Subset of `getReadingDeckCardIds(deckId)`; recycled across all decks when `deckId === 'all'` and `remainingPool` empties. |
| `dealFaceDown` | `boolean` | Whether newly dealt cards start concealed. | Preserved on deck switch. |
| `activeCardIndex` | `number \| null` | Currently open card index in `CardDetailDialog`. | Cleared to `null` on deck switch. |
| `copyStatus` | `CopyStatus` | `'idle' \| 'copied' \| 'fallback'`. | Cleared to `'idle'` on deck switch or spread mutation. |

### 3. `DeckStackVisual` (Presentation Entity — New)

Presentation descriptor consumed by `DeckStack` to display either a single concrete deck or the combined `'all'` pile.

| Field | Type | Description | Validation / Invariants |
| --- | --- | --- | --- |
| `id` | `ReadingDeckId` | Active selection identifier exposed via `data-deck-id`. | Concrete `DeckId` or `'all'`. |
| `cardBackImagePath` | `string` | Path to card back illustration (`600×960` WebP). | For concrete decks: `deck.cardBackImagePath`. For `'all'`: unified celestial back (`CLASSIC_DECK_DEFINITION.cardBackImagePath`). |
| `deckBackAlt` | `LocalizedCopy<string>` | Accessible localized alt text for the tabletop stack artwork. | Concrete deck alt or dedicated combined-deck alt from i18n/deck helpers. |

### 4. `PersistedReadingV1` & `RestoredSession` (Storage Schema — Updated)

Browser storage payload persisted under `STORAGE_KEY = 'bookclub-tarot:reading:v1'`.

| Field | Type | Description | Validation / Invariants |
| --- | --- | --- | --- |
| `version` | `1` | Schema version (backward-compatible). | Must equal `1`. |
| `deckId` | `ReadingDeckId` (optional in persisted JSON) | Saved active reading deck selection (`'classic'`, `'writers'`, or `'all'`). | Absent → defaults to `'classic'`. Invalid non-empty value → falls back to `'classic'` with empty `drawnCardIds`. Valid `'all'` allows any combination of unique normalized `CardId`s across all decks. |
| `locale` | `Locale` | Saved locale (`'it' \| 'en'`). | Defaults to `'it'`. |
| `drawnCardIds` | `readonly CardId[]` | Up to 5 unique drawn card IDs. | Normalized via `normalizeCardId`; every card must belong to `getReadingDeckCardIds(deckId)`. |
| `modifiers` | `readonly (ModifierId \| null)[]` | Per-slot modifiers aligned with `drawnCardIds`. | Invalid entries normalize to `null`. |
| `revealed` | `readonly boolean[]` | Per-slot revealed state aligned with `drawnCardIds`. | Defaults to `true` when absent. |
| `dealFaceDown` | `boolean` | Saved face-down dealing toggle. | Defaults to `false`. |
| `reduceMotion` | `boolean` | Saved in-app reduced-motion preference. | Defaults to `false`. |

### 5. `ShareDecodeResult` & Share Hash Payload (URL Codec — Updated)

Compact hash format `#r=1.<locale>.<slots>[.a]`.

| Segment / Field | Format / Type | Description | Validation / Invariants |
| --- | --- | --- | --- |
| `version` | `'1'` | Share format version. | Must equal `'1'`. |
| `locale` | `'it' \| 'en'` | Shared UI/card language. | Invalid locale marks `partial` and defaults to `'it'`. |
| `slots` | Comma-separated `<prefix?><NN>[h][:<mod>]` | Up to 5 unique deck-prefixed (or legacy bare Classic) card tokens. | Cards from multiple decks are valid and never rejected as `mixed-deck`. Duplicates or unknown prefixes/cards mark `partial` (or `invalid` if 0 valid cards remain). |
| `modeFlag` (optional 4th segment) | `'a'` | Explicit `'all'` deck selection marker emitted when `state.deckId === 'all'`. | Any 4th segment other than `'a'` returns `{ kind: 'invalid', reason: 'malformed-format' }`. |
| `payload.deckId` | `ReadingDeckId` | Resolved reading deck selection on decode. | `'all'` if `modeFlag === 'a'` OR valid cards come from `>= 2` distinct decks; otherwise the single deck ID of the valid cards. |

## State Transitions

1. **Initial Load (No Share Hash)**:
   - Load `RestoredSession` from storage (`deckId` validated via `isReadingDeckId`, defaulting to `'classic'`).
   - Build `ReadingState` with `remainingPool` = shuffled `getReadingDeckCardIds(deckId)` minus restored `drawnCardIds`.
2. **Select Deck (`SELECT_DECK(nextDeckId)`)**:
   - Guard: if `!isReadingDeckId(nextDeckId)` or `nextDeckId === state.deckId` → return unchanged state (no-op; drawn cards, modals, and icebreaker untouched).
   - Transition: set `deckId = nextDeckId`, `drawn = []`, `remainingPool = shuffleItems(getReadingDeckCardIds(nextDeckId))`, `discardedPool = []`, `activeCardIndex = null`, `copyStatus = 'idle'`, close artwork zoom & presentation mode, clear icebreaker spotlight/history, increment `shuffleVersion`, announce localized `announceDeckChanged(getReadingDeckDisplayName(nextDeckId, locale))`.
3. **Draw / Draw All / Redraw under `'all'`**:
   - Draw from `remainingPool`; when empty, recycle `getReadingDeckCardIds('all')` excluding cards on the table (and excluding `replacedId` on redraw).
   - Never collapses `state.deckId` from `'all'` to a single deck even if all drawn cards happen to originate from one deck.
4. **Hydrate Share Link (`HYDRATE_FROM_SHARE`)**:
   - Decode `#r=1.<locale>.<slots>[.a]`.
   - On `ok` or `partial`: hydrate `ReadingState` with resolved `deckId` (`'all'` for mixed decks or `.a` flag; single `DeckId` for legacy/single-deck links), preserving exact slot order, modifiers, and revealed states.
5. **Album Deck Filter Change**:
   - Mutates only local `albumDeckFilter` in `App.tsx`; never dispatches to `useReadingSession` and never alters `ReadingState.deckId` or `ReadingState.drawn`.
