# Data Model: Tabletop Left-Side Deck & Streamlined Quick Commands

**Feature**: `006-table-deck-layout` | **Date**: 2026-12-22

No domain state (`ReadingState`), persistence (`PersistedReadingV1`), or shareable URL (`#r=`) data models change in this feature. All changes are purely presentation-layer component boundaries and localized UI copy.

## UI Component Prop Contracts

### 1. `DeckStackProps` (in `src/components/DeckStack.tsx`)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `locale` | `Locale` | Required (`'it' \| 'en'`) | Selects localized heading, cue, alt text, and `aria-label` |
| `drawnCount` | `number` | Required; integer `0 <= drawnCount <= MAX_SPREAD_CARDS` (5) | Determines `isFull = drawnCount >= MAX_SPREAD_CARDS`, disabling button and switching cue to `deckFullCue` |
| `shuffleVersion` | `number` | Required; non-negative monotonic counter | Drives non-blocking decorative riffle shuffle animation on reset (suppressed when `prefers-reduced-motion` is active) |
| `onDrawOne` | `() => void` | Required callback | Invoked when clicking/tapping/activating the tabletop deck while `!isFull` |

### 2. `DeckAltarProps` (updated in `src/components/DeckAltar.tsx`)

Retains all quick-command props (`locale`, `drawnCount`, `revealedCount`, `dealFaceDown`, `isPresentationMode`, `copyStatus`, `shareStatus`, `shareNotice`, `onQuickDeal`, `onToggleDealFaceDown`, `onRevealAll`, `onPickTableIcebreaker`, `onTogglePresentationMode`, `onCopyGuide`, `onShareSpread`, `onReset`, `onDismissShareNotice`, and button refs); **removes** `shuffleVersion` and `onDrawOne` since the deck stack now owns single-card drawing and shuffle animation.

### 3. `UiDictionary` Updates (in `src/data/i18n.ts`)

| Change | Key | IT | EN |
|---|---|---|---|
| Removed (dead code) | `drawnCounter`, `drawCardCta`, `emptyTableHint`, `deckStackLabel` | — | — |
| Added | `deckHeading` | `'Mazzo'` | `'Deck'` |
| Added | `deckDrawCue` | `'Tocca per pescare'` | `'Tap to draw'` |
| Added | `deckFullCue` | `'Stesa completa'` | `'Spread full'` |
| Retained | `drawCardAria`, `deckLimitReached`, `deckBackAlt`, `announceDrawn`, `announceDealt`, `announceReset` | Unchanged | Unchanged |
