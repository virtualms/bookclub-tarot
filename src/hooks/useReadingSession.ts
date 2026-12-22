import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { TAROT_DECK, getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS, getModifierById } from '../data/positions';
import { formatDiscussionGuide } from '../domain/discussion-guide';
import {
  MAX_SPREAD_CARDS,
  closeCardDetail,
  createInitialReadingState,
  dealQuickSpread,
  drawNextCard,
  openCardDetail,
  randomizeCardModifier,
  resetReading,
  setCardModifier,
  setCopyStatus,
  setLocale,
  stepCardDetail,
} from '../domain/reading';
import type { RandomGenerator } from '../domain/shuffle';
import type {
  CardId,
  CopyStatus,
  Locale,
  ModifierId,
  ReadingState,
  SlotNumber,
} from '../domain/types';
import { loadReadingSession, saveReadingSession } from '../storage/session-storage';
import { copyTextToClipboard } from '../utils/clipboard';

export interface LiveAnnouncement {
  readonly id: number;
  readonly message: string;
}

export interface UseReadingSessionOptions {
  readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  readonly rng?: RandomGenerator;
  readonly copyFn?: (text: string) => Promise<boolean>;
}

export interface UseReadingSessionResult {
  readonly state: ReadingState;
  readonly isArtworkZoomed: boolean;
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
  readonly openArtworkZoom: () => void;
  readonly closeArtworkZoom: () => void;
  readonly reset: () => void;
  readonly changeLocale: (locale: Locale) => void;
  readonly copyGuide: () => Promise<void>;
  readonly closeFallback: () => void;
}

interface SessionReducerState {
  readonly reading: ReadingState;
  readonly isArtworkZoomed: boolean;
  readonly dealBatch: ReadonlyMap<CardId, number>;
  readonly detailNavDirection: -1 | 0 | 1;
  readonly announcement: LiveAnnouncement;
}

type SessionAction =
  | { readonly type: 'DRAW_ONE' }
  | { readonly type: 'QUICK_DEAL'; readonly count: SlotNumber }
  | {
      readonly type: 'SET_MODIFIER';
      readonly index: number;
      readonly modifierId: ModifierId | null;
    }
  | {
      readonly type: 'RANDOM_MODIFIER';
      readonly index: number;
      readonly rng?: RandomGenerator;
    }
  | { readonly type: 'OPEN_CARD'; readonly index: number }
  | { readonly type: 'STEP_DETAIL'; readonly delta: -1 | 1 }
  | { readonly type: 'CLOSE_DETAIL' }
  | { readonly type: 'OPEN_ARTWORK_ZOOM' }
  | { readonly type: 'CLOSE_ARTWORK_ZOOM' }
  | { readonly type: 'RESET'; readonly rng?: RandomGenerator }
  | { readonly type: 'SET_LOCALE'; readonly locale: Locale }
  | {
      readonly type: 'SET_COPY_STATUS';
      readonly status: CopyStatus;
      readonly message?: string;
    };

function nextAnnouncement(prev: LiveAnnouncement, message: string): LiveAnnouncement {
  return { id: prev.id + 1, message };
}

function createInitialSessionState(
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
  rng?: RandomGenerator,
): SessionReducerState {
  const restored = loadReadingSession(storage);
  return {
    reading: createInitialReadingState(restored, rng),
    isArtworkZoomed: false,
    dealBatch: new Map(),
    detailNavDirection: 0,
    announcement: { id: 0, message: '' },
  };
}

