# UI Component & Interaction Contract: Full-Artwork Card Zoom Lightbox

**Feature**: `003-card-image-zoom` | **Date**: 2026-12-22

---

## 1. Hook Extension (`src/hooks/useReadingSession.ts`)

Add to `UseReadingSessionResult`:

```ts
readonly isArtworkZoomed: boolean;
readonly openArtworkZoom: () => void;
readonly closeArtworkZoom: () => void;
```

---

## 2. `ModalDialog` Extension (`src/components/ModalDialog.tsx`)

Extend `ModalDialogProps` with optional `variant`:

```ts
export interface ModalDialogProps {
  readonly open: boolean;
  readonly labelledBy: string;
  readonly compact?: boolean;
  readonly variant?: 'default' | 'compact' | 'lightbox';
  readonly onClose: () => void;
  readonly onKeyDown?: (event: KeyboardEvent<HTMLDialogElement>) => void;
  readonly children: ReactNode;
}
```

- Preserves backward compatibility with existing `compact` prop while supporting `variant="lightbox"` → class `tarot-dialog tarot-dialog--lightbox`.

---

## 3. `CardDetailDialog` Trigger Contract (`src/components/CardDetailDialog.tsx`)

Add props:

```ts
readonly onZoomArtwork: () => void;
readonly artworkTriggerRef?: RefObject<HTMLButtonElement | null>;
```

- Card artwork container renders as an interactive `<button type="button">`:
  - `ref={artworkTriggerRef}`
  - `data-action="zoom-artwork"`
  - `aria-label={copy.zoomArtworkAria(card.title[locale])}`
  - Displays the card image, `<ArtNouveauFrameSvg />`, and an unobtrusive bottom pill cue (`.dialog-zoom-cue`, `aria-hidden="true"` since button `aria-label` describes the full action).

---

## 4. `CardArtworkLightbox` Contract (`src/components/CardArtworkLightbox.tsx`)

```ts
export interface CardArtworkLightboxProps {
  readonly open: boolean;
  readonly state: ReadingState;
  readonly navDirection: -1 | 0 | 1;
  readonly onClose: () => void;
  readonly onStep: (delta: -1 | 1) => void;
}
```

### DOM, Accessibility & Interaction Invariants

- **Dialog landmark**: `<dialog class="tarot-dialog tarot-dialog--lightbox" aria-modal="true" aria-labelledby="lightbox-card-title">`
- **Top bar**:
  - Optional spread position badge (`copy.dialogPositionBadge(idx + 1, totalDrawn)`) when `totalDrawn > 1`
  - Heading `<h2 id="lightbox-card-title">` with card numeral and localized title
  - Close button: `[data-action="close-lightbox"]` with `aria-label={copy.lightboxCloseAria}`, `>= 45px` touch height on mobile, receives initial focus when lightbox opens
- **Artwork stage**:
  - Clickable stage backdrop closes lightbox when clicking empty space around the image (`onClick` checking `event.target === event.currentTarget`)
  - Image button `[data-action="close-lightbox-artwork"]` wrapping `<img className="lightbox-artwork-img" ... />` with `aria-label={copy.lightboxArtworkClickAria(card.title[locale])}` and `onClick={onClose}`
  - **Zero** `<ArtNouveauFrameSvg />` or text overlays sitting over the image (`FR-002`)
  - Image uses `max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain;` so 100% of the artwork fits inside the viewport with natural proportions (`SC-002`)
  - Broken-image fallback (`onError`): renders `.lightbox-broken-fallback` displaying card numeral, title, `card.visualDescription[locale]`, and `copy.lightboxBrokenFallback` with zero console errors (`FR-010`)
- **Multi-card navigation** (rendered ONLY when `state.drawn.length > 1`):
  - Previous button: `[data-action="lightbox-prev-card"]`
  - Next button: `[data-action="lightbox-next-card"]`
  - Keyboard shortcuts inside lightbox: `ArrowLeft` → `onStep(-1)`, `ArrowRight` → `onStep(1)`, `Escape` → `onClose()` (closes ONLY lightbox)
- **Focus restoration**:
  - Closing `<CardArtworkLightbox>` returns focus to `artworkTriggerRef.current` inside `<CardDetailDialog>` (`FR-005`).
