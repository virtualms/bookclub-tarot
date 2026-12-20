# Data Model: Bookclub Tarot Discussion App

**Feature**: `001-bookclub-tarot-draw` | **Date**: 2026-12-20

This document defines the domain entities, validation invariants, persistence schema,
and state transitions derived from [spec.md](./spec.md). All types are pure and
framework-agnostic.

---

## 1. Core Types & Entities

### `Locale`
Supported application languages. Italian is the default on first visit (`FR-015`).

- Values: `'it' | 'en'`
- Default: `'it'`

### `LocalizedCopy<T>`
Pairs Italian (default) and English content for any user-visible text field.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `it` | `T` | Yes | Italian copy (default priority language) |
| `en` | `T` | Yes | English copy |

### `CardId`
Canonical identifier for each of the 22 Major Arcana cards (`FR-001`):

`'00-fool' | '01-magician' | '02-high-priestess' | '03-empress' | '04-emperor' | '05-hierophant' | '06-lovers' | '07-chariot' | '08-strength' | '09-hermit' | '10-wheel-of-fortune' | '11-justice' | '12-hanged-man' | '13-death' | '14-temperance' | '15-devil' | '16-tower' | '17-star' | '18-moon' | '19-sun' | '20-judgement' | '21-world'`

### `CardArtworkTheme`
Controls the card's jewel-tone accent palette within the Midnight Celestial & Art
Nouveau visual system (`FR-010`).

- Values: `'sapphire' | 'amethyst' | 'emerald' | 'crimson' | 'amber' | 'celestial'`

### `TarotCard`
Represents one upright Major Arcana archetype in the curated 22-card book-club deck
(`FR-001`, `FR-006`, `FR-015`).

| Field | Type | Constraints |
|-------|------|-------------|
| `id` | `CardId` | Unique across deck; exactly 22 cards total |
| `arcanaNumber` | `number` | Integer `0..21`, unique and contiguous |
| `numeral` | `string` | Roman numeral `'0'`, `'I'` .. `'XXI'` |
| `imagePath` | `string` | Relative path `./cards/<id>.webp` pointing to a verified `600×960` WebP illustration in `public/cards/` |
| `accentTheme` | `CardArtworkTheme` | Maps to card illustration jewel-tone gradient tokens |
| `title` | `LocalizedCopy<string>` | Non-empty in both `it` (e.g., `"L'Eremita"`) and `en` (e.g., `"The Hermit"`) |
| `visualDescription` | `LocalizedCopy<string>` | Accessible description of the card illustration in both `it` and `en` |
| `keywords` | `LocalizedCopy<readonly [string, string, string] \| readonly [string, string, string, string]>` | 3–4 thematic literary keywords per language |
| `literaryDescription` | `LocalizedCopy<string>` | Non-empty literary archetype interpretation covering both constructive and tension/shadow narrative dimensions |
| `discussionHints` | `LocalizedCopy<readonly string[]>` | 3–5 distinct, open-ended book club discussion prompts per language (never generic placeholders) |

### `SpreadPosition`
Represents one of the 5 ordered slots on the reading table (`FR-008`, `FR-015`).

| Slot | `index` | Italian Lens (`it`) | English Lens (`en`) |
|------|---------|---------------------|---------------------|
| 1 | `0` | `Ambientazione e Atmosfera` | `Setting & Atmosphere` |
| 2 | `1` | `Personaggio e Motivazione` | `Character & Motivation` |
| 3 | `2` | `Punto di Svolta` | `Turning Point` |
| 4 | `3` | `Tensione Nascosta` | `Hidden Tension` |
| 5 | `4` | `Risonanza ed Eredità` | `Resonance & Legacy` |

| Field | Type | Constraints |
|-------|------|-------------|
| `position` | `1 \| 2 \| 3 \| 4 \| 5` | 1-based slot index |
| `label` | `LocalizedCopy<string>` | Localized literary lens title |
| `cue` | `LocalizedCopy<string>` | Short 1-line subtitle explaining how to read this slot for a book |

### `DrawnSlot`
Links a drawn card to its slot position in the active spread.

| Field | Type | Constraints |
|-------|------|-------------|
| `position` | `1 \| 2 \| 3 \| 4 \| 5` | Contiguous `1..drawn.length` |
| `cardId` | `CardId` | Unique within the active reading |

### `ReadingState`
In-memory application state for the active session (`FR-002`, `FR-003`, `FR-007`,
`FR-013`, `FR-015`).

