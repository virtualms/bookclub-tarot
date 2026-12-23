import { AnimatePresence, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlbumCardDialog } from './components/AlbumCardDialog';
import { AlbumLightbox } from './components/AlbumLightbox';
import { AlbumView } from './components/AlbumView';
import { CardArtworkLightbox } from './components/CardArtworkLightbox';
import { CardDetailDialog } from './components/CardDetailDialog';
import { CopyFallbackDialog } from './components/CopyFallbackDialog';
import { DeckAltar } from './components/DeckAltar';
import { DeckStack } from './components/DeckStack';
import { IcebreakerSpotlight } from './components/IcebreakerSpotlight';
import { PresentationBar } from './components/PresentationBar';
import { SettingsView } from './components/SettingsView';
import { SpreadGrid } from './components/SpreadGrid';
import { TarotHeader } from './components/TarotHeader';
import {
  DEFAULT_DECK_ID,
  getAlbumCardsForFilter,
  getReadingDeckStackVisual,
} from './data/decks';
import { getUiCopy } from './data/i18n';
import { filterAlbumCards, stepAlbumCardId } from './domain/album';
import type { RandomGenerator } from './domain/shuffle';
import type { AlbumDeckFilter, AppMode, CardId, ReadingDeckId } from './domain/types';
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
 * Hosts the alchemical top navigation bar (Tarot Reading, Album, Settings),
 * reading table, collector album, preferences surface, and accessible modal
 * overlays inside `<MotionConfig>` respecting both OS and in-app reduced motion.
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
    reduceMotion,
    shareHydrationVersion,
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
    drawAll,
    toggleDealFaceDown,
    toggleReduceMotion,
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
    selectDeck,
    changeLocale,
    announceMessage,
    copyGuide,
    shareSpread,
    closeFallback,
    closeShareFallback,
    dismissShareNotice,
  } = useReadingSession({ storage, rng, copyFn, shareHash, baseHref });

  const [activeMode, setActiveMode] = useState<AppMode>('reading');
  const [albumDeckFilter, setAlbumDeckFilter] =
    useState<AlbumDeckFilter>(DEFAULT_DECK_ID);
  const [albumQuery, setAlbumQuery] = useState('');
  const [activeAlbumCardId, setActiveAlbumCardId] = useState<CardId | null>(null);
  const [isAlbumLightboxOpen, setIsAlbumLightboxOpen] = useState(false);
  const [albumNavDirection, setAlbumNavDirection] = useState<-1 | 0 | 1>(0);

  const cardButtonsRef = useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const albumCardButtonsRef = useRef<Map<CardId, HTMLButtonElement | null>>(new Map());
  const copyButtonRef = useRef<HTMLButtonElement | null>(null);
  const shareButtonRef = useRef<HTMLButtonElement | null>(null);
  const icebreakerButtonRef = useRef<HTMLButtonElement | null>(null);
  const presentationIcebreakerButtonRef = useRef<HTMLButtonElement | null>(null);
  const presentationButtonRef = useRef<HTMLButtonElement | null>(null);
  const artworkTriggerRef = useRef<HTMLButtonElement | null>(null);
  const albumArtworkTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerCardIndexRef = useRef<number | null>(null);
  const lastAlbumCardIdRef = useRef<CardId | null>(null);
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

  const registerAlbumCardRef = useCallback(
    (cardId: CardId, element: HTMLButtonElement | null) => {
      if (element) {
        albumCardButtonsRef.current.set(cardId, element);
      } else {
        albumCardButtonsRef.current.delete(cardId);
      }
    },
    [],
  );

  const albumBaseCards = useMemo(
    () => getAlbumCardsForFilter(albumDeckFilter),
    [albumDeckFilter],
  );

  const filteredAlbumCards = useMemo(
    () => filterAlbumCards(albumBaseCards, albumQuery, state.locale),
    [albumBaseCards, albumQuery, state.locale],
  );

  const activeAlbumIndex = useMemo(
    () =>
      activeAlbumCardId
        ? filteredAlbumCards.findIndex((card) => card.id === activeAlbumCardId)
        : -1,
    [activeAlbumCardId, filteredAlbumCards],
  );
  const activeAlbumCard =
    activeAlbumIndex !== -1 ? (filteredAlbumCards[activeAlbumIndex] ?? null) : null;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = state.locale;
      document.title = getUiCopy(state.locale).appTitle;
    }
  }, [state.locale]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }
    if (reduceMotion) {
      document.documentElement.dataset.reducedMotion = 'true';
    } else {
      delete document.documentElement.dataset.reducedMotion;
    }
    return () => {
      delete document.documentElement.dataset.reducedMotion;
    };
  }, [reduceMotion]);

  // Auto-switch back to Tarot Reading whenever a same-tab #r=... share link is hydrated.
  useEffect(() => {
    if (shareHydrationVersion === 0) {
      return;
    }
    setActiveMode('reading');
    setActiveAlbumCardId(null);
    setIsAlbumLightboxOpen(false);
  }, [shareHydrationVersion]);

  const handleChangeMode = useCallback(
    (nextMode: AppMode) => {
      if (nextMode === activeMode) {
        return;
      }
      if (state.activeCardIndex !== null) {
        closeDetail();
      }
      setActiveAlbumCardId(null);
      setIsAlbumLightboxOpen(false);
      setAlbumNavDirection(0);
      setActiveMode(nextMode);

      const copy = getUiCopy(state.locale);
      const label =
        nextMode === 'reading'
          ? copy.modeReadingLabel
          : nextMode === 'album'
            ? copy.modeAlbumLabel
            : copy.modeSettingsLabel;
      announceMessage(copy.announceModeChanged(label));
    },
    [activeMode, announceMessage, closeDetail, state.activeCardIndex, state.locale],
  );

  const handleOpenAlbumCard = useCallback((cardId: CardId) => {
    lastAlbumCardIdRef.current = cardId;
    setAlbumNavDirection(0);
    setActiveAlbumCardId(cardId);
    setIsAlbumLightboxOpen(false);
  }, []);

  const handleStepAlbumCard = useCallback(
    (delta: -1 | 1) => {
      if (!activeAlbumCardId) return;
      const nextId = stepAlbumCardId(filteredAlbumCards, activeAlbumCardId, delta);
      if (!nextId) return;
      lastAlbumCardIdRef.current = nextId;
      setAlbumNavDirection(delta);
      setActiveAlbumCardId(nextId);
    },
    [activeAlbumCardId, filteredAlbumCards],
  );

  const handleCloseAlbumDialog = useCallback(() => {
    const restoreId = lastAlbumCardIdRef.current ?? activeAlbumCardId;
    setIsAlbumLightboxOpen(false);
    setActiveAlbumCardId(null);
    setAlbumNavDirection(0);
    if (restoreId) {
      albumCardButtonsRef.current.get(restoreId)?.focus();
    }
  }, [activeAlbumCardId]);

  const handleOpenAlbumLightbox = useCallback(() => {
    if (!activeAlbumCard) return;
    setIsAlbumLightboxOpen(true);
    announceMessage(
      getUiCopy(state.locale).announceZoomOpened(activeAlbumCard.title[state.locale]),
    );
  }, [activeAlbumCard, announceMessage, state.locale]);

  const handleCloseAlbumLightbox = useCallback(() => {
    setIsAlbumLightboxOpen(false);
    albumArtworkTriggerRef.current?.focus();
  }, []);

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
  const isReadingPresentation = activeMode === 'reading' && isPresentationMode;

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
      !isReadingPresentation ||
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
    isReadingPresentation,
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
    if (isReadingPresentation) {
      presentationIcebreakerButtonRef.current?.focus();
    } else {
      icebreakerButtonRef.current?.focus();
    }
  }, [dismissTableIcebreaker, isReadingPresentation]);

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

  const handleSelectDeck = useCallback(
    (deckId: ReadingDeckId) => {
      if (deckId === state.deckId) {
        return;
      }
      lastTriggerCardIndexRef.current = null;
      selectDeck(deckId);
    },
    [selectDeck, state.deckId],
  );

  const activeDeckVisual = getReadingDeckStackVisual(state.deckId);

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
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
      <div
        className={`tarot-shell ${isReadingPresentation ? 'tarot-shell--presentation' : ''}`}
        data-presentation-mode={isReadingPresentation ? 'true' : undefined}
        data-active-mode={activeMode}
        data-reduced-motion={reduceMotion ? 'true' : undefined}
      >
        <AnimatePresence>
          {isReadingPresentation ? (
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

        {!isReadingPresentation ? (
          <TarotHeader
            locale={state.locale}
            activeMode={activeMode}
            onChangeMode={handleChangeMode}
          />
        ) : null}

        <main className="tarot-main">
          {activeMode === 'reading' ? (
            <>
              {!isReadingPresentation ? (
                <DeckAltar
                  locale={state.locale}
                  activeDeckId={state.deckId}
                  drawnCount={state.drawn.length}
                  revealedCount={revealedCount}
                  dealFaceDown={state.dealFaceDown}
                  isPresentationMode={isPresentationMode}
                  copyStatus={state.copyStatus}
                  shareStatus={shareStatus}
                  shareNotice={shareNotice}
                  onSelectDeck={handleSelectDeck}
                  onDrawAll={drawAll}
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
                presentationMode={isReadingPresentation}
                onPickAnother={pickTableIcebreaker}
                onOpenCard={handleOpenIcebreakerCard}
                onDismiss={handleDismissTableIcebreaker}
              />

              <div
                className={`reading-table ${isReadingPresentation ? 'reading-table--presentation' : ''}`}
              >
                {!isReadingPresentation ? (
                  <DeckStack
                    deck={activeDeckVisual}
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
                  presentationMode={isReadingPresentation}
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
            </>
          ) : null}

          {activeMode === 'album' ? (
            <AlbumView
              locale={state.locale}
              deckFilter={albumDeckFilter}
              query={albumQuery}
              cards={filteredAlbumCards}
              totalCount={albumBaseCards.length}
              onDeckFilterChange={setAlbumDeckFilter}
              onQueryChange={setAlbumQuery}
              onOpenCard={handleOpenAlbumCard}
              registerAlbumCardRef={registerAlbumCardRef}
            />
          ) : null}

          {activeMode === 'settings' ? (
            <SettingsView
              locale={state.locale}
              drawnCount={state.drawn.length}
              dealFaceDown={state.dealFaceDown}
              reduceMotion={reduceMotion}
              onChangeLocale={changeLocale}
              onToggleDealFaceDown={toggleDealFaceDown}
              onToggleReduceMotion={toggleReduceMotion}
              onResetReading={handleReset}
            />
          ) : null}
        </main>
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

      <AlbumCardDialog
        locale={state.locale}
        card={activeAlbumCard}
        currentIndex={Math.max(0, activeAlbumIndex)}
        totalCount={filteredAlbumCards.length}
        navDirection={albumNavDirection}
        onClose={handleCloseAlbumDialog}
        onStep={handleStepAlbumCard}
        onZoomArtwork={handleOpenAlbumLightbox}
        artworkTriggerRef={albumArtworkTriggerRef}
      />

      <AlbumLightbox
        open={isAlbumLightboxOpen}
        locale={state.locale}
        card={activeAlbumCard}
        currentIndex={Math.max(0, activeAlbumIndex)}
        totalCount={filteredAlbumCards.length}
        navDirection={albumNavDirection}
        onClose={handleCloseAlbumLightbox}
        onStep={handleStepAlbumCard}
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
