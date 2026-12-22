# Data Model: Icebreaker Prompt Picker & Presentation Mode

**Feature**: `005-icebreaker-presentation-mode` | **Date**: 2026-12-22

All new data structures are strictly **transient session state**; `PersistedReadingV1` (`src/domain/types.ts`, `src/storage/session-storage.ts`) and shareable URL payloads (`src/domain/share-url.ts`) are unchanged.

## Entities

### 1. `IcebreakerPromptRef` (in `src/domain/icebreaker.ts`)

Identifies a single localized discussion prompt independently of the active language and slot position.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `cardId` | `CardId` | Required; must be one of the 22 canonical `CARD_IDS` and correspond to a currently drawn, revealed slot when active | Anchors selection across card reordering and locale switches |
| `promptIndex` | `number` | Required; integer `0 <= promptIndex < card.discussionHints[locale].length` (currently `0..2`) | Indexes the localized prompt array in both `it` and `en` |

### 2. `IcebreakerKey` (in `src/domain/icebreaker.ts`)

Canonical string identifier derived from `IcebreakerPromptRef` for cycle tracking.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| *(alias)* | `` `${CardId}:${number}` `` | Deterministic, unique per `(cardId, promptIndex)` pair | Used in `tableIcebreakerHistory` and `cardIcebreakerHistory` |

### 3. `IcebreakerPickResult` (in `src/domain/icebreaker.ts`)

Return value of `pickRandomIcebreaker`.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `selection` | `IcebreakerPromptRef` | Required; guaranteed member of input `candidates` | Never equals `lastSelection` when `candidates.length >= 2` |
| `nextHistory` | `readonly IcebreakerKey[]` | Non-empty; contains only keys present in `candidates`, ending with `getIcebreakerKey(selection)`; resets to `[selectionKey]` when a full cycle rolls over | Bounded by `candidates.length` (max 15 on table, max 3 in card) |

### 4. `SessionReducerState` Extensions (in `src/hooks/useReadingSession.ts`)

| Field | Type | Default | Constraints & Lifecycle |
|---|---|---|---|
| `tableIcebreaker` | `IcebreakerPromptRef \| null` | `null` | Transient; only references a drawn slot with `slot.revealed === true`; cleared on `DISMISS_TABLE_ICEBREAKER`, `RESET`, `HYDRATE_FROM_SHARE`, or when `REDRAW_CARD` replaces `tableIcebreaker.cardId` |
| `tableIcebreakerHistory` | `readonly IcebreakerKey[]` | `[]` | Transient; pruned on `REDRAW_CARD` for replaced card; cleared on `RESET` and `HYDRATE_FROM_SHARE` |
| `cardIcebreaker` | `IcebreakerPromptRef \| null` | `null` | Transient; only active while `reading.activeCardIndex !== null` and `cardIcebreaker.cardId === activeSlot.cardId`; seeded from `tableIcebreaker` on `OPEN_ICEBREAKER_CARD`; cleared on `OPEN_CARD`, `STEP_DETAIL`, `CLOSE_DETAIL`, `REDRAW_CARD` (if active), `RESET`, `HYDRATE_FROM_SHARE` |
| `cardIcebreakerHistory` | `readonly IcebreakerKey[]` | `[]` | Transient; cleared whenever `cardIcebreaker` context changes (`OPEN_CARD`, `STEP_DETAIL`, `CLOSE_DETAIL`, active `REDRAW_CARD`, `RESET`, `HYDRATE_FROM_SHARE`); seeded with `[getIcebreakerKey(tableIcebreaker)]` on `OPEN_ICEBREAKER_CARD` |
| `isPresentationMode` | `boolean` | `false` | Transient; can only transition `false -> true` when `reading.drawn.length > 0`; forced to `false` on `RESET` and when `HYDRATE_FROM_SHARE` results in `drawn.length === 0` |

## State Transition Matrix

| Trigger | `tableIcebreaker` | `tableIcebreakerHistory` | `cardIcebreaker` | `isPresentationMode` |
|---|---|---|---|---|
| `PICK_TABLE_ICEBREAKER` | New ref from revealed spread (or unchanged if 0 revealed) | Updated / cycled | Unchanged | Unchanged |
| `DISMISS_TABLE_ICEBREAKER` | `null` | Preserved | Unchanged | Unchanged |
| `OPEN_ICEBREAKER_CARD` | Preserved | Preserved | Set to `tableIcebreaker` | Unchanged |
| `PICK_CARD_ICEBREAKER` | Unchanged | Unchanged | New ref from active card | Unchanged |
| `OPEN_CARD` (standard click) | Unchanged | Unchanged | `null` (history `[]`) | Unchanged |
| `STEP_DETAIL` / `CLOSE_DETAIL` | Unchanged | Unchanged | `null` (history `[]`) | Unchanged |
| `REDRAW_CARD(index)` | `null` if replaced card matched; else unchanged | Remove keys of replaced card | `null` (history `[]`) if `index === activeCardIndex` | Unchanged |
| `REORDER_CARD(from, to)` | Preserved (slot index recomputed dynamically) | Preserved | Preserved | Unchanged |
| `REVEAL_CARD` / `REVEAL_ALL` | Preserved | Preserved (newly revealed cards enter pool on next pick) | Preserved | Unchanged |
| `SET_LOCALE` | Preserved | Preserved | Preserved | Preserved |
| `TOGGLE_PRESENTATION_MODE` | Preserved | Preserved | Preserved | Toggled (blocked if `drawn.length === 0` when `false`) |
| `EXIT_PRESENTATION_MODE` | Preserved | Preserved | Preserved | `false` |
| `RESET` | `null` | `[]` | `null` (history `[]`) | `false` |
| `HYDRATE_FROM_SHARE` | `null` | `[]` | `null` (history `[]`) | `false` if resulting `drawn.length === 0`, else preserved |