| Field | Type | Constraints |
|-------|------|-------------|
| `locale` | `Locale` | Defaults to `'it'` |
| `drawn` | `readonly DrawnSlot[]` | Length `0..5`; all `cardId` values strictly unique |
| `remainingPool` | `readonly CardId[]` | Shuffled subset of the 22 deck IDs disjoint from `drawn`; `drawn.length + remainingPool.length === 22` |
| `activeCardIndex` | `number \| null` | `null` when detail dialog is closed; otherwise integer `0..drawn.length - 1` |
| `copyStatus` | `'idle' \| 'copied' \| 'fallback'` | Feedback status for the Copy Discussion Guide action (`FR-014`) |

---

## 2. Persistence Schema (`localStorage`)

Storage key: `bookclub-tarot:reading:v1`

### `PersistedReadingV1`

```json
{
  "version": 1,
  "locale": "it",
  "drawnCardIds": ["09-hermit", "16-tower", "17-star"]
}
```

### Validation & Recovery Rules (`FR-013`, `FR-015`)
On hydration from `localStorage`:
1. Wrap storage reads in `try/catch` (handles disabled storage or privacy mode).
2. Parse JSON defensively; verify object shape and `version === 1`.
3. Validate `locale` is `'it'` or `'en'`; default to `'it'` if invalid.
4. Validate `drawnCardIds` is an array of `0..5` unique strings where every ID exists in
   the canonical 22-card deck.
5. If `drawnCardIds` fails validation, discard invalid spread data silently and start
   with `drawn = []` (preserving a valid `locale` if present, otherwise `'it'`).
6. Reconstruct `remainingPool` by shuffling all canonical deck IDs not present in
   `drawnCardIds`.

---

## 3. State Transitions & Invariants

| Action | Precondition | Postcondition | Side Effects |
|--------|--------------|---------------|--------------|
| `INIT(persisted)` | App startup | Validated `locale` & `drawn` restored; `remainingPool` shuffled with remaining cards; `activeCardIndex = null` | None |
| `DRAW_ONE()` | `drawn.length < 5` | Pops 1 card from `remainingPool`, appends to `drawn` at slot `drawn.length + 1` | Persist `PersistedReadingV1`; announce updated count |
| `DRAW_ONE()` | `drawn.length === 5` | No-op (state unchanged; invariant `drawn.length <= 5` preserved) | None |
| `DEAL_SPREAD(count)` | `drawn.length === 0` and `count ∈ {1,2,3,4,5}` | Pops `count` distinct cards from `remainingPool` into `drawn` slots `1..count` | Persist `PersistedReadingV1`; staggered card-flip reveal |
| `DEAL_SPREAD(count)` | `drawn.length > 0` or invalid `count` | No-op (prevents accidental overwrite of in-progress reading) | None |
| `OPEN_CARD(index)` | `0 <= index < drawn.length` | Sets `activeCardIndex = index` | Opens `<dialog>` with full card details |
| `NAVIGATE_CARD(delta)` | `activeCardIndex !== null` and `drawn.length > 1` | Updates `activeCardIndex` within `0..drawn.length - 1` (wraps or clamps deterministically: wrap-around for effortless carousel browsing) | Updates dialog content & announces card position |
| `CLOSE_CARD()` | `activeCardIndex !== null` | Sets `activeCardIndex = null` | Closes `<dialog>` and restores focus to triggering card button |
| `SET_LOCALE(locale)` | `locale ∈ {'it', 'en'}` | Updates `locale`; preserves `drawn`, `remainingPool`, and `activeCardIndex` unchanged | Persist `PersistedReadingV1`; updates `<html lang>` and all visible text immediately |
| `RESET_READING()` | Any state | `drawn = []`, `remainingPool = shuffle(ALL_22_IDS)`, `activeCardIndex = null`, `copyStatus = 'idle'` | Persist `PersistedReadingV1`; closes open dialog |
| `COPY_GUIDE()` | `drawn.length >= 1` | Generates formatted guide in active `locale`; sets `copyStatus = 'copied'` on success or `'fallback'` on clipboard rejection | Copies to clipboard or opens selectable fallback dialog |

### Core Domain Invariants (Verified by Unit Tests)
1. **Deck Completeness**: `TAROT_DECK.length === 22`, arcana numbers `0..21` contiguous,
   every card has unique `id`, unique existing WebP illustration in `public/cards/` (plus
   `public/cards/card-back.webp`), and complete IT + EN copy with `>= 3` discussion hints
   in each language (`SC-002`).
2. **Uniqueness & Cap**: For every reachable state, `0 <= drawn.length <= 5`,
   `new Set(drawn.map(d => d.cardId)).size === drawn.length`, and `drawn` is strictly
   disjoint from `remainingPool` (`SC-003`).
3. **Unbiased Shuffle**: Fisher-Yates shuffle using injectable RNG (defaulting to
   `crypto.getRandomValues` with `Math.random` fallback) yields zero duplicates and
   uniform card frequency across 1,000 simulated 5-card draws (`SC-003`).
