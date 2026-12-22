# UI Component & Hook Contracts

**Feature**: `002-react-ts-migration` | **Date**: 2026-12-22

This contract defines the public React component interfaces, custom hook API, accessibility/DOM parity invariants, and customization extension points for the migrated Bookclub Tarot application.

---

## 1. Root Application Entry Contract (`src/App.tsx`)

```ts
export interface BookclubTarotAppProps {
  readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  readonly rng?: RandomGenerator;
  readonly copyFn?: (text: string) => Promise<boolean>;
}
```

- Renders inside `<MotionConfig reducedMotion="user">`.
- Synchronizes `document.documentElement.lang` and `document.title` with active `locale` (`'it'` default, `'en'` supported).
- Renders:
  1. `<TarotHeader />` (language switcher, brand title, celestial SVG divider, subtitle)
  2. `<main className="tarot-main">` containing `<DeckAltar />` and `<SpreadGrid />`
  3. `<footer className="tarot-footer">`
  4. Polite screen-reader live region (`className="sr-only"`, `aria-live="polite"`, `aria-atomic="true"`)
  5. `<CardDetailDialog />` (native `<dialog>`, `aria-labelledby="card-detail-title"`)
  6. `<CopyFallbackDialog />` (native `<dialog>`, `aria-labelledby="copy-fallback-title"`)

---

## 2. Session Hook Contract (`src/hooks/useReadingSession.ts`)

```ts
export interface UseReadingSessionOptions {
  readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  readonly rng?: RandomGenerator;
  readonly copyFn?: (text: string) => Promise<boolean>;
}

export interface UseReadingSessionResult {
  readonly state: ReadingState;
  readonly dealBatch: ReadonlyMap<CardId, number>;
  readonly detailNavDirection: -1 | 0 | 1;
  readonly fallbackGuideText: string;
  readonly announcement: LiveAnnouncement;
  readonly drawOne: () => void;
  readonly quickDeal: (count: SlotNumber) => void;
  readonly setModifier: (index: number, modifierId: ModifierId | null) => void;
  readonly randomizeModifier: (index: number) => void;
  readonly openCard: (index: number) => void;
  readonly stepDetail: (delta: -1 | 1) => void;
  readonly closeDetail: () => void;
  readonly reset: () => void;
  readonly changeLocale: (locale: Locale) => void;
  readonly copyGuide: () => Promise<void>;
  readonly closeFallback: () => void;
}
```

- Delegates every domain transition to pure functions in `src/domain/reading.ts`.
- Never stores transient UI/motion state inside `localStorage`.
- Guarantees idempotency on rapid draws once `drawn.length === 5`.

---

## 3. Component Composition Contracts

| Component | Path | Responsibility | Key Props |
|---|---|---|---|
| `TarotHeader` | `src/components/TarotHeader.tsx` | Top bar language switcher (`IT`/`EN` with `aria-pressed`) and brand masthead with `<CelestialDividerSvg />` | `locale`, `onChangeLocale` |
| `DeckAltar` | `src/components/DeckAltar.tsx` | Interactive deck stack button, drawn counter (`0 di 5`), hint text, primary/secondary action buttons, `AnimatePresence` quick-deal preset bar, animated copy confirmation banner | `locale`, `drawnCount`, `copyStatus`, `onDrawOne`, `onQuickDeal`, `onCopyGuide`, `onReset` |
| `SpreadGrid` | `src/components/SpreadGrid.tsx` | Ordered 5-slot spread list (`<ol className="spread-grid">`) rendering `<SpreadSlot />` for slots `1..5` | `locale`, `drawn`, `dealBatch`, `onOpenCard`, `onSelectModifier`, `onRandomModifier`, `registerCardButtonRef` |
| `SpreadSlot` | `src/components/SpreadSlot.tsx` | Single slot header (`01`–`05`), either `<TarotCard />` + `<CardModifierBar />` or `<EmptySlotPlaceholder />` | `position`, `index`, `slot`, `locale`, `dealStaggerOrder`, handlers, `buttonRef` |
| `TarotCard` | `src/components/TarotCard.tsx` | Animated 3D flip card button keyed by `slot.cardId`, broken-image resilient artwork, `<ArtNouveauFrameSvg />`, numeral badge, title plate | `card`, `position`, `modifier`, `index`, `locale`, `dealStaggerOrder`, `onOpen`, `buttonRef` |
| `CardModifierBar` | `src/components/CardModifierBar.tsx` | Localized `<select>` for optional narrative modifier + randomize button (`✦`) | `cardTitle`, `position`, `index`, `locale`, `modifierId`, `onSelect`, `onRandomize` |
| `ModalDialog` | `src/components/ModalDialog.tsx` | Reusable native `<dialog>` wrapper syncing `open` via `showModal()`/`close()` (jsdom-safe), handling Escape, backdrop click, and `aria-labelledby` | `open`, `labelledBy`, `compact?`, `onClose`, `onKeyDown?`, `children` |
| `CardDetailDialog` | `src/components/CardDetailDialog.tsx` | Enlarged artwork showcase, keywords, literary commentary, interactive modifier chips + active callout, discussion hints list, Prev/Next footer & ArrowLeft/ArrowRight shortcuts | `state`, `navDirection`, `onClose`, `onStep`, `onToggleModifier`, `onRandomModifier` |
| `CopyFallbackDialog` | `src/components/CopyFallbackDialog.tsx` | Accessible selectable `<textarea>` fallback when clipboard API fails, with Select All & Close actions | `open`, `locale`, `text`, `onClose` |
| `ArtNouveauFrameSvg` | `src/components/artwork/ArtNouveauFrameSvg.tsx` | Decorative (`aria-hidden="true"`) gold filigree SVG overlay | `className?` |
| `CelestialDividerSvg` | `src/components/artwork/CelestialDividerSvg.tsx` | Decorative (`aria-hidden="true"`) celestial divider SVG | `className?` |

