# Data Model: React + TypeScript Migration & Automated Master Build

**Feature**: `002-react-ts-migration` | **Date**: 2026-12-22

This model preserves all existing domain entities and persistence schemas with 100% backward compatibility while defining the React UI transient state, animation tracking state, and CI build pipeline entities introduced by the migration.

---

## 1. Preserved Domain Entities (`src/domain/types.ts`)

These immutable entities remain the single source of truth and are reused without breaking schema changes.

### `TarotCard`
Represents one curated archetype in the 22-card Major Arcana deck (`src/data/deck.ts`).

| Field | Type | Validation / Invariants |
|---|---|---|
| `id` | `CardId` (union of 22 literal IDs) | Unique across the 22-card deck |
| `arcanaNumber` | `number` | Integer `0` through `21` |
| `numeral` | `string` | Roman numeral (`0`, `I`–`XXI`) |
| `imagePath` | `string` | Relative path (`./cards/...webp`) compatible with subpath hosting |
| `accentTheme` | `CardArtworkTheme` | One of `sapphire`, `amethyst`, `emerald`, `crimson`, `amber`, `celestial` |
| `title` | `LocalizedCopy<string>` | Non-empty Italian (`it`) and English (`en`) card titles |
| `visualDescription` | `LocalizedCopy<string>` | Accessible `alt` text in `it` and `en` |
| `keywords` | `LocalizedCopy<KeywordsTuple>` | 3–4 thematic keywords per locale |
| `literaryDescription` | `LocalizedCopy<string>` | Non-empty archetype commentary in `it` and `en` |
| `discussionHints` | `LocalizedCopy<readonly string[]>` | ≥ 3 distinct open-ended book-club prompts per locale |

### `NarrativeModifier`
Optional localized literary discussion lens (`src/data/positions.ts`).

| Field | Type | Validation / Invariants |
|---|---|---|
| `id` | `ModifierId` | One of `setting`, `character`, `turning-point`, `tension`, `resonance` |
| `label` | `LocalizedCopy<string>` | Localized chip/select label (`it` & `en`) |
| `cue` | `LocalizedCopy<string>` | Localized discussion framing prompt (`it` & `en`) |

### `DrawnSlot`
One occupied slot in the active spread.

| Field | Type | Validation / Invariants |
|---|---|---|
| `position` | `SlotNumber` (`1 \| 2 \| 3 \| 4 \| 5`) | Strictly sequential `1..drawn.length` |
| `cardId` | `CardId` | Unique within `ReadingState.drawn` (no duplicates) |
| `modifierId` | `ModifierId \| null` | Defaults to `null` upon draw; optionally assigned/randomized/cleared |

### `ReadingState`
Core domain state managed by pure functions in `src/domain/reading.ts`.

| Field | Type | Validation / Invariants |
|---|---|---|
| `locale` | `Locale` (`'it' \| 'en'`) | Defaults to `'it'` |
| `drawn` | `readonly DrawnSlot[]` | Length `0..5`; unique `cardId`s |
| `remainingPool` | `readonly CardId[]` | Disjoint from `drawn`; `drawn.length + remainingPool.length === 22` |
| `activeCardIndex` | `number \| null` | `null` when detail dialog closed; otherwise `0 <= index < drawn.length` |
| `copyStatus` | `CopyStatus` (`'idle' \| 'copied' \| 'fallback'`) | Tracks clipboard feedback / fallback dialog trigger |

### `PersistedReadingV1`
Local browser storage payload (`src/storage/session-storage.ts`, key `bookclub-tarot:reading:v1`).

| Field | Type | Validation / Invariants |
|---|---|---|
| `version` | `1` | Schema discriminator; unknown versions safely fall back to empty reading |
| `locale` | `Locale` | Persisted across reloads |
| `drawnCardIds` | `readonly CardId[]` | Validated against `CARD_IDS`, deduplicated, max length 5 |
| `modifiers` | `readonly (ModifierId \| null)[]` (optional) | Index-aligned with `drawnCardIds`; invalid values coerced to `null` |

---

## 2. React UI & Motion State (New in `002-react-ts-migration`)

UI-only transient state kept cleanly outside `PersistedReadingV1` and domain reducers so persistence and domain purity remain untouched.

### `CardDealAnimationMeta`
Tracks freshly dealt cards during the current session so only newly drawn cards animate in, while restored or previously drawn cards stay completely undisturbed (SC-003).

| Field | Type | Purpose |
|---|---|---|
| `dealBatch` | `ReadonlyMap<CardId, number>` | Maps freshly drawn `CardId` → stagger index (`0..4`) for its entrance/flip choreography; restored cards from storage are absent (render already revealed with zero re-animation) |
| `dealDirection` | `-1 \| 0 \| 1` | Tracks Prev (`-1`), initial open (`0`), or Next (`1`) direction inside `<CardDetailDialog>` for directional content cross-fade transitions |

