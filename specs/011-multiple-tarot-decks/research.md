# Phase 0 Research: Multiple Selectable Decks & "Scrittori Famosi" Deck

**Feature**: `011-multiple-tarot-decks` | **Date**: 2026-12-23

## Decision 1: Globally Unique Deck-Prefixed Card IDs & Legacy Migration

- **Decision**: Assign every card a globally unique, deck-prefixed canonical `CardId`:
  - Classic deck (`deckId: 'classic'`, share prefix `'c'`, folder `'classic'`): `'classic-00-fool'` through `'classic-21-world'`
  - Famous Writers deck (`deckId: 'writers'`, share prefix `'w'`, folder `'writers'`): `'writers-00-cervantes'` through `'writers-21-proust'`
  - Provide `normalizeCardId(raw: string): CardId | null` in `src/data/decks.ts` so any legacy unprefixed Classic ID (`'00-fool'`, `'09-hermit'`, etc.) stored in an older browser session transparently resolves to `'classic-00-fool'`, `'classic-09-hermit'`, etc.
- **Rationale**:
  - Directly satisfies the user's clarification: internal card IDs are never bare numbers and are globally unique across all decks, preventing collisions in React keys, `IcebreakerKey`, `dealBatch` / `revealBatch` maps, Album grid items, and storage.
  - Because every `CardId` starts with `<deckId>-<2-digit-index>-<slug>`, adding future decks (`'mythology'`, `'cinema'`, etc.) is collision-proof by construction.
- **Alternatives Considered**:
  1. *Reuse `'00'`–`'21'` across decks with separate `(deckId, cardIndex)` tuples everywhere*: High collision risk in Album `"Tutti i mazzi"` mode, `IcebreakerKey`, and `dealBatch` maps; rejected per user clarification.
  2. *Random UUIDs per card*: Unreadable in debug/tests and bloats shareable URLs; rejected in favor of deterministic deck-prefixed slugs.

## Decision 2: Deck-Prefixed Shareable URL Tokens with 100% Legacy Compatibility

- **Decision**: Keep `SHARE_FORMAT_VERSION = '1'` and `SHARE_HASH_PREFIX = '#r='`, extending slot tokens to carry the deck's short alphabetic prefix before the 2-digit card index:
  - Encoded format: `#r=1.<locale>.<prefix><NN>[h][:<mod>],...`
    - Classic example: `#r=1.it.c00:s,c09h,c19:r`
    - Famous Writers example: `#r=1.it.w00:s,w09h,w19:r`
  - Decoder (`SLOT_TOKEN_RE = /^([a-z]+)?(\d{2})(h)?(?::([a-z-]+))?$/`):
    - When `<prefix>` is omitted (`00`, `09h`, `19:r`), default to prefix `'c'` (`'classic'`), decoding legacy `#r=1` Classic links with `kind: 'ok'` and zero notices.
    - When `<prefix>` is present (`c`, `w`, or any future registered deck prefix), resolve the deck via `getDeckByPrefix(prefix)`.
    - The first valid card token establishes the spread's `deckId`; any subsequent token from a different deck is skipped and flagged (`reason: 'mixed-deck'`) yielding `kind: 'partial'` with the valid cards from the primary deck.
- **Rationale**:
  - Compact (only 1 extra character per slot), self-describing (every card token carries its deck prefix rather than bare numbers), backward-compatible with 100% of existing Classic share URLs, and automatically extensible to any future deck registered with a unique short prefix.
- **Alternatives Considered**:
  1. *Bump share format to `#r=2.<deckId>.<locale>.<slots>`*: Longer URLs, breaks structural uniformity of 3 dot-separated segments, and still leaves slot tokens numeric-only instead of prefixed.
  2. *Encode full slug (`writers-00-cervantes`) in URL*: Excessively long URLs in messaging apps.

## Decision 3: Per-Deck Asset Subfolders & Dedicated Card Backs