function sessionReducer(
  current: SessionReducerState,
  action: SessionAction,
): SessionReducerState {
  const { reading } = current;
  const copy = getUiCopy(reading.locale);

  switch (action.type) {
    case 'DRAW_ONE': {
      const nextReading = drawNextCard(reading);
      if (nextReading === reading) {
        return {
          ...current,
          announcement: nextAnnouncement(current.announcement, copy.announceLimitReached),
        };
      }

      const newlyDrawn = nextReading.drawn[nextReading.drawn.length - 1];
      const nextDealBatch = new Map<CardId, number>();
      let message = '';

      if (newlyDrawn) {
        nextDealBatch.set(newlyDrawn.cardId, 0);
        const card = getCardById(newlyDrawn.cardId);
        const drawnMsg = copy.announceDrawn(
          card.title[nextReading.locale],
          nextReading.drawn.length,
          MAX_SPREAD_CARDS,
        );
        message =
          nextReading.drawn.length >= MAX_SPREAD_CARDS
            ? `${drawnMsg} ${copy.announceLimitReached}`
            : drawnMsg;
      }

      return {
        ...current,
        reading: nextReading,
        dealBatch: nextDealBatch,
        announcement: message
          ? nextAnnouncement(current.announcement, message)
          : current.announcement,
      };
    }

    case 'QUICK_DEAL': {
      const nextReading = dealQuickSpread(reading, action.count);
      if (nextReading === reading) {
        return current;
      }

      const nextDealBatch = new Map<CardId, number>();
      nextReading.drawn.forEach((slot, idx) => {
        nextDealBatch.set(slot.cardId, idx);
      });

      return {
        ...current,
        reading: nextReading,
        dealBatch: nextDealBatch,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceDealt(nextReading.drawn.length, MAX_SPREAD_CARDS),
        ),
      };
    }

    case 'SET_MODIFIER': {
      const nextReading = setCardModifier(reading, action.index, action.modifierId);
      if (nextReading === reading) {
        return current;
      }

      const slot = nextReading.drawn[action.index];
      let announcement = current.announcement;
      if (slot) {
        const card = getCardById(slot.cardId);
        if (slot.modifierId) {
          const mod = getModifierById(slot.modifierId);
          announcement = nextAnnouncement(
            current.announcement,
            copy.announceModifierApplied(
              card.title[nextReading.locale],
              mod.label[nextReading.locale],
            ),
          );
        } else {
          announcement = nextAnnouncement(
            current.announcement,
            copy.announceModifierCleared(card.title[nextReading.locale]),
          );
        }
      }

      return {
        ...current,
        reading: nextReading,
        announcement,
      };
    }

    case 'RANDOM_MODIFIER': {
      const nextReading = randomizeCardModifier(reading, action.index, action.rng);
      if (nextReading === reading) {
        return current;
      }

      const slot = nextReading.drawn[action.index];
      let announcement = current.announcement;
      if (slot?.modifierId) {
        const card = getCardById(slot.cardId);
        const mod = getModifierById(slot.modifierId);
        announcement = nextAnnouncement(
          current.announcement,
          copy.announceModifierApplied(
            card.title[nextReading.locale],
            mod.label[nextReading.locale],
          ),
        );
      }

      return {
        ...current,
        reading: nextReading,
        announcement,
      };
    }

    case 'OPEN_CARD': {
      const nextReading = openCardDetail(reading, action.index);
      if (nextReading.activeCardIndex === null) {
        return current;
      }
      return {
        ...current,
        reading: nextReading,
        detailNavDirection: 0,
      };
    }

    case 'STEP_DETAIL': {
      const nextReading = stepCardDetail(reading, action.delta);
      if (nextReading === reading) {
        return current;
      }

      const slot =
        nextReading.activeCardIndex !== null
          ? nextReading.drawn[nextReading.activeCardIndex]
          : undefined;
      let announcement = current.announcement;
      if (slot) {
        const card = getCardById(slot.cardId);
        announcement = nextAnnouncement(
          current.announcement,
          `${copy.dialogPositionBadge((nextReading.activeCardIndex ?? 0) + 1, nextReading.drawn.length)}: ${card.title[nextReading.locale]}`,
        );
      }

      return {
        ...current,
        reading: nextReading,
        detailNavDirection: action.delta,
        announcement,
      };
    }

    case 'CLOSE_DETAIL': {
      const nextReading = closeCardDetail(reading);
      if (nextReading === reading && !current.isArtworkZoomed) {
        return current;
      }
      return {
        ...current,
        reading: nextReading,
        isArtworkZoomed: false,
        detailNavDirection: 0,
      };
    }

    case 'OPEN_ARTWORK_ZOOM': {
      const slot =
        reading.activeCardIndex !== null
          ? reading.drawn[reading.activeCardIndex]
          : undefined;
      if (!slot || current.isArtworkZoomed) {
        return current;
      }
      const card = getCardById(slot.cardId);
      return {
        ...current,
        isArtworkZoomed: true,
        detailNavDirection: 0,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceZoomOpened(card.title[reading.locale]),
        ),
      };
    }

    case 'CLOSE_ARTWORK_ZOOM': {
      if (!current.isArtworkZoomed) {
        return current;
      }
      return {
        ...current,
        isArtworkZoomed: false,
      };
    }

    case 'RESET': {
      const nextReading = resetReading(reading, action.rng);
      return {
        reading: nextReading,
        isArtworkZoomed: false,
        dealBatch: new Map(),
        detailNavDirection: 0,
        announcement: nextAnnouncement(current.announcement, copy.announceReset),
      };
    }

    case 'SET_LOCALE': {
      const nextReading = setLocale(reading, action.locale);
      if (nextReading === reading) {
        return current;
      }
      return {
        ...current,
        reading: nextReading,
      };
    }

    case 'SET_COPY_STATUS': {
      const nextReading = setCopyStatus(reading, action.status);
      return {
        ...current,
        reading: nextReading,
        announcement: action.message
          ? nextAnnouncement(current.announcement, action.message)
          : current.announcement,
      };
    }
  }
}

