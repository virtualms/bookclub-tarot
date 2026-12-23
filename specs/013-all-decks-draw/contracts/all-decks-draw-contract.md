# Interface Contracts: Selectable "Tutti" (All Decks) Option for Multi-Deck Draws

**Feature**: `013-all-decks-draw` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## 1. Deck Registry Contract (`src/data/decks.ts`)

```ts
export const ALL_DECKS_ID = 'all' as const;
export type ReadingDeckId = DeckId | typeof ALL_DECKS_ID;

export interface DeckStackVisual {
  readonly id: ReadingDeckId;
  readonly cardBackImagePath: string;
  readonly deckBackAlt: LocalizedCopy<string>;
}

export function isDeckId(value: unknown): value is DeckId;
export function isReadingDeckId(value: unknown): value is ReadingDeckId;
export function getReadingDeckCardIds(deckId: ReadingDeckId): readonly CardId[];
export function getReadingDeckCards(deckId: ReadingDeckId): readonly TarotCard[];
export function getReadingDeckDisplayName(deckId: ReadingDeckId, locale: Locale): string;
export function getReadingDeckStackVisual(deckId: ReadingDeckId): DeckStackVisual;
```

**Invariants**:
- `isDeckId('all') === false`; `isReadingDeckId('all') === true`.
- `getReadingDeckCardIds('all')` returns every card ID across all decks in `DECK_CATALOG` (`ALL_CARD_IDS`, currently 45 unique IDs, automatically expanding when new decks are registered).
- `getReadingDeckCards('all')` returns `ALL_CARDS` in catalog-then-arcana order.
- `getReadingDeckDisplayName('all', 'it') === 'Tutti'` and `getReadingDeckDisplayName('all', 'en') === 'All'`.
- `getReadingDeckStackVisual('all')` returns `{ id: 'all', cardBackImagePath: CLASSIC_DECK_DEFINITION.cardBackImagePath, deckBackAlt: { it: ..., en: ... } }`.

## 2. Reading Domain Contract (`src/domain/reading.ts`)

- `createInitialReadingState(restored?, rng?)`: accepts `restored.deckId?: ReadingDeckId`; validates `restored.drawnCardIds` against `getReadingDeckCardIds(deckId)`.
- `selectDeck(state, nextDeckId: ReadingDeckId, rng?)`:
  - Returns `state` unchanged when `!isReadingDeckId(nextDeckId)` or `state.deckId === nextDeckId`.
  - Otherwise resets `drawn: []`, `discardedPool: []`, `activeCardIndex: null`, `copyStatus: 'idle'`, sets `deckId: nextDeckId`, and shuffles `getReadingDeckCardIds(nextDeckId)`.
- `drawNextCard`, `drawAllRemainingCards`, `redrawCard`, `resetReading`:
  - Always source and recycle cards from `getReadingDeckCardIds(state.deckId)`.
  - Never alter `state.deckId`.

## 3. Shareable URL Codec Contract (`src/domain/share-url.ts`)

- **Grammar**:
  - Single-deck share: `#r=1.<locale>.<slot1>[,<slot2>...]` (unchanged)
  - All-decks share: `#r=1.<locale>.<slot1>[,<slot2>...].a`
  - Legacy Classic share (decode-only): `#r=1.<locale>.<NN>[h][:<mod>],...`
- **Encode**:
  - `encodeShareHash(state: Pick<ReadingState, 'locale' | 'drawn'> & { readonly deckId?: ReadingDeckId }): string`
  - `buildShareUrl(baseHref: string, state: Pick<ReadingState, 'locale' | 'drawn'> & { readonly deckId?: ReadingDeckId }): string`
  - Appends `.a` when `state.deckId === 'all'`.
- **Decode (`decodeShareHash`)**:
  - Supports 3-segment (`#r=1.<locale>.<slots>`) and 4-segment (`#r=1.<locale>.<slots>.a`) hashes.
  - Rejects any 4-segment hash whose 4th segment is not `'a'` with `{ kind: 'invalid', reason: 'malformed-format' }`.
  - Allows cards from multiple decks in a single share hash with zero `mixed-deck` error.
  - Resolves `payload.deckId`:
    - `'all'` when 4th segment is `'a'` OR when valid decoded cards originate from `>= 2` distinct decks.
    - Single `DeckId` when no `.a` segment is present and all valid decoded cards originate from that one deck.
  - Preserves `partial` recovery (with valid mixed-deck cards restored under `'all'`) when one or more invalid tokens/modifiers coexist with valid cards.

## 4. Storage Contract (`src/storage/session-storage.ts`)

- Storage key remains `bookclub-tarot:reading:v1` (`version: 1`).
- `saveReadingSession` persists `deckId` as `'classic' | 'writers' | 'all'`.
- `loadReadingSession` accepts `'all'` via `isReadingDeckId`, validates `drawnCardIds` against `getReadingDeckCardIds(deckId)`, normalizes legacy unprefixed Classic card IDs, and falls back safely to `DEFAULT_DECK_ID` with empty `drawnCardIds` if an unrecognized `deckId` is encountered.

## 5. Discussion Guide Contract (`src/domain/discussion-guide.ts`)

- Header uses `getReadingDeckDisplayName(state.deckId, locale)`:
  - IT (`'all'`): `✦ Tarocchi del Book Club (Tutti) — Guida alla Discussione (<N>/5 carte) ✦`
  - EN (`'all'`): `✦ Bookclub Tarot (All) — Discussion Guide (<N>/5 cards) ✦`
- Body includes every revealed drawn slot in order, resolving each card from the provided `deck` (passed as `getReadingDeckCards(state.deckId)`, covering all decks when `deckId === 'all'`).

## 6. UI & Accessibility Contract (`DeckAltar`, `DeckStack`, `i18n`)

- **Reading Deck Selector** (`[data-testid="reading-deck-select"]`, `[data-action="select-deck"]`):
  - Options in order: every deck in `DECK_CATALOG` (`Classico` / `Classic`, `Scrittori famosi` / `Famous Writers`, …) followed by `<option value="all">` (`Tutti` in IT, `All` in EN).
  - Default value on first load: `'classic'`.
  - Hidden when Presentation Mode is active.
  - Polite live-region announcement on switch:
    - IT: `Mazzo selezionato: Tutti. Tavolo pronto per una nuova lettura.`
    - EN: `Selected deck: All. Table shuffled for a fresh reading.`
- **Tabletop Deck Stack** (`[data-testid="deck-station"]`):
  - Exposes `data-deck-id="all"` when `'all'` is selected.
  - Displays cohesive celestial stacked-deck artwork (`600×960`, explicit width/height) with localized combined-deck `alt` text and broken-image fallback.
- **Drawn Face-Down Cards (`TarotCard`)**:
  - Continue rendering each drawn card's own concrete deck card back (`getDeckById(card.deckId).cardBackImagePath`) with broken-image fallback.
- **Album Deck Filter** (`[data-testid="album-deck-filter"]`):
  - Unchanged (`Classico`, `Scrittori famosi`, `Tutti i mazzi` / `All decks`; default `'classic'`), read-only, completely isolated from Reading state.
- **Responsive & Accessibility Baseline**:
  - `>= 44×44 px` touch target on mobile viewports, `0` horizontal overflow across `320px–1440px+`, `0` WCAG AA violations (`axe-core`), and full `prefers-reduced-motion` / in-app reduced-motion compliance.