---

## 4. Parity & Accessibility Selector Invariants

To guarantee zero regressions across existing Playwright E2E and accessibility contracts, the migrated React UI MUST preserve these semantic elements and stable attributes:

- **Drawn Counter**: `[data-testid="drawn-counter"]` displaying localized counter copy (`0 di 5 carte pescate` / `0 of 5 cards drawn`).
- **Action Attributes**:
  - Single draw controls: `[data-action="draw-one"]` (primary CTA has `.btn--primary`, disabled when `drawnCount >= 5`)
  - Quick-deal presets (rendered only when `drawnCount === 0`): `[data-action="quick-deal"][data-count="1".."5"]`
  - Drawn card trigger buttons: `[data-action="open-card"][data-card-index="0".."4"][data-card-id="<CardId>"][data-theme="<CardArtworkTheme>"]`
  - Table modifier controls: `[data-action="select-modifier"][data-card-index]`, `[data-action="random-modifier"][data-card-index]`
  - Dialog modifier chips: `[data-action="toggle-modifier"][data-modifier-id]`, `[data-action="random-modifier"]`
  - Locale switcher buttons: `[data-action="set-locale"][data-locale="it"|"en"]` with `aria-pressed`
  - Reading controls: `[data-action="copy-guide"]`, `[data-action="reset-reading"]`
  - Dialog controls: `[data-action="close-dialog"]`, `[data-action="prev-card"]`, `[data-action="next-card"]`, `[data-action="close-fallback"]`, `[data-action="select-fallback-text"]`
- **Dialog Landmarks**:
  - Card detail: `<dialog class="tarot-dialog" aria-modal="true" aria-labelledby="card-detail-title">` with `<h2 id="card-detail-title">`, `.dialog-card-img`, `.hint-item`, `.dialog-modifier-tag`, `.dialog-footer`, `.dialog-close-btn`.
  - Copy fallback: `<dialog class="tarot-dialog tarot-dialog--compact" aria-modal="true" aria-labelledby="copy-fallback-title">` with `<textarea class="fallback-textarea" readOnly>`.
- **Focus & Touch Invariants**:
  - Opening card detail focuses the close button; closing restores focus to the last active card button (`[data-action="open-card"][data-card-index]`).
  - Opening copy fallback focuses and selects the fallback `<textarea>`; closing restores focus to the copy guide button.
  - Mobile (`<= 760px`) interactive controls maintain `>= 44px` touch target height and single-row compact dialog footer (`<= 85px`).

---

## 5. Customization & Motion Extension Points

- **Visual Design Tokens (`src/styles/tokens.css`)**: All palette colors, metallic gold borders, jewel card accents, typography families, spacing scale, radii, shadows, and base timing tokens live in `:root` custom properties.
- **Motion Presets (`src/motion/presets.ts`)**: All spring curves, card deal/flip variants, stagger interval, hover/tap transforms, dialog content cross-fade variants, and banner entrance/exit configs live in one typed module—making motion tuning or theme-specific choreography a single-file change.
