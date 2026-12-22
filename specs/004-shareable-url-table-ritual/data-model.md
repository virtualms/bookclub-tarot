# Data Model: Shareable Reading Link & Tactile Table Ritual

**Feature**: `004-shareable-url-table-ritual`  
**Date**: 2026-12-22

---

## 1. Core Domain Types (`src/domain/types.ts`)

### `DrawnSlot` (extended)
| Field | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `position` | `SlotNumber` (`1 \| 2 \| 3 \| 4 \| 5`) | Always equals `index + 1` in `drawn` | Recomputed contiguously on reorder |
| `cardId` | `CardId` | Unique across `drawn`, member of `CARD_IDS` | Never duplicated on table |
| `modifierId` | `ModifierId \| null` | Valid member of `MODIFIER_IDS` or `null` | Preserved on redraw & reorder |
| `revealed` | `boolean` | Defaults to `true` for legacy/standard draws | `false` when dealt in `dealFaceDown` mode until tapped or revealed |

### `ReadingState` (extended)
| Field | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `locale` | `Locale` (`'it' \| 'en'`) | Defaults to `'it'` | Included in shareable URL and storage |
| `drawn` | `readonly DrawnSlot[]` | Length `0..5`, unique `cardId`s | Ordered table slots |
| `remainingPool` | `readonly CardId[]` | Disjoint from `drawn` and `discardedPool` | Source for draw, quick-deal, redraw |
| `discardedPool` | `readonly CardId[]` | Disjoint from `drawn` and `remainingPool` | Cards replaced via redraw; recycled automatically if `remainingPool` empties; cleared on reset |
| `dealFaceDown` | `boolean` | Defaults to `false` | Determines initial `revealed` state of newly drawn/dealt cards; preserved across reset |
| `activeCardIndex` | `number \| null` | `null` or index of a **revealed** slot in `drawn` | Kept synchronized on reorder/redraw; cleared on reset |
| `copyStatus` | `CopyStatus` (`'idle' \| 'copied' \| 'fallback'`) | Unchanged for backward compatibility | Tracks Discussion Guide clipboard state |

### `PersistedReadingV1` (backward-compatible extension)
| Field | Type | Required | Default on Load |
| --- | --- | --- | --- |
| `version` | `1` | Yes | Must equal `1` |
| `locale` | `Locale` | Yes | `'it'` |
| `drawnCardIds` | `readonly CardId[]` | Yes | `[]` |
| `modifiers` | `readonly (ModifierId \| null)[]` | No | All `null` |
| `revealed` | `readonly boolean[]` | No | All `true` |
| `dealFaceDown` | `boolean` | No | `false` |

---

## 2. Shareable Reading Payload (`src/domain/share-url.ts`)

### Encoded Grammar
```text
#r=1.<locale>.<slotToken>(,<slotToken>)*
```
- `version`: `'1'`
- `locale`: `'it'` | `'en'`
- `slotToken`: `<cardNum>[h][:<modCode>]`
  - `cardNum`: `'00'`..`'21'` (maps 1-to-1 to `CARD_IDS[0..21]`)
  - `h`: optional literal `'h'` → `revealed = false`; omitted → `revealed = true`
  - `modCode`: optional 1-char code mapped via static table:
    - `'s'` ↔ `'setting'`
    - `'c'` ↔ `'character'`
    - `'t'` ↔ `'turning-point'`
    - `'n'` ↔ `'tension'`
    - `'r'` ↔ `'resonance'`

### `ShareDecodeResult` (discriminated union)
| Variant | Fields | Meaning |
| --- | --- | --- |
| `none` | `{ kind: 'none' }` | No `#r=` parameter present in input hash |
| `ok` | `{ kind: 'ok'; payload: RestoredReadingInput }` | Valid shared reading with 1–5 unique cards |
| `partial` | `{ kind: 'partial'; payload: RestoredReadingInput; reason: string }` | Recovered 1–5 valid unique cards while ignoring invalid/duplicate/excess tokens or bad modifier codes; triggers user notice |
| `invalid` | `{ kind: 'invalid'; reason: string }` | Hash contained `#r=` but could not recover any valid reading; falls back to empty table + triggers user notice |

---

## 3. Session UI State (`src/hooks/useReadingSession.ts`)

Transient presentation state managed atomically alongside `ReadingState` in `sessionReducer` (never persisted to `localStorage` or share URLs):

| Field | Type | Purpose |
| --- | --- | --- |
| `isArtworkZoomed` | `boolean` | Existing lightbox open state (auto-closed on detail close or reset) |
| `dealBatch` | `ReadonlyMap<CardId, number>` | Stagger order for freshly dealt or freshly redrawn cards |
| `revealBatch` | `ReadonlyMap<CardId, number>` | Stagger order for cards flipped face-up via "Reveal All" |
| `detailNavDirection` | `-1 \| 0 \| 1` | Directional cross-fade for Prev/Next card stepping |
| `shuffleVersion` | `number` | Monotonic counter incremented on `RESET` to trigger deck shuffle animation |
| `shareStatus` | `'idle' \| 'copied' \| 'fallback'` | Clipboard confirmation / manual-copy fallback state for Share Spread |
| `shareNotice` | `'invalid-link' \| null` | Friendly recovery notice when an invalid/partial `#r=` link was opened; cleared on next action or dismiss |
| `announcement` | `LiveAnnouncement` (`{ id, message }`) | Polite `aria-live` announcements for every state change |

---

## 4. State Transition Invariants

1. **Disjoint Deck Partition**: At all times, `drawn.map(s => s.cardId)`, `remainingPool`, and `discardedPool` are pairwise disjoint and their union equals `CARD_IDS` (size 22).
2. **Contiguous Slot Positions**: For every `i` in `0..drawn.length - 1`, `drawn[i].position === i + 1`.
3. **Zero Spoilers for Face-Down Cards**:
   - `activeCardIndex` is either `null` or points to a slot with `drawn[activeCardIndex].revealed === true`.
   - `stepCardDetail` only visits indices where `slot.revealed === true`.
   - `formatDiscussionGuide` only serializes slots where `slot.revealed === true`.
   - `redrawCard` is a no-op if `!drawn[index]?.revealed`.
4. **No-Dead-End Redraw**: `redrawCard` on a revealed slot always succeeds, always produces a different `cardId` not currently on the table, preserves `position` and `modifierId`, and keeps `revealed: true`.
5. **History Cleanliness**: URL hash `#r=` is cleared via `history.replaceState` on the first user mutation after loading a shared link, never via `pushState`.
