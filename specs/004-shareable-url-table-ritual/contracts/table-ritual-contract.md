# Contract: Table Ritual & Interactive Controls

**Feature**: `004-shareable-url-table-ritual`  
**Scope**: Domain actions (`src/domain/reading.ts`), Session Hook (`src/hooks/useReadingSession.ts`), and UI Components (`DeckAltar`, `SpreadGrid`, `SpreadSlot`, `TarotCard`, `CardDetailDialog`, `CardArtworkLightbox`, `CopyFallbackDialog`)

---

## 1. Domain Actions (`src/domain/reading.ts`)

| Function | Signature | Contract |
| --- | --- | --- |
| `setDealFaceDown` | `(state: ReadingState, enabled: boolean) => ReadingState` | Toggles `state.dealFaceDown`. Returns same reference if unchanged. |
| `revealCard` | `(state: ReadingState, index: number) => ReadingState` | Sets `drawn[index].revealed = true`, resets `copyStatus: 'idle'`. No-op if out of bounds or already revealed. |
| `revealAllCards` | `(state: ReadingState) => ReadingState` | Reveals every unrevealed slot in `drawn`, resets `copyStatus: 'idle'`. No-op if none are face-down. |
| `redrawCard` | `(state: ReadingState, index: number, rng?: RandomGenerator) => ReadingState` | Replaces `drawn[index].cardId` with a fresh card not on the table and not equal to the replaced card, recycling `discardedPool` if `remainingPool` is empty. Preserves `position`, `modifierId`, and `revealed: true`. No-op if slot missing or `!slot.revealed`. |
| `reorderCards` | `(state: ReadingState, fromIndex: number, toIndex: number) => ReadingState` | Moves slot from `fromIndex` to `toIndex`, recomputes `position: 1..N`, keeps `modifierId` & `revealed` attached to the moved card, updates `activeCardIndex` if open, resets `copyStatus: 'idle'`. No-op if out of bounds or `fromIndex === toIndex`. |
| `openCardDetail` | `(state: ReadingState, index: number) => ReadingState` | Rejects unrevealed slots (`!drawn[index]?.revealed`). |
| `stepCardDetail` | `(state: ReadingState, delta: -1 \| 1) => ReadingState` | Circularly steps only across revealed card indices. No-op if fewer than 2 revealed cards. |

---

## 2. UI Data-Action & Accessibility Contract

| Surface | Element / Selector | Role / ARIA | Behavior |
| --- | --- | --- | --- |
| `DeckAltar` | `[data-action="toggle-face-down"]` | `button[role="switch"]`, `aria-checked={dealFaceDown}` | Toggles concealed deal mode (default `false`) |
| `DeckAltar` | `[data-action="reveal-all"]` | `button` (rendered only when at least 1 card is face-down) | Reveals all remaining face-down cards with staggered flip |
| `DeckAltar` | `[data-action="share-spread"]` | `button` (rendered when `drawnCount > 0`) | Copies shareable URL to clipboard or opens fallback dialog |
| `DeckAltar` | `[data-action="copy-guide"]` | `button`, `disabled={revealedCount === 0}` | Copies discussion guide for revealed cards only |
| `DeckAltar` | `[data-testid="share-status-banner"]` | `p[role="status"]` | Confirms shareable link copied |
| `DeckAltar` | `[data-testid="share-invalid-notice"]` | `p[role="status"]` | Informs user when an incoming shared link was invalid/partial |
| `DeckAltar` | `.deck-stack-visual` | Decorative layers keyed by `shuffleVersion` | Plays <600ms non-blocking shuffle animation on `RESET` (reduced-motion safe) |
| `SpreadSlot` (empty) | `[data-action="draw-from-slot"]` | `button`, localized `aria-label` | Draws next card into next sequential open slot |
| `TarotCard` (face-down) | `[data-action="reveal-card"]` | `button`, spoiler-free `aria-label` (slot # only, no card title) | Flips card face-up (`rotateY: 180 -> 0`) and announces reveal |
| `TarotCard` (revealed) | `[data-action="open-card"]` | `button`, full card `aria-label` | Opens `CardDetailDialog` |
| `SpreadSlot` (filled) | `[data-action="move-card-left"]` | `button`, disabled at `index === 0`, hidden when `totalDrawn <= 1` | Moves card to `index - 1`, preserves focus, announces new position |
| `SpreadSlot` (filled) | `[data-action="move-card-right"]` | `button`, disabled at `index === totalDrawn - 1`, hidden when `totalDrawn <= 1` | Moves card to `index + 1`, preserves focus, announces new position |
| `SpreadSlot` (filled, revealed) | `[data-action="redraw-card"]` | `button`, hidden when `!slot.revealed` | Replaces card in place, preserving slot modifier |
| `SpreadSlot` (filled) | `li.spread-slot[draggable="true"]` | Drag-and-drop source/target when `totalDrawn > 1` | Dropping onto another filled slot calls `onReorderCard(fromIndex, toIndex)` |
| `CardDetailDialog` | `[data-action="redraw-detail-card"]` | `button` in artwork column | Replaces currently inspected card in place, keeping dialog open and focused |
| `CardDetailDialog` & `CardArtworkLightbox` | Prev/Next buttons & Arrow keys | Hidden when `revealedCount <= 1` | Steps strictly among revealed cards only |
| `CopyFallbackDialog` | `[data-action="select-fallback-text"]` | Shared modal accepting `title`, `hint`, `text` | Supports both Discussion Guide fallback and Share Link fallback |

---

## 3. Touch Target & Responsive Invariants

- All interactive buttons on mobile (`<= 780px`), including `toggle-face-down`, `share-spread`, `reveal-all`, `move-card-left`, `move-card-right`, `redraw-card`, `redraw-detail-card`, and `draw-from-slot`, MUST maintain a minimum bounding box of **44×44 px** (45px min-height on animated modal buttons to prevent subpixel float rounding below 44px).
- Zero horizontal overflow across `1440×900`, `834×1112`, `390×844`, and `320×660`.
- Zero `dangerouslySetInnerHTML`, zero inline ad-hoc hex colors (use CSS custom properties from `src/styles/tokens.css`), and 100% bilingual IT/EN copy in `src/data/i18n.ts`.
