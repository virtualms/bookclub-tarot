# UI, Domain & Export Contracts: Bookclub Tarot Discussion App

**Feature**: `001-bookclub-tarot-draw` | **Date**: 2026-12-20

Because Bookclub Tarot is a 100% client-side static web application deployed to GitHub
Pages, its interfaces are defined across four clear module and user-facing contracts:
1. Domain Engine Contract (`src/domain/`)
2. Storage Persistence Contract (`src/storage/`)
3. Discussion Guide Export Format Contract (`FR-014`, `FR-015`)
4. Accessibility & Keyboard Interaction Contract (`FR-007`, `FR-012`)

---

## 1. Domain Engine Contract (`src/domain/`)

All domain functions MUST be pure (zero DOM/window dependencies) and accept an optional
random number generator `rng?: () => number` for deterministic testing.

```ts
export const MAX_SPREAD_CARDS = 5;

export function createInitialReadingState(
  restored?: { locale?: Locale; drawnCardIds?: readonly CardId[] },
  rng?: () => number,
): ReadingState;

export function drawNextCard(state: ReadingState): ReadingState;

export function dealQuickSpread(
  state: ReadingState,
  count: 1 | 2 | 3 | 4 | 5,
): ReadingState;

export function resetReading(
  state: ReadingState,
  rng?: () => number,
): ReadingState;

export function setLocale(state: ReadingState, locale: Locale): ReadingState;

export function openCardDetail(state: ReadingState, index: number): ReadingState;

export function stepCardDetail(state: ReadingState, delta: -1 | 1): ReadingState;

export function closeCardDetail(state: ReadingState): ReadingState;

export function formatDiscussionGuide(
  state: ReadingState,
  deck: readonly TarotCard[],
  positions: readonly SpreadPosition[],
): string;
```

### Contract Guarantees
- `drawNextCard` returns the same state reference (no-op) when `drawn.length >= 5`.
- `dealQuickSpread` returns the same state reference (no-op) when `drawn.length > 0`.
- `resetReading` always preserves the current `locale`, clears `drawn`, closes
  `activeCardIndex`, and reshuffles all 22 cards.
- `setLocale` never modifies `drawn` or `activeCardIndex`.
- `stepCardDetail` wraps circularly (`(index + delta + n) % n`) when `drawn.length > 1`.

---

## 2. Storage Persistence Contract (`src/storage/`)

```ts
export const STORAGE_KEY = 'bookclub-tarot:reading:v1';

export interface RestoredSession {
  locale: Locale;
  drawnCardIds: CardId[];
}

export function loadReadingSession(
  storage?: Pick<Storage, 'getItem'>,
): RestoredSession;

export function saveReadingSession(
  state: Pick<ReadingState, 'locale' | 'drawn'>,
  storage?: Pick<Storage, 'setItem'>,
): boolean;
```

### Contract Guarantees
- `loadReadingSession` NEVER throws; returns `{ locale: 'it', drawnCardIds: [] }` on
  missing, unreadable, or schema-invalid storage values.
- `saveReadingSession` NEVER throws; returns `true` if saved, `false` if storage is
  blocked or full.

---

## 3. Discussion Guide Export Format Contract (`FR-014`, `FR-015`)

When the user activates **Copia Guida alla Discussione** (`it`) or **Copy Discussion
Guide** (`en`), `formatDiscussionGuide` produces plain, readable Markdown-friendly text
suitable for pasting into WhatsApp, Telegram, Discord, email, or notes apps.

### Italian Output Template (`locale === 'it'`)
```text
✦ Tarocchi del Book Club — Guida alla Discussione (N/5 carte) ✦

1. [Ambientazione e Atmosfera] — IX · L'Eremita
Parole chiave: Solitudine, Ricerca, Introspezione
<Descrizione letteraria della carta>
Spunti di discussione:
  1. <Domanda/spunto 1>
  2. <Domanda/spunto 2>
  3. <Domanda/spunto 3>
...
```

### English Output Template (`locale === 'en'`)
```text
✦ Bookclub Tarot — Discussion Guide (N/5 cards) ✦

1. [Setting & Atmosphere] — IX · The Hermit
Keywords: Solitude, Inquiry, Introspection
<Literary description of the card>
Discussion hints:
  1. <Prompt 1>
  2. <Prompt 2>
  3. <Prompt 3>
...
```

### Clipboard Failure Fallback
- If `navigator.clipboard.writeText` succeeds: show polite live-region confirmation
  (`"Guida copiata negli appunti"` / `"Discussion guide copied"`).
- If clipboard API is absent or throws: open an accessible fallback dialog containing a
  read-only pre-selected `<textarea>` with the formatted guide and clear instructions to
  copy manually.

---

## 4. Accessibility & Keyboard Interaction Contract (`FR-007`, `FR-012`)

| Surface | Element / Role | Keyboard & Screen-Reader Contract |
|---------|----------------|-----------------------------------|
| Header | Language toggle (`IT` / `EN`) | Segmented `<button>` controls with `aria-pressed`; updates `<html lang="it\|en">` immediately |
| Deck Area | Draw Card button & quick-deal buttons (`1`–`5`) | Native `<button>` controls; disabled (`disabled` attribute + status note) when 5 cards drawn; quick-deal presets shown/enabled only when `drawn.length === 0` |
| Status Bar | Drawn counter (`N di 5 carte pescate` / `N of 5 cards drawn`) | `aria-live="polite"` announces every draw, spread deal, limit reached, and reset |
| Spread Table | Revealed Tarot Card | Native `<button>` with descriptive `aria-label` (slot position, lens, numeral, card title, and action cue to open description); `Enter` or `Space` opens detail dialog |
| Card Detail | `<dialog aria-modal="true" aria-labelledby="...">` | Opens via `.showModal()`; `Escape` or backdrop click or Close button dismisses and restores focus to triggering card button; `ArrowLeft`/`ArrowRight` (and visible Prev/Next buttons) step through drawn cards when `drawn.length > 1` |
| Motion | Card flip & hover elevation | `@media (prefers-reduced-motion: reduce)` replaces 3D flips and float transitions with immediate/minimal opacity transitions |