- **Decision**: Organize all card artwork into per-deck subfolders under `public/cards/`:
  - `public/cards/classic/` containing `card-back.webp` + `00-fool.webp` … `21-world.webp`
  - `public/cards/writers/` containing `card-back.webp` + `00-cervantes.webp` … `21-proust.webp`
  - Each `DeckDefinition` exposes `assetFolder`, `cardBackImagePath`, and `deckBackAlt: LocalizedCopy<string>`.
  - `DeckStack` and `TarotCard` render the active deck's `cardBackImagePath` with an `onError` fallback CSS class (`tarot-card-img--broken`) so even if a deck's back image is temporarily unavailable (`429`), the celestial indigo/gold fallback framing stays intact.
- **Rationale**:
  - Matches the user's clarifications (`classic/`, `writers/`, plus dedicated card back per deck).
  - Keeps assets cleanly modular for future decks.
- **Alternatives Considered**:
  1. *Flat `public/cards/` folder with prefixed filenames*: Clutters a single folder as more decks are added; explicitly rejected by user clarification.

## Decision 4: Curated 22 Famous Writers Roster & Nano Banana 3 Generation Pipeline

- **Decision**: Curate 22 iconic Italian and international authors mapped meaningfully to numerals `0` through `XXI` (Cervantes, Borges, Dickinson, Austen, Dante, Eco, Shakespeare, Homer, Morrison, Woolf, García Márquez, Dostoevsky, Kafka, Shelley, Calvino, Wilde, Poe, Leopardi, Christie, Tolstoy, Orwell, Proust), authored with full bilingual (IT/EN) book-club commentary and 4 discussion prompts per card. Generate all 23 illustrations (`writers/card-back.webp` + 22 fronts) via the Nano Banana `image-generator` subagent using an existing Classic illustration (`public/cards/classic/00-fool.webp` / `public/cards/classic/card-back.webp`) as style reference, convert outputs to `600×960` WebP via Python Pillow, and track any `429`-blocked assets in an explicit missing-assets report for the user.
- **Rationale**:
  - Ensures high literary resonance for book clubs across Italian and English readers while maintaining 1:1 visual parity (`600×960`, 5:8 aspect ratio, Midnight Celestial & Art Nouveau palette) with the Classic deck.
  - Controlled pacing during generation minimizes rate-limit exposure, while explicit `429` tracking guarantees zero silent omissions and graceful runtime fallback.
- **Alternatives Considered**:
  1. *Placeholder SVG portraits instead of Nano Banana 3*: Explicitly forbidden by user requirement and Constitution Principle V.

## Decision 5: Reading Deck Selector & Album Deck Filter UX

- **Decision**:
  - **Reading (`DeckAltar.tsx`)**: Place an accessible `<select>` control (`data-action="select-deck"`, `data-testid="reading-deck-select"`) inside `.deck-commands-row` (default `'classic'`). Changing to a different deck dispatches `SELECT_DECK`, which immediately resets drawn cards, shuffles the newly chosen 22-card pool, clears table/card icebreakers and active detail overlays, increments `shuffleVersion`, preserves `locale`, `dealFaceDown`, and `reduceMotion`, and announces the switch via live region. Re-selecting the current deck is a no-op.
  - **Album (`AlbumView.tsx`)**: Place an accessible `<select>` control (`data-action="filter-album-deck"`, `data-testid="album-deck-filter"`) in `.album-toolbar` defaulting to `'classic'` (22 cards), with options `'classic'` (`Classico` / `Classic`), `'writers'` (`Scrittori famosi` / `Famous Writers`), and `'all'` (`Tutti i mazzi` / `All decks` — 44 cards in deck-then-arcana order). State lives locally in `App.tsx` (`albumDeckFilter`) so Album filtering is 100% independent of the active Reading deck and spread.
- **Rationale**:
  - Directly matches all three clarification answers (`Q1: A`, `Q2: B`, `Q3: B`) and keeps existing Album/Reading workflows intuitive on desktop, tablet, and mobile (`>=44px` height on mobile).
