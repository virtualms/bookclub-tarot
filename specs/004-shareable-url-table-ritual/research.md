# Phase 0 Research: Shareable Reading Link & Tactile Table Ritual

**Feature**: `004-shareable-url-table-ritual`  
**Date**: 2026-12-22  
**Status**: Complete — zero unresolved clarifications

---

## R1. Client-Side Shareable URL Encoding & Lifecycle

- **Decision**: Encode shareable readings in a versioned, compact, human-readable URL hash fragment:
  `#r=1.<locale>.<slotToken>(,<slotToken>)*`
  where each `<slotToken>` is `<arcana2Digit>[h][:<modCode>]`:
  - `arcana2Digit`: `'00'`..`'21'` matching `CARD_IDS` prefixes
  - `h`: optional flag indicating concealed/face-down (`revealed: false`); omitted when face-up (`revealed: true`)
  - `:<modCode>`: optional modifier code (`s` = `setting`, `c` = `character`, `t` = `turning-point`, `n` = `tension`, `r` = `resonance`)
- **Rationale**:
  - Works identically across GitHub Pages subpaths (`base: './'`), local Vite dev/preview servers, and static hosts without server rewrites or query-cache busting.
  - Ultra-compact (~45–65 characters after `#` for a full 5-card spread with modifiers) so links look clean in WhatsApp, Telegram, Discord, and email chats.
  - Zero third-party compression libraries (aligns with Constitution Principle III: Maintainability & Sustainable Simplicity).
  - Deterministically parseable and strictly validated: invalid versions, unknown card numbers, duplicate cards, >5 slots, or malformed tokens are caught cleanly without throwing.
- **URL Lifecycle & History Hygiene**:
  - On mount, `useReadingSession` checks the incoming hash (`options.shareHash ?? window.location.hash`).
  - A valid or partially recoverable `#r=...` takes precedence over `localStorage` and immediately saves to `localStorage`.
  - On any subsequent user state mutation (`draw`, `quickDeal`, `reveal`, `revealAll`, `redraw`, `reorder`, `setModifier`, `randomModifier`, `reset`, `setLocale`), if the browser URL still contains `#r=`, the app clears the hash in-place via `window.history.replaceState(null, '', cleanUrl)`. This satisfies both FR-004 (refresh keeps edits instead of reverting to the stale shared link) and FR-006 (never pollutes browser Back/Forward history).
- **Alternatives Considered**:
  - *Base64-encoded JSON in query string (`?s=eyJ...`)*: Longer, opaque, sensitive to static hosting query routing/stripping, and harder to debug.
  - *Continuously pushing hash on every state change (`location.hash = ...`)*: Pollutes browser Back history on every click and violates FR-006.
  - *Shortener / backend database*: Violates static zero-backend architecture.

---

## R2. Single-Card Redraw ("Mulligan") & Discarded Pool Recycling

- **Decision**: Add `discardedPool: readonly CardId[]` to `ReadingState` (transient to the active reading, cleared on `resetReading`). When `redrawCard(state, index, rng)` runs on a revealed slot:
  1. The replaced card ID is appended to `discardedPool`.
  2. If `remainingPool.length > 0`, pop `remainingPool[0]` as the replacement card.
  3. If `remainingPool.length === 0`, shuffle all non-table cards excluding the just-replaced card (from `discardedPool`, or falling back to `CARD_IDS` minus current table cards and replaced card) into a fresh `remainingPool`, pop the first card, and set `discardedPool = [replacedId]`.
  4. The slot preserves its `position` and `modifierId` and remains `revealed: true`.
- **Rationale**:
  - With 22 Major Arcana and at most 5 cards on the table, at least 16 other cards always exist off-table besides the just-replaced card. Thus redraw can never immediately return the exact same card and can never dead-end even if a group redraws 20+ times in one evening.
  - Keeping `discardedPool` transient avoids bloating `PersistedReadingV1` or the shareable URL while guaranteeing full determinism when an injectable `rng` is provided in tests.
- **Alternatives Considered**:
  - *Returning replaced card straight back into `remainingPool`*: Could immediately redraw the exact same card on the next draw/redraw, violating FR-013.
  - *Disabling redraw once `remainingPool` hits 0*: Violates FR-013 and creates a frustrating dead-end during long discussions.

---

## R3. Face-Down Deal & Spoiler-Safe Reveal Flow

