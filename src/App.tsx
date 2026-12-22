import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';
import { CardArtworkLightbox } from './components/CardArtworkLightbox';
import { CardDetailDialog } from './components/CardDetailDialog';
import { CopyFallbackDialog } from './components/CopyFallbackDialog';
import { DeckAltar } from './components/DeckAltar';
import { SpreadGrid } from './components/SpreadGrid';
import { TarotHeader } from './components/TarotHeader';
import { getUiCopy } from './data/i18n';
import type { RandomGenerator } from './domain/shuffle';
import { useReadingSession } from './hooks/useReadingSession';

export interface BookclubTarotAppProps {
  /** Optional storage adapter for deterministic tests or alternate persistence backends. */
  readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  /** Optional deterministic RNG for testing shuffles and random narrative modifiers. */
  readonly rng?: RandomGenerator;
  /** Optional clipboard writer override for testing copy success and fallback paths. */
  readonly copyFn?: (text: string) => Promise<boolean>;
  /** Optional incoming share hash override for deterministic testing. */
  readonly shareHash?: string;
  /** Optional base URL override for shareable link generation in tests. */
  readonly baseHref?: string;
}

/**
 * Root Bookclub Tarot React application.
 * Wraps the reading table and accessible modal overlays in `<MotionConfig reducedMotion="user">`
 * so every animation automatically respects system reduced-motion preferences.
 */