### `LiveAnnouncement`
Accessible screen-reader live-region queue state.

| Field | Type | Purpose |
|---|---|---|
| `id` | `number` | Monotonic counter ensuring repeated identical announcements still trigger screen-reader polite updates |
| `message` | `string` | Localized ARIA polite announcement text |

### `UiSessionRuntime` (managed inside `useReadingSession`)

| Field | Type | Relationships / Rules |
|---|---|---|
| `reading` | `ReadingState` | Authoritative domain state; persisted to `storage` on every spread/locale/modifier/reset mutation |
| `dealBatch` | `ReadonlyMap<CardId, number>` | Updated on `drawOne` (single new card at stagger `0`) and `quickDeal` (all dealt cards at stagger `0..count-1`); cleared on `reset` |
| `detailNavDirection` | `-1 \| 0 \| 1` | Set to `0` on `openCard`, `-1` on `stepPrev`, `1` on `stepNext` |
| `fallbackGuideText` | `string` | Formatted localized guide displayed inside `<CopyFallbackDialog>`; recomputed live if `locale` changes while fallback dialog is open |
| `announcement` | `LiveAnnouncement` | Updated on draw, limit reached, quick deal, modifier applied/cleared, detail step, reset, copy success, and copy fallback |

---

## 3. State Transition Rules

| Trigger | Domain Transition | UI / Motion Side Effects | Persistence |
|---|---|---|---|
| **Mount / Restore** | `createInitialReadingState(loadReadingSession())` | `dealBatch = empty`; sync `<html lang>` & `<title>` | Read-only (silent fallback on invalid data) |
| **Draw One** | `drawNextCard(state)` | If changed: `dealBatch = Map([[newCardId, 0]])`; announce drawn card (+ limit if 5th). Previously drawn cards keep identical React `key={slot.cardId}` and do NOT re-animate | Save session |
| **Quick Deal (`1..5`)** | `dealQuickSpread(state, count)` | Only allowed when `drawn.length === 0`; `dealBatch` assigns stagger `0..count-1`; quick-deal bar exits smoothly; announce dealt count | Save session |
| **Select / Toggle / Randomize Modifier** | `setCardModifier` / `randomizeCardModifier` | Existing card DOM & focus preserved; active modifier callout transitions smoothly; announce change | Save session |
| **Open Card Detail** | `openCardDetail(state, index)` | Record triggering card index; set `detailNavDirection = 0`; open native `<dialog>` and focus close button | None |
| **Step Card Detail (`-1` / `+1`)** | `stepCardDetail(state, delta)` | Update `detailNavDirection = delta`; animate card content swap; announce new card position & title | None |
| **Close Card Detail** | `closeCardDetail(state)` | Close native `<dialog>`; restore focus to triggering card button | None |
| **Switch Locale (`it` / `en`)** | `setLocale(state, locale)` | Sync `<html lang>` & `<title>`; live-update table, open detail dialog, and open copy fallback dialog without losing cards or focus | Save session |
| **Copy Discussion Guide** | `formatDiscussionGuide` → `setCopyStatus` | If clipboard succeeds: status `'copied'` + animated status banner + announce. If blocked: status `'fallback'` + open fallback dialog + auto-select textarea | None |
| **Reset / New Reading** | `resetReading(state, rng)` | Clear `dealBatch`; close any open dialog; restore quick-deal bar; announce reset | Save session |

---

## 4. Automated Build Pipeline Entity (`.github/workflows/deploy.yml`)

| Field | Value / Rule |
|---|---|
| **Triggers** | `push` to `[master, main]`, `pull_request` targeting `[master, main]`, `workflow_dispatch` |
| **Concurrency** | `group: pages`, `cancel-in-progress: false` (prevents mid-deploy cancellation/corruption on rapid pushes) |
| **Stage 1 (`verify-and-build`)** | Checkout → Node 22 + npm cache → `npm ci` → `npm run verify` (format, ESLint TS/TSX, Stylelint, `tsc --noEmit`, Vitest, `vite build`) → Playwright Chromium install → `npm run test:e2e` → upload `dist/` build artifact → (on non-PR) configure & upload GitHub Pages artifact |
| **Stage 2 (`deploy`)** | Runs only when `github.event_name != 'pull_request'` and `verify-and-build` succeeded; deploys `dist/` via `actions/deploy-pages@v4` |
| **Failure Rule** | Any non-zero exit in formatting, linting, typechecking, unit/component/integration tests, build, or Playwright E2E/axe fails Stage 1 and prevents Stage 2 from running |
