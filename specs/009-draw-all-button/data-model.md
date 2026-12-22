# Data Model: Single "Draw All" Button Replacing Quick-Spread Presets

**Feature**: `009-draw-all-button` | **Date**: 2026-12-22

No persisted storage (`PersistedReadingV1`) or shareable URL (`#r=`) schemas change. Changes are scoped to the reading domain transition, `DeckAltarProps`, and `UiDictionary` copy keys.

## 1. Reading Domain Transition (`src/domain/reading.ts`)

| Function | Signature | Constraints |
|---|---|---|
| `drawAllRemainingCards` | `(state: ReadingState, rng?: RandomGenerator) => ReadingState` | Draws `MAX_SPREAD_CARDS - state.drawn.length` unique cards (`0 <= drawn.length <= 5`); returns `state` unchanged when `drawn.length >= 5`; preserves existing `state.drawn` entries untouched; applies `state.dealFaceDown` only to newly drawn slots; recycles discarded non-table cards if `remainingPool` is smaller than remaining slots |

Removed dead function: `dealQuickSpread`.

## 2. `DeckAltarProps` (`src/components/DeckAltar.tsx`)

| Change | Field (`DeckAltarProps.<field>`) | Type | Constraints |
|---|---|---|---|
| Removed | `DeckAltarProps.onQuickDeal` | `(count: SlotNumber) => void` | Replaced by `onDrawAll` |
| Added | `DeckAltarProps.onDrawAll` | `() => void` | Invoked when `[data-action="draw-all"]` is activated while `drawnCount < MAX_SPREAD_CARDS` |

## 3. `UiDictionary` Updates (`src/data/i18n.ts`)

### Removed Keys (Dead Code Elimination)

- `UiDictionary.quickDealLabel`
- `UiDictionary.quickDealOption`
- `UiDictionary.quickDealAria`
- `UiDictionary.announceDealt`

### Added Keys

| Field (`UiDictionary.<key>`) | Constraints | IT | EN |
|---|---|---|---|
| `UiDictionary.drawAllCta` | Non-empty concise label | `'Pesca Tutte'` | `'Draw All'` |
| `UiDictionary.drawAllAria` | `(remaining: number) => string`; handles `0`, `1`, and `2..5` | `remaining <= 0 ? 'Stesa completa (5 su 5)' : remaining === 1 ? 'Pesca l’ultima carta rimanente fino al limite di 5' : \`Pesca tutte le ${remaining} carte rimanenti fino al limite di 5\`` | `remaining <= 0 ? 'Spread complete (5 of 5)' : remaining === 1 ? 'Draw the final remaining card to reach 5' : \`Draw all ${remaining} remaining cards to reach 5\`` |
| `UiDictionary.announceDrewAll` | `(added: number, total: number, max: number, faceDown: boolean) => string`; singular (`1`) & plural (`2..5`), face-up & face-down | Singular/plural Italian announcement reflecting revealed vs face-down count and `${total} di ${max}` | Singular/plural English announcement reflecting revealed vs face-down count and `${total} of ${max}` |
