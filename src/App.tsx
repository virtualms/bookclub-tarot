import { AnimatePresence, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useRef } from 'react';
import { CardArtworkLightbox } from './components/CardArtworkLightbox';
import { CardDetailDialog } from './components/CardDetailDialog';
import { CopyFallbackDialog } from './components/CopyFallbackDialog';
import { DeckAltar } from './components/DeckAltar';
import { DeckStack } from './components/DeckStack';
import { IcebreakerSpotlight } from './components/IcebreakerSpotlight';
import { PresentationBar } from './components/PresentationBar';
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
    isPresentationMode,
    tableIcebreaker,
    cardIcebreaker,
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
    pickTableIcebreaker,
    dismissTableIcebreaker,
    openIcebreakerCard,
    pickCardIcebreaker,
    togglePresentationMode,
    exitPresentationMode,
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
  const icebreakerButtonRef = useRef<HTMLButtonElement | null>(null);
  const presentationIcebreakerButtonRef = useRef<HTMLButtonElement | null>(null);
  const presentationButtonRef = useRef<HTMLButtonElement | null>(null);
  const artworkTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerCardIndexRef = useRef<number | null>(null);
  const wasPresentationModeRef = useRef(false);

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
  const activeSlot =
    state.activeCardIndex !== null ? state.drawn[state.activeCardIndex] : undefined;
  const isDetailOpen = activeSlot !== undefined && activeSlot.revealed;

  // Restore focus to the Presentation Mode toggle when exiting Presentation Mode.
  useEffect(() => {
    if (wasPresentationModeRef.current && !isPresentationMode) {
      presentationButtonRef.current?.focus();
    }
    wasPresentationModeRef.current = isPresentationMode;
  }, [isPresentationMode]);

  // Layered Escape dismissal: only exit Presentation Mode when no modal or lightbox is open.
  useEffect(() => {
    if (
      !isPresentationMode ||
      isDetailOpen ||
      isArtworkZoomed ||
      isAnyFallbackOpen ||
      typeof window === 'undefined'
    ) {
      return;
    }

    const handleWindowKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== 'Escape') {
        return;
      }
      if (document.querySelector('dialog[open]') !== null) {
        return;
      }
      event.preventDefault();
      exitPresentationMode();
    };

    window.addEventListener('keydown', handleWindowKeyDown);
    return () => {
      window.removeEventListener('keydown', handleWindowKeyDown);
    };
  }, [
    exitPresentationMode,
    isAnyFallbackOpen,
    isArtworkZoomed,
    isDetailOpen,
    isPresentationMode,
  ]);

  const handleOpenIcebreakerCard = useCallback(() => {
    if (!tableIcebreaker) return;
    const idx = state.drawn.findIndex(
      (slot) => slot.cardId === tableIcebreaker.cardId && slot.revealed,
    );
    if (idx !== -1) {
      lastTriggerCardIndexRef.current = idx;
    }
    openIcebreakerCard();
  }, [openIcebreakerCard, state.drawn, tableIcebreaker]);

  const handleDismissTableIcebreaker = useCallback(() => {
    dismissTableIcebreaker();
    if (isPresentationMode) {
      presentationIcebreakerButtonRef.current?.focus();
    } else {
      icebreakerButtonRef.current?.focus();
    }
  }, [dismissTableIcebreaker, isPresentationMode]);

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
  const tableIcebreakerSlot = tableIcebreaker
    ? (state.drawn.find(
        (slot) => slot.cardId === tableIcebreaker.cardId && slot.revealed,
      ) ?? null)
    : null;
  const highlightedCardPromptIndex =
    activeSlot && cardIcebreaker && cardIcebreaker.cardId === activeSlot.cardId
      ? cardIcebreaker.promptIndex
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`tarot-shell ${isPresentationMode ? 'tarot-shell--presentation' : ''}`}
        data-presentation-mode={isPresentationMode ? 'true' : undefined}
      >
        <AnimatePresence>
          {isPresentationMode ? (
            <PresentationBar
              key="presentation-bar"
              locale={state.locale}
              revealedCount={revealedCount}
              onPickIcebreaker={pickTableIcebreaker}
              onExitPresentation={exitPresentationMode}
              icebreakerButtonRef={presentationIcebreakerButtonRef}
            />
          ) : null}
        </AnimatePresence>

        {!isPresentationMode ? (
          <TarotHeader locale={state.locale} onChangeLocale={changeLocale} />
        ) : null}

        <main className="tarot-main">
          {!isPresentationMode ? (
            <DeckAltar
              locale={state.locale}
              drawnCount={state.drawn.length}
              revealedCount={revealedCount}
              dealFaceDown={state.dealFaceDown}
              isPresentationMode={isPresentationMode}
              copyStatus={state.copyStatus}
              shareStatus={shareStatus}
              shareNotice={shareNotice}
              onQuickDeal={quickDeal}
              onToggleDealFaceDown={toggleDealFaceDown}
              onRevealAll={revealAll}
              onPickTableIcebreaker={pickTableIcebreaker}
              onTogglePresentationMode={togglePresentationMode}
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
              icebreakerButtonRef={icebreakerButtonRef}
              presentationButtonRef={presentationButtonRef}
            />
          ) : null}

          <IcebreakerSpotlight
            locale={state.locale}
            selection={tableIcebreaker}
            slot={tableIcebreakerSlot}
            presentationMode={isPresentationMode}
            onPickAnother={pickTableIcebreaker}
            onOpenCard={handleOpenIcebreakerCard}
            onDismiss={handleDismissTableIcebreaker}
          />

          <div
            className={`reading-table ${isPresentationMode ? 'reading-table--presentation' : ''}`}
          >
            {!isPresentationMode ? (
              <DeckStack
                locale={state.locale}
                drawnCount={state.drawn.length}
                shuffleVersion={shuffleVersion}
                onDrawOne={drawOne}
              />
            ) : null}

            <SpreadGrid
              locale={state.locale}
              drawn={state.drawn}
              dealBatch={dealBatch}
              revealBatch={revealBatch}
              presentationMode={isPresentationMode}
              highlightedCardId={tableIcebreakerSlot?.cardId ?? null}
              onDrawOne={drawOne}
              onOpenCard={handleOpenCard}
              onRevealCard={revealOne}
              onRedrawCard={redrawOne}
              onReorderCard={reorderCard}
              onSelectModifier={setModifier}
              onRandomModifier={randomizeModifier}
              registerCardButtonRef={registerCardButtonRef}
            />
          </div>
        </main>

        {!isPresentationMode ? (
          <footer className="tarot-footer">
            <p>{copy.footerNote}</p>
          </footer>
        ) : null}
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        <span key={announcement.id}>{announcement.message}</span>
      </div>

      <CardDetailDialog
        state={state}
        navDirection={detailNavDirection}
        highlightedPromptIndex={highlightedCardPromptIndex}
        onClose={handleCloseDetail}
        onStep={handleStepDetail}
        onRedrawCard={redrawOne}
        onToggleModifier={setModifier}
        onRandomModifier={randomizeModifier}
        onPickCardIcebreaker={pickCardIcebreaker}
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