export function BookclubTarotApp({
  storage,
  rng,
  copyFn,
  shareHash,
  baseHref,
}: BookclubTarotAppProps) {
  const {
    state,
    isArtworkZoomed,
    dealBatch,
    revealBatch,
    detailNavDirection,
    shuffleVersion,
    shareStatus,
    shareNotice,
    fallbackGuideText,
    fallbackShareText,
    announcement,
    drawOne,
    quickDeal,
    toggleDealFaceDown,
    revealOne,
    revealAll,
    redrawOne,
    reorderCard,
    setModifier,
    randomizeModifier,
    openCard,
    stepDetail,
    closeDetail,
    openArtworkZoom,
    closeArtworkZoom,
    reset,
    changeLocale,
    copyGuide,
    shareSpread,
    closeFallback,
    closeShareFallback,
    dismissShareNotice,
  } = useReadingSession({ storage, rng, copyFn, shareHash, baseHref });

  const cardButtonsRef = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const copyButtonRef = useRef<HTMLButtonElement | null>(null);
  const shareButtonRef = useRef<HTMLButtonElement | null>(null);
  const artworkTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerCardIndexRef = useRef<number | null>(null);

  const registerCardButtonRef = useCallback(
    (index: number, element: HTMLButtonElement | null) => {
      if (element) {
        cardButtonsRef.current.set(index, element);
      } else {
        cardButtonsRef.current.delete(index);
      }
    },
    [],
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = state.locale;
      document.title = getUiCopy(state.locale).appTitle;
    }
  }, [state.locale]);

  const handleOpenCard = useCallback(
    (index: number) => {
      lastTriggerCardIndexRef.current = index;
      openCard(index);
    },
    [openCard],
  );

  const handleStepDetail = useCallback(
    (delta: -1 | 1) => {
      const revealedIndices: number[] = [];
      state.drawn.forEach((slot, idx) => {
        if (slot.revealed) {
          revealedIndices.push(idx);
        }
      });

      if (state.activeCardIndex !== null && revealedIndices.length > 1) {
        const currentPos = revealedIndices.indexOf(state.activeCardIndex);
        if (currentPos !== -1) {
          const nextPos =
            (currentPos + delta + revealedIndices.length) % revealedIndices.length;
          lastTriggerCardIndexRef.current = revealedIndices[nextPos] ?? null;
        }
      }
      stepDetail(delta);
    },
    [state.activeCardIndex, state.drawn, stepDetail],
  );

  const handleCloseDetail = useCallback(() => {
    const restoreIndex = lastTriggerCardIndexRef.current ?? state.activeCardIndex;
    closeDetail();
    if (restoreIndex !== null) {
      cardButtonsRef.current.get(restoreIndex)?.focus();
    }
  }, [closeDetail, state.activeCardIndex]);

  const isShareFallbackOpen = shareStatus === 'fallback';
  const isGuideFallbackOpen = state.copyStatus === 'fallback';
  const isAnyFallbackOpen = isShareFallbackOpen || isGuideFallbackOpen;

  const handleCloseFallback = useCallback(() => {
    if (isShareFallbackOpen) {
      closeShareFallback();
      shareButtonRef.current?.focus();
    } else {
      closeFallback();
      copyButtonRef.current?.focus();
    }
  }, [closeFallback, closeShareFallback, isShareFallbackOpen]);

  const handleCloseArtworkZoom = useCallback(() => {
    closeArtworkZoom();
    artworkTriggerRef.current?.focus();
  }, [closeArtworkZoom]);

  const handleReset = useCallback(() => {
    lastTriggerCardIndexRef.current = null;
    reset();
  }, [reset]);

  const copy = getUiCopy(state.locale);
  const revealedCount = state.drawn.filter((slot) => slot.revealed).length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="tarot-shell">
        <TarotHeader locale={state.locale} onChangeLocale={changeLocale} />

        <main className="tarot-main">
          <DeckAltar
            locale={state.locale}
            drawnCount={state.drawn.length}
            revealedCount={revealedCount}
            dealFaceDown={state.dealFaceDown}
            shuffleVersion={shuffleVersion}
            copyStatus={state.copyStatus}
            shareStatus={shareStatus}
            shareNotice={shareNotice}
            onDrawOne={drawOne}
            onQuickDeal={quickDeal}
            onToggleDealFaceDown={toggleDealFaceDown}
            onRevealAll={revealAll}
            onCopyGuide={() => {
              void copyGuide();
            }}
            onShareSpread={() => {
              void shareSpread();
            }}
            onReset={handleReset}
            onDismissShareNotice={dismissShareNotice}
            copyButtonRef={copyButtonRef}
            shareButtonRef={shareButtonRef}
          />

          <SpreadGrid
            locale={state.locale}
            drawn={state.drawn}
            dealBatch={dealBatch}
            revealBatch={revealBatch}
            onDrawOne={drawOne}
            onOpenCard={handleOpenCard}
            onRevealCard={revealOne}
            onRedrawCard={redrawOne}
            onReorderCard={reorderCard}
            onSelectModifier={setModifier}
            onRandomModifier={randomizeModifier}
            registerCardButtonRef={registerCardButtonRef}
          />
        </main>

        <footer className="tarot-footer">
          <p>{copy.footerNote}</p>
        </footer>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        <span key={announcement.id}>{announcement.message}</span>
      </div>

      <CardDetailDialog
        state={state}
        navDirection={detailNavDirection}
        onClose={handleCloseDetail}
        onStep={handleStepDetail}
        onRedrawCard={redrawOne}
        onToggleModifier={setModifier}
        onRandomModifier={randomizeModifier}
        onZoomArtwork={openArtworkZoom}
        artworkTriggerRef={artworkTriggerRef}
      />

      <CardArtworkLightbox
        open={isArtworkZoomed}
        state={state}
        navDirection={detailNavDirection}
        onClose={handleCloseArtworkZoom}
        onStep={handleStepDetail}
      />

      <CopyFallbackDialog
        open={isAnyFallbackOpen}
        locale={state.locale}
        title={isShareFallbackOpen ? copy.shareFallbackTitle : copy.copyFallbackTitle}
        hint={isShareFallbackOpen ? copy.shareFallbackHint : copy.copyFallbackHint}
        text={isShareFallbackOpen ? fallbackShareText : fallbackGuideText}
        onClose={handleCloseFallback}
      />
    </MotionConfig>
  );
}

export default BookclubTarotApp;
