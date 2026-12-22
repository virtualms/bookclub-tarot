# Contract: Icebreaker Prompt Picker & Presentation Mode

**Feature**: `005-icebreaker-presentation-mode` | **Date**: 2026-12-22

## 1. Domain API Contract (`src/domain/icebreaker.ts`)

```ts
export interface IcebreakerPromptRef {
  readonly cardId: CardId;
  readonly promptIndex: number;
}

export type IcebreakerKey = `${CardId}:${number}`;

export interface IcebreakerPickResult {
  readonly selection: IcebreakerPromptRef;
  readonly nextHistory: readonly IcebreakerKey[];
}

export function getIcebreakerKey(ref: IcebreakerPromptRef): IcebreakerKey;
export function getRevealedSpreadPrompts(
  drawn: readonly DrawnSlot[],
): readonly IcebreakerPromptRef[];
export function getCardPrompts(cardId: CardId): readonly IcebreakerPromptRef[];
export function pickRandomIcebreaker(
  candidates: readonly IcebreakerPromptRef[],
  history: readonly IcebreakerKey[],
  lastSelection: IcebreakerPromptRef | null,
  rng?: RandomGenerator,
): IcebreakerPickResult | null;
```

### Behavioral Guarantees
- `getRevealedSpreadPrompts` MUST ignore every slot where `slot.revealed === false`.
- `pickRandomIcebreaker` returns `null` when `candidates.length === 0`.
- When `candidates.length === 1`, returns `{ selection: candidates[0], nextHistory: [getIcebreakerKey(candidates[0])] }`.
- When `candidates.length >= 2`, never selects an item already in `history` while unseen items exist; upon exhaustion, resets `nextHistory` to `[newKey]` and guarantees `getIcebreakerKey(selection) !== getIcebreakerKey(lastSelection)`.

## 2. UI Selector & Interaction Contract

### Table Controls (`DeckAltar.tsx`)
- `[data-action="pick-table-icebreaker"]`:
  - Visible in `.action-bar` at all times.
  - `disabled={revealedCount === 0}`.
  - Click triggers `pickTableIcebreaker`.
- `[data-action="toggle-presentation"]`:
  - Visible in `.action-bar` at all times.
  - `aria-pressed={isPresentationMode}`, `disabled={drawnCount === 0}`.
  - Click triggers `togglePresentationMode`.

### Icebreaker Spotlight (`IcebreakerSpotlight.tsx`)
- Root region: `<section className="icebreaker-spotlight" data-testid="icebreaker-spotlight" aria-label={...}>`.
- Displays:
  - Source card badge: slot `0{slot.position}`, `{card.numeral}`, `{card.title[locale]}`, and optional read-only active narrative lens `{modifier.label[locale]}`.
  - Prompt text: `[data-testid="icebreaker-spotlight-text"]`.
- Actions:
  - `[data-action="icebreaker-another"]`: picks next non-repeating prompt across revealed cards.
  - `[data-action="icebreaker-open-card"]`: opens `CardDetailDialog` on the source card with `promptIndex` highlighted.
  - `[data-action="icebreaker-dismiss"]`: dismisses spotlight and returns focus to the active icebreaker trigger button.

### Source Card Table Highlight (`SpreadSlot.tsx`)
- While `tableIcebreaker` is active, the matching drawn slot renders `data-icebreaker-source="true"` and class `.spread-slot--icebreaker`.

### In-Card Icebreaker (`CardDetailDialog.tsx`)
- Trigger button adjacent to `#dialog-hints-heading`: `[data-action="pick-card-icebreaker"]`.
- Highlighted list item: `.hint-item--highlighted` with `data-icebreaker-highlighted="true"` and visible badge `.hint-highlight-badge` (`✦ Spunto scelto` / `✦ Highlighted prompt`).

### Presentation Mode (`App.tsx`, `PresentationBar.tsx`, `SpreadGrid.tsx`, `SpreadSlot.tsx`)
- Shell container: `.tarot-shell--presentation` with `data-presentation-mode="true"`.
- Hidden while active: `<TarotHeader>`, `<DeckAltar>`, `<footer>`, empty placeholder slots (`[data-action="draw-from-slot"]`), `.slot-actions-bar`, `<CardModifierBar>`.
- Visible while active:
  - `<PresentationBar>` (`[data-testid="presentation-bar"]`, `role="toolbar"`) containing:
    - `[data-action="presentation-icebreaker"]` (`disabled={revealedCount === 0}`),
    - `[data-action="exit-presentation"]`.
  - `<SpreadGrid>` with class `.spread-grid--presentation` and `data-card-count={drawn.length}` showing only drawn slots.
  - `<SpreadSlot>` with interactive `<TarotCard>` (face-down reveal & revealed open detail still work) and optional read-only `.presentation-lens-badge` (`[data-testid="presentation-lens-badge"]`) when `slot.revealed && slot.modifierId !== null`.
  - `<IcebreakerSpotlight>` when active.

## 3. Keyboard, Focus & Accessibility Contract

- **Layered Escape**:
  1. Artwork lightbox open → `Escape` closes only lightbox; focus returns to `artworkTriggerRef`.
  2. Card detail dialog open (no lightbox) → `Escape` closes only detail dialog; focus returns to card button (remaining in Presentation Mode if active).
  3. Copy/Share fallback dialog open → `Escape` closes only fallback dialog.
  4. Presentation Mode active (no dialog/lightbox open) → `Escape` exits Presentation Mode and restores focus to `[data-action="toggle-presentation"]`.
- **Live Announcements**:
  - Picking a table or card icebreaker announces the chosen card title and prompt text in the polite `aria-live="polite"` region.
  - Entering or exiting Presentation Mode announces the mode change in the polite `aria-live="polite"` region.
- **Touch Targets & Contrast**:
  - All new buttons (`pick-table-icebreaker`, `toggle-presentation`, `icebreaker-another`, `icebreaker-open-card`, `icebreaker-dismiss`, `pick-card-icebreaker`, `presentation-icebreaker`, `exit-presentation`) MUST maintain `>=44×44px` hit area on mobile/tablet viewports and meet WCAG AA color contrast (`>=4.5:1` for normal text, `>=3:1` for large text/UI boundaries).
- **Reduced Motion**:
  - Wrapped inside `<MotionConfig reducedMotion="user">`; smooth scroll-into-view inside `CardDetailDialog` uses `'auto'` when `prefers-reduced-motion: reduce` matches.
