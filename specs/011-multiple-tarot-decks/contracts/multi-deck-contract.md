# Interface, URL, Storage & UI Contracts: Multiple Selectable Decks

**Feature**: `011-multiple-tarot-decks` | **Date**: 2026-12-23 | **Spec**: [../spec.md](../spec.md)

## 1. Deck Registry Contract (`src/data/decks.ts`)

- `DECK_CATALOG: readonly DeckDefinition[]` — ordered `[CLASSIC_DECK_DEF, WRITERS_DECK_DEF]`
- `DEFAULT_DECK_ID: DeckId = 'classic'`
- `isDeckId(value: unknown): value is DeckId`
- `getDeckById(deckId: DeckId): DeckDefinition`
- `getDeckByPrefix(prefix: string): DeckDefinition | undefined`
- `getDeckCardIds(deckId: DeckId): readonly CardId[]`
- `getCardById(id: CardId): TarotCard` — resolves any card across all registered decks
- `normalizeCardId(raw: string): CardId | null` — accepts canonical prefixed `CardId`s (`classic-00-fool`, `writers-00-cervantes`) AND legacy unprefixed Classic IDs (`00-fool` → `classic-00-fool`)
- `getAlbumCardsForFilter(filter: AlbumDeckFilter): readonly TarotCard[]` — returns 22 cards for `'classic'`, 22 cards for `'writers'`, or 44 cards (Classic `0..21` followed by Writers `0..21`) for `'all'`

## 2. Shareable URL Codec Contract (`src/domain/share-url.ts`)

- **Encode (`encodeShareHash(state)`)**:
  - Returns `''` when `state.drawn.length === 0`.
  - Encodes `#r=1.<locale>.<tokens>` where each token is `<prefix><NN>[h][:<mod>]`:
    - `classic-00-fool` (revealed, `setting`) → `c00:s`
    - `writers-09-woolf` (face-down, no modifier) → `w09h`
- **Decode (`decodeShareHash(rawHash)`)**:
  - Accepts prefixed tokens (`c00`, `w14h:t`) and legacy unprefixed Classic tokens (`00`, `09h`, `19:r`).
  - Legacy unprefixed tokens decode with `deckId: 'classic'`, `kind: 'ok'`, and canonical `classic-*` `CardId`s.
  - Unknown prefixes (e.g., `z00`) are rejected as `'unknown-card'`.
  - Mixed deck prefixes in one URL (e.g., `c00,w01`) lock onto the first valid token's `deckId` and drop foreign-deck tokens with `reason: 'mixed-deck'` (`kind: 'partial'`).
  - Returns `RestoredReadingInput` including `deckId`.

## 3. Session Storage Contract (`src/storage/session-storage.ts`)

- Storage key remains `bookclub-tarot:reading:v1` (`version: 1`).
- `loadReadingSession(storage)` returns `RestoredSession` with `deckId` (defaults to `'classic'` when absent), normalized `drawnCardIds` (legacy unprefixed Classic IDs upgraded to `classic-*`), discarding `drawnCardIds` if any card does not belong to the resolved `deckId`.
- `saveReadingSession(input, storage)` always persists `deckId` and canonical prefixed `drawnCardIds`.

## 4. UI Component & Accessibility Contracts

### Reading Deck Dropdown (`src/components/DeckAltar.tsx`)
- Rendered inside `.deck-commands-row` (hidden automatically during Presentation Mode when `DeckAltar` unmounts).
- Control: `<select data-action="select-deck" data-testid="reading-deck-select" aria-label={copy.deckSelectAria} value={activeDeckId}>`.
- Options: localized name for each deck in `DECK_CATALOG` (`Classico` / `Scrittori famosi` in IT; `Classic` / `Famous Writers` in EN).
- Mobile touch target height: `>= 44px`; WCAG AA contrast; keyboard operable.

### Album Deck Filter (`src/components/AlbumView.tsx`)
- Rendered inside `.album-toolbar` alongside `.album-search` and `.album-count`.
- Control: `<select data-action="filter-album-deck" data-testid="album-deck-filter" aria-label={copy.albumDeckFilterAria} value={deckFilter}>`.
- Default value: `'classic'` (`Classico` / `Classic`, 22 cards).
- Options: `Classico` (`'classic'`), `Scrittori famosi` (`'writers'`), `Tutti i mazzi` (`'all'`).
- Composes with `albumQuery`: `totalCount` reflects the selected deck filter's total (`22` for a single deck, `44` for `'all'`); `cards.length` reflects text-filtered matches; empty-state reset button clears `albumQuery` so the selected deck's cards reappear.

### Deck-Specific Card Back Rendering (`DeckStack.tsx`, `TarotCard.tsx`)
- `DeckStack` receives `deck: DeckDefinition` and displays `deck.cardBackImagePath` with `alt={deck.deckBackAlt[locale]}` and `onError` fallback state.
- `TarotCard` resolves its deck's `cardBackImagePath` (via prop or `getDeckById(card.deckId)`) with `onError` fallback state so missing back artwork degrades cleanly without broken image icons.

## 5. Asset Directory & Nano Banana 3 `429` Reporting Contract

- Classic assets: `public/cards/classic/card-back.webp` + `public/cards/classic/00-fool.webp` … `21-world.webp` (23 files, all verified existing WebP).
- Famous Writers assets: `public/cards/writers/card-back.webp` + `public/cards/writers/00-cervantes.webp` … `21-proust.webp` (23 files, `600×960` WebP generated via Nano Banana 3).
- Any asset blocked by HTTP `429` during generation MUST be listed in the final delivery report with: numeral/role, author/asset name, exact target path under `public/cards/writers/`, and art brief prompt so the user can drop the file in with zero code edits.