/**
 * Stateful React hook mediating Bookclub Tarot domain reducers, local session
 * persistence, card deal animation batching, and screen-reader announcements.
 */
export function useReadingSession(
  options: UseReadingSessionOptions = {},
): UseReadingSessionResult {
  const { storage, rng, copyFn = copyTextToClipboard } = options;

  const [session, dispatch] = useReducer(sessionReducer, undefined, () =>
    createInitialSessionState(storage, rng),
  );

  const stateRef = useRef(session.reading);
  stateRef.current = session.reading;

  const hasMountedRef = useRef(false);
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    saveReadingSession(session.reading, storage);
  }, [session.reading.locale, session.reading.drawn, storage, session.reading]);

  const drawOne = useCallback(() => {
    dispatch({ type: 'DRAW_ONE' });
  }, []);

  const quickDeal = useCallback((count: SlotNumber) => {
    dispatch({ type: 'QUICK_DEAL', count });
  }, []);

  const setModifier = useCallback((index: number, modifierId: ModifierId | null) => {
    dispatch({ type: 'SET_MODIFIER', index, modifierId });
  }, []);

  const randomizeModifier = useCallback(
    (index: number) => {
      dispatch({ type: 'RANDOM_MODIFIER', index, rng });
    },
    [rng],
  );

  const openCard = useCallback((index: number) => {
    dispatch({ type: 'OPEN_CARD', index });
  }, []);

  const stepDetail = useCallback((delta: -1 | 1) => {
    dispatch({ type: 'STEP_DETAIL', delta });
  }, []);

  const closeDetail = useCallback(() => {
    dispatch({ type: 'CLOSE_DETAIL' });
  }, []);

  const openArtworkZoom = useCallback(() => {
    dispatch({ type: 'OPEN_ARTWORK_ZOOM' });
  }, []);

  const closeArtworkZoom = useCallback(() => {
    dispatch({ type: 'CLOSE_ARTWORK_ZOOM' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET', rng });
  }, [rng]);

  const changeLocale = useCallback((locale: Locale) => {
    dispatch({ type: 'SET_LOCALE', locale });
  }, []);

  const copyGuide = useCallback(async () => {
    const latest = stateRef.current;
    if (latest.drawn.length === 0) return;

    const formatted = formatDiscussionGuide(latest, TAROT_DECK, NARRATIVE_MODIFIERS);
    const ok = await copyFn(formatted);
    const copy = getUiCopy(stateRef.current.locale);

    if (ok) {
      dispatch({
        type: 'SET_COPY_STATUS',
        status: 'copied',
        message: copy.copySuccessToast,
      });
    } else {
      dispatch({
        type: 'SET_COPY_STATUS',
        status: 'fallback',
        message: copy.copyFallbackHint,
      });
    }
  }, [copyFn]);

  const closeFallback = useCallback(() => {
    dispatch({ type: 'SET_COPY_STATUS', status: 'idle' });
  }, []);

  const fallbackGuideText = useMemo(() => {
    if (session.reading.copyStatus !== 'fallback' || session.reading.drawn.length === 0) {
      return '';
    }
    return formatDiscussionGuide(session.reading, TAROT_DECK, NARRATIVE_MODIFIERS);
  }, [session.reading]);

  return {
    state: session.reading,
    isArtworkZoomed: session.isArtworkZoomed,
    dealBatch: session.dealBatch,
    detailNavDirection: session.detailNavDirection,
    fallbackGuideText,
    announcement: session.announcement,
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
  };
}
