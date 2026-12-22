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
}

/**
 * Root Bookclub Tarot React application.
 * Wraps the reading table and accessible modal overlays in `<MotionConfig reducedMotion="user">`
 * so every animation automatically respects system reduced-motion preferences.
 */
export function BookclubTarotApp({ storage, rng, copyFn }: BookclubTarotAppProps) {
  const {
    state,
    isArtworkZoomed,
    dealBatch,
    detailNavDirection,
    fallbackGuideText,
    announcement,
    drawOne,
    quickDeal,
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
    closeFallback,
  } = useReadingSession({ storage, rng, copyFn });

  const cardButtonsRef = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const copyButtonRef = useRef<HTMLButtonElement | null>(null);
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
      const total = state.drawn.length;
      if (state.activeCardIndex !== null && total > 1) {
        lastTriggerCardIndexRef.current = (state.activeCardIndex + delta + total) % total;
      }
      stepDetail(delta);
    },
    [state.activeCardIndex, state.drawn.length, stepDetail],
  );

  const handleCloseDetail = useCallback(() => {
    const restoreIndex = lastTriggerCardIndexRef.current ?? state.activeCardIndex;
    closeDetail();
    if (restoreIndex !== null) {
      cardButtonsRef.current.get(restoreIndex)?.focus();
    }
  }, [closeDetail, state.activeCardIndex]);

  const handleCloseFallback = useCallback(() => {
    closeFallback();
    copyButtonRef.current?.focus();
  }, [closeFallback]);

  const handleCloseArtworkZoom = useCallback(() => {
    closeArtworkZoom();
    artworkTriggerRef.current?.focus();
  }, [closeArtworkZoom]);

  const handleReset = useCallback(() => {
    lastTriggerCardIndexRef.current = null;
    reset();
  }, [reset]);

  const copy = getUiCopy(state.locale);

  return (
    <MotionConfig reducedMotion="user">
      <div className="tarot-shell">
        <TarotHeader locale={state.locale} onChangeLocale={changeLocale} />

        <main className="tarot-main">
          <DeckAltar
            locale={state.locale}
            drawnCount={state.drawn.length}
            copyStatus={state.copyStatus}
            onDrawOne={drawOne}
            onQuickDeal={quickDeal}
            onCopyGuide={() => {
              void copyGuide();
            }}
            onReset={handleReset}
            copyButtonRef={copyButtonRef}
          />

          <SpreadGrid
            locale={state.locale}
            drawn={state.drawn}
            dealBatch={dealBatch}
            onOpenCard={handleOpenCard}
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
        open={state.copyStatus === 'fallback'}
        locale={state.locale}
        text={fallbackGuideText}
        onClose={handleCloseFallback}
      />
    </MotionConfig>
  );
}

export default BookclubTarotApp;
