# Phase 0 Research: Selectable "Tutti" (All Decks) Option for Multi-Deck Draws

**Feature**: `013-all-decks-draw` | **Date**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Research Decisions

### 1. Modeling Concrete Decks vs. Reading Deck Selection

- **Decision**: Keep `DeckId` strictly typed to concrete physical decks (`'classic' | 'writers'`) while introducing `ALL_DECKS_ID = 'all'` and `ReadingDeckId = DeckId | 'all'` for reading state, persistence, and UI selection.
- **Rationale**: Every `TarotCard` physically belongs to one concrete `DeckDefinition` (`card.deckId: DeckId`) with its own share prefix, artwork folder, and card back. Keeping `DeckId` concrete preserves exhaustive compile-time checks in `DECK_BY_ID`, `DECK_BY_PREFIX`, and `TarotCard` rendering, while `ReadingDeckId` cleanly models the user's Reading page selection (any concrete deck or `'all'`).
- **Alternatives considered**:
  - Adding `'all'` directly into `DeckId`: Rejected because `'all'` is not a physical deck with its own `TarotCard.deckId`, `sharePrefix`, or `assetFolder`; adding it to `DeckId` would pollute card-level invariants and require runtime assertions everywhere a concrete deck is expected.
  - Representing "Tutti" with a separate boolean flag (`useAllDecks: boolean`) alongside `deckId`: Rejected because two coupled fields allow impossible states (e.g., `useAllDecks: true` paired with a stale `deckId`) and complicate storage, reducer transitions, and dropdown bindings.

### 2. Combined Card Pool & Uniform Sampling

- **Decision**: Compute the `'all'` card pool dynamically from `DECK_CATALOG` (`ALL_CARDS` / `ALL_CARD_IDS`) via `getReadingDeckCardIds(deckId)` and `getReadingDeckCards(deckId)`, shuffling and recycling uniformly without replacement via the existing Fisher-Yates `shuffleItems` helper.
- **Rationale**: Deriving the combined pool from `DECK_CATALOG` guarantees that every card across all decks (currently 22 Classic + 23 Famous Writers = 45 cards) has equal draw probability with zero duplicates, and automatically includes any future deck registered in `DECK_CATALOG` without touching reading logic.
- **Alternatives considered**:
  - Two-stage deck-then-card sampling (pick a deck uniformly, then a card from that deck): Rejected because when decks have unequal card counts (e.g., 22 vs 23) or after several draws/redraws from one deck, per-deck weighting introduces complex exhaustion edge cases and deviates from physically shuffling all decks together.

### 3. Shareable URL Encoding for Mixed-Deck & "Tutti" Spreads

- **Decision**: Extend the compact `#r=1.<locale>.<slots>` share hash codec with two backward-compatible behaviors:
  1. When encoding a reading whose `deckId === 'all'`, append an optional `.a` mode segment: `#r=1.<locale>.<slots>.a` (single-deck shares remain `#r=1.<locale>.<slots>` unchanged).
  2. When decoding:
     - Accept 3-part (`#r=1.<locale>.<slots>`) and 4-part (`#r=1.<locale>.<slots>.a`) links; reject any other 4th segment as malformed.
     - Remove the legacy `mixed-deck` rejection so cards from multiple decks decode cleanly together.
     - Resolve `deckId` as `'all'` whenever the `.a` flag is present OR whenever valid decoded cards span 2 or more distinct decks; otherwise resolve to the single deck of the decoded cards.
- **Rationale**: Preserves 100% backward compatibility with all existing Classic (`#r=1.it.00,19`, `#r=1.it.c00,c19`) and Famous Writers (`#r=1.it.w00,w14`) share links, handles hand-shared or 3-part mixed-deck links gracefully (`#r=1.it.c00,w14` → `'all'`), and preserves `'all'` mode even when a `"Tutti"` spread happens by chance to contain only cards from one deck (e.g., a 1-card spread).
- **Alternatives considered**:
  - Bumping share format to version `2`: Rejected as unnecessary complexity when an optional 4th segment in version `1` keeps one concise parser and zero version branching.
  - Inferring `'all'` solely from mixed decks without an explicit flag: Rejected because sharing a `"Tutti"` spread whose drawn cards happen to come from one deck (e.g., 1 card drawn) would silently downgrade the recipient to a single deck, violating FR-008.

### 4. Tabletop Deck Stack & Face-Down Card Visuals in "Tutti" Mode

- **Decision**:
  - For drawn face-down cards on the table, keep `TarotCard` rendering each card's own deck card back (`getDeckById(card.deckId).cardBackImagePath`), matching physically shuffled multi-deck tarot piles and preserving graceful broken-image fallback.
  - For the tabletop `DeckStack` beside the spread, introduce a lightweight `DeckStackVisual` interface (`id: ReadingDeckId`, `cardBackImagePath`, `deckBackAlt`) satisfied structurally by every `DeckDefinition`, and provide `getReadingDeckStackVisual('all')` using the signature celestial card back artwork (`classic/card-back.webp`) with dedicated bilingual `'all'` alt text plus a subtle multi-deck gilded/celestial layered edge styling on `.deck-station[data-deck-id="all"]` using existing CSS design tokens.
- **Rationale**: Zero new image assets or extra network requests are required, layout dimensions (`600×960`) remain exact (zero CLS), broken-image fallback and 60fps GPU riffle animation continue working identically, and users receive clear visual and screen-reader confirmation that the combined multi-deck pile is active.
- **Alternatives considered**:
  - Generating a new bespoke WebP back image for "Tutti": Rejected as unnecessary asset bloat (and could risk rate limits or visual inconsistency when future decks are added).
  - Rendering a CSS-only placeholder without an image: Rejected because it would clash visually with the illustrated celestial aesthetic of the individual deck stacks.

### 5. Reading Dropdown Labels & Album Independence

- **Decision**:
  - In `DeckAltar`, append `<option value="all">{copy.readingAllDecksOption}</option>` where `readingAllDecksOption` is `"Tutti"` (IT) and `"All"` (EN), keeping `Classico` / `Classic` first and selected by default.
  - Keep `AlbumView` completely unchanged (`albumAllDecksOption`: `"Tutti i mazzi"` / `"All decks"`, independent `albumDeckFilter` state defaulting to `'classic'`).
- **Rationale**: Matches the user's exact requested Italian label `"Tutti"`, keeps English concise (`"All"`), preserves the default first-load experience (`Classico`), and maintains 100% isolation between Reading and Album as mandated by FR-010 and spec 011.
- **Alternatives considered**:
  - Putting `"Tutti"` as the first option or making it the default: Rejected because spec FR-001 explicitly preserves `Classico` / `Classic` as the default selection on first load.
