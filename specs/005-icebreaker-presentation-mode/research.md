# Research & Technical Decisions: Icebreaker Prompt Picker & Presentation Mode

**Feature**: `005-icebreaker-presentation-mode` | **Date**: 2026-12-22

## Decision 1: Non-Repeating Icebreaker Selection Algorithm

- **Decision**: Implement a pure deterministic picker in `src/domain/icebreaker.ts` keyed by `IcebreakerKey = "${cardId}:${promptIndex}"` with an in-memory history list scoped independently for table-wide picks and single-card picks.
- **Rationale**:
  - Guarantees 100% distinct prompts across the first $N$ draws for any pool of size $N \ge 2$ (`SC-002`).
  - When all $N$ prompts have been visited, resets the cycle while excluding the immediately preceding prompt (`lastSelection`) so a reset never causes a confusing back-to-back repeat.
  - Storing `{ cardId, promptIndex }` instead of translated text guarantees instant, lossless live translation when switching between Italian and English (`FR-007`, `SC-006`) and automatic slot-number tracking when cards are reordered (`FR-008`).
  - Pruning history entries against the current eligible candidate pool ensures newly revealed cards join cleanly and redrawn/removed cards never pollute the pool.
- **Alternatives considered**:
  - *Simple random excluding only last pick*: Rejected because on a 3–6 prompt pool, groups frequently hit repeats after only 2 clicks (A → B → A).
  - *Pre-shuffled queue persisted in reducer*: Rejected as brittle when cards are revealed, redrawn, or added mid-session; set-filtering against live candidates handles dynamic pool growth/shrinkage cleanly with zero sync bugs.

## Decision 2: Presentation Mode Layout Strategy (In-Viewport Clean Stage)

- **Decision**: Implement Presentation Mode as an in-viewport maximized layout (`.tarot-shell--presentation` + `.spread-grid--presentation[data-card-count="1..5"]`) rather than invoking the browser Fullscreen API.
- **Rationale**:
  - Works identically and reliably on iOS Safari / iPadOS (where `Element.requestFullscreen()` is unsupported or restricted on mobile viewports), desktop browsers, and single-window video-call screen sharing (Zoom, Meet, Teams) without jarring permission dialogs or browser fullscreen chrome overlays.
  - Preserves native `<dialog>` top-layer modals (`CardDetailDialog`, `CardArtworkLightbox`) cleanly inside Presentation Mode without breaking fullscreen stacking contexts.
  - Using card-count-aware CSS grid templates (`data-card-count="1"` through `"5"`) lets 1–5 drawn cards scale generously while maintaining exact `5 / 8` card aspect ratio and zero horizontal overflow across `320px`, `390px`, `820px`, and `1280px+`.
- **Alternatives considered**:
  - *Browser Fullscreen API (`requestFullscreen`)*: Rejected due to iOS Safari limitations, screen-share UX friction, and user-gesture requirements on `Escape` / focus return.
  - *Separate modal overlay duplicating `SpreadGrid`*: Rejected as violating DRY/simplicity (Principle III) and risking state divergence with card flip animations and focus management.

## Decision 3: Layered Escape Dismissal & Focus Continuity

- **Decision**: Keep `ModalDialog`'s existing `Escape` handling untouched for `CardArtworkLightbox`, `CardDetailDialog`, and `CopyFallbackDialog`; attach a single `window` `keydown` listener in `BookclubTarotApp` gated on `isPresentationMode && !isDetailOpen && !isArtworkZoomed && !isAnyFallbackOpen` to exit Presentation Mode on `Escape`, and restore focus via refs (`presentationButtonRef` on presentation exit; `icebreakerButtonRef` on spotlight dismiss).
- **Rationale**:
  - Guarantees strict deterministic layered dismissal (`lightbox -> detail dialog -> presentation mode`, `FR-013`) without fighting native `<dialog>` `cancel` events.
  - Because `DeckAltar` unmounts while `isPresentationMode === true` and remounts immediately upon exit, restoring focus inside a `useEffect` watching the `wasPresentationMode -> !isPresentationMode` transition reliably focuses `presentationButtonRef.current` right after `DeckAltar` mounts.
- **Alternatives considered**:
  - *Global capture-phase Escape interceptor managing all layers*: Rejected because native `<dialog>` fires both `keydown` and `cancel` events across browsers; keeping `<dialog>` ownership intact preserves all existing modal E2E guarantees.

## Decision 4: Visibility of Disabled Controls on Empty Table

- **Decision**: Render both the table-level `Random Icebreaker` button and the `Presentation Mode` toggle inside `DeckAltar`'s `.action-bar` even when `drawnCount === 0`, with `disabled={revealedCount === 0}` and `disabled={drawnCount === 0}` respectively.
- **Rationale**:
  - Directly satisfies `US1/AC5` ("Given an empty reading table... the table-level 'Random Icebreaker' action is disabled"), `US2/AC5` ("Given an empty reading table... the Presentation Mode toggle is disabled"), `FR-002`, and `FR-009`, while making both capabilities immediately discoverable before dealing.
- **Alternatives considered**:
  - *Hiding buttons when `drawnCount === 0`*: Rejected because it hides discoverability and contradicts the explicit empty-table disabled acceptance scenarios.

## Decision 5: Transient State Boundary (Storage & Shareable URL)

- **Decision**: Keep `tableIcebreaker`, `tableIcebreakerHistory`, `cardIcebreaker`, `cardIcebreakerHistory`, and `isPresentationMode` strictly inside `SessionReducerState` in `useReadingSession.ts`, excluded from `PersistedReadingV1` and `encodeShareHash`/`decodeShareHash`.
- **Rationale**:
  - Directly satisfies `FR-014` and keeps `#r=1...` shareable URLs compact and backward-compatible with zero storage migration risk.
- **Alternatives considered**:
  - *Encoding presentation mode in URL hash*: Rejected by spec (`FR-014`) so recipients of shared links always land on the full interactive table.