- **Decision**: Add `revealed: boolean` on `DrawnSlot` (default `true`) and `dealFaceDown: boolean` on `ReadingState` (default `false`, preserved across `resetReading`).
  - Reuse the existing 3D perspective card structure (`.tarot-card-inner` with `.tarot-card-face--back` at `rotateY(180deg)` and `.tarot-card-face--front` at `rotateY(0deg)`).
  - Drive face-down vs face-up state through Motion's `animate` target (`rotateY: revealed ? 0 : 180`), keyed by `slot.cardId`, so:
    - Fresh face-up deal: `180deg -> 0deg` (existing behavior unchanged).
    - Fresh face-down deal: lands smoothly at `rotateY: 180deg` (`opacity: 0.2 -> 1`, `y: 12 -> 0`, `scale: 0.94 -> 1`).
    - Clicking a face-down card or "Reveal All": smoothly flips `180deg -> 0deg` (staggered on Reveal All via `revealBatch` map).
  - Spoiler prevention:
    - While `!slot.revealed`, card button `aria-label` announces only slot number + concealed state (never card title or artwork description); `<img>` on the hidden front face uses `alt=""` and `aria-hidden="true"` until revealed; `<CardModifierBar>` and Redraw controls are not rendered.
    - `openCardDetail` ignores unrevealed indices; `stepCardDetail` cycles exclusively through revealed indices; `formatDiscussionGuide` filters exclusively to revealed slots (and Copy Guide is disabled when 0 cards are revealed).
- **Rationale**:
  - Maximizes reuse of the existing GPU-composited 3D flip card system with zero layout shift and zero new dependencies.
  - Guarantees 100% spoiler safety across visual UI, screen readers, keyboard navigation, and clipboard exports (SC-004).
- **Alternatives Considered**:
  - *Separate hidden card component swapping to `<TarotCard>` on click*: Would break the smooth 3D flip transition from back to front and cause remount flicker.

---

## R4. Card Reordering: Native HTML5 Drag-and-Drop + Accessible Step Controls

- **Decision**: Support two complementary reorder mechanisms calling the exact same pure `reorderCards(state, fromIndex, toIndex)` domain action:
  1. **Native HTML5 Drag-and-Drop** on filled slots (`draggable={totalDrawn > 1}`, `onDragStart`, `onDragOver`, `onDrop`, `onDragEnd`) with subtle gold drop-target outline styling (`.spread-slot--dragging`, `.spread-slot--drop-target`).
  2. **Accessible Move Controls** (`←` Move earlier / `→` Move later) in each filled slot's `.slot-actions-bar` (shown whenever `totalDrawn > 1`), operable via mouse, touch (44×44 px on mobile), and keyboard (`Enter`/`Space`), with live-region announcement of the card's new position and focus continuity.
- **Rationale**:
  - Zero new packages (`@dnd-kit` or similar would add ~30KB and maintenance overhead for a 5-item flat list, violating Constitution Principle III).
  - Native HTML5 DnD handles desktop pointer dragging cleanly, while explicit `←`/`→` buttons provide first-class WCAG AA keyboard, screen-reader, and mobile touch ergonomics without conflicting with vertical scroll gestures.
- **Alternatives Considered**:
  - *Motion `<Reorder.Group>`*: Motion's `Reorder` is single-axis (`x` or `y`) and does not support multi-row responsive CSS Grids (5 cols on desktop → 3 cols on tablet → 2 cols on mobile).
  - *`@dnd-kit/core`*: Overkill for a maximum of 5 slots and adds dependency weight.

---

## R5. Non-Blocking Tactile Deck Shuffle Animation

- **Decision**: Increment a `shuffleVersion` counter in `useReadingSession` on `RESET`. Inside `DeckAltar.tsx`, render two decorative card-back layers beneath the top card inside `.deck-stack-btn`, driven by Motion keyframes keyed by `shuffleVersion` (or animating on `shuffleVersion > 0`) for `460ms` (`< 600ms`, SC-005).
  - Under `useReducedMotion() === true` (and `<MotionConfig reducedMotion="user">`), suppress all `x`/`rotate` lateral riffle movement and show an instant subtle border/opacity confirmation instead.
  - Because the `<button className="deck-stack-btn">` itself is never disabled or unmounted during the animation, an immediate Draw click interrupts/proceeds with zero delay.
- **Rationale**:
  - Delivers unmistakable tactile deck-shuffle feedback using GPU-composited `transform` and `opacity` only, strictly under 600ms, never blocking user input.
- **Alternatives Considered**:
  - *Blocking `isShuffling` state with `setTimeout` disabling draw*: Directly violates US6 AC2 / FR-016 / SC-005.

---

## R6. Session Storage Backward Compatibility (`PersistedReadingV1`)

- **Decision**: Extend `PersistedReadingV1` in place (still `version: 1`) with optional fields:
  - `revealed?: readonly boolean[]`
  - `dealFaceDown?: boolean`
  - When loading older stored payloads missing `revealed`, default every slot to `true`; when missing `dealFaceDown`, default to `false`.
- **Rationale**: Preserves 100% seamless migration for existing users without losing saved readings (FR-017) and keeps `STORAGE_KEY = 'bookclub-tarot:reading:v1'` unchanged.
