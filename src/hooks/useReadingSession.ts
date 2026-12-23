import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import {
  getCardById,
  getReadingDeckCards,
  getReadingDeckDisplayName,
} from '../data/decks';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS, getModifierById } from '../data/positions';
import { formatDiscussionGuide } from '../domain/discussion-guide';
import {
  getCardPrompts,
  getIcebreakerKey,
  getRevealedSpreadPrompts,
  pickRandomIcebreaker,
} from '../domain/icebreaker';
import type { IcebreakerKey, IcebreakerPromptRef } from '../domain/icebreaker';
import {
  MAX_SPREAD_CARDS,
  closeCardDetail,
  createInitialReadingState,
  drawAllRemainingCards,
  drawNextCard,
  openCardDetail,
  randomizeCardModifier,
  redrawCard,
  reorderCards,
  resetReading,
  revealAllCards,
  revealCard,
  selectDeck as selectReadingDeck,
  setCardModifier,
  setCopyStatus,
  setDealFaceDown,
  setLocale,
  stepCardDetail,
} from '../domain/reading';
import { SHARE_HASH_PREFIX, buildShareUrl, decodeShareHash } from '../domain/share-url';
import type { RandomGenerator } from '../domain/shuffle';
import type {
  CardId,
  CopyStatus,
  Locale,
  ModifierId,
  ReadingDeckId,
  ReadingState,
} from '../domain/types';
import { loadReadingSession, saveReadingSession } from '../storage/session-storage';
import { copyTextToClipboard } from '../utils/clipboard';

export interface LiveAnnouncement {
  readonly id: number;
  readonly message: string;
}

export type ShareStatus = 'idle' | 'copied' | 'fallback';
export type ShareNotice = 'invalid-link' | null;

/** Duration (ms) before the copy/share completion toast popup auto-dismisses. */
export const COPY_TOAST_DURATION_MS = 2800;

export interface UseReadingSessionOptions {
  readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  readonly rng?: RandomGenerator;
  readonly copyFn?: (text: string) => Promise<boolean>;
  readonly shareHash?: string;
  readonly baseHref?: string;
}

export interface UseReadingSessionResult {
  readonly state: ReadingState;
  readonly reduceMotion: boolean;
  readonly shareHydrationVersion: number;
  readonly isArtworkZoomed: boolean;
  readonly isPresentationMode: boolean;
  readonly tableIcebreaker: IcebreakerPromptRef | null;
  readonly cardIcebreaker: IcebreakerPromptRef | null;
  readonly dealBatch: ReadonlyMap<CardId, number>;
  readonly revealBatch: ReadonlyMap<CardId, number>;
  readonly detailNavDirection: -1 | 0 | 1;
  readonly shuffleVersion: number;
  readonly shareStatus: ShareStatus;
  readonly shareNotice: ShareNotice;
  readonly fallbackGuideText: string;
  readonly fallbackShareText: string;
  readonly announcement: LiveAnnouncement;
  readonly drawOne: () => void;
  readonly drawAll: () => void;
  readonly toggleDealFaceDown: () => void;
  readonly toggleReduceMotion: () => void;
  readonly revealOne: (index: number) => void;
  readonly revealAll: () => void;
  readonly redrawOne: (index: number) => void;
  readonly reorderCard: (fromIndex: number, toIndex: number) => void;
  readonly setModifier: (index: number, modifierId: ModifierId | null) => void;
  readonly randomizeModifier: (index: number) => void;
  readonly openCard: (index: number) => void;
  readonly stepDetail: (delta: -1 | 1) => void;
  readonly closeDetail: () => void;
  readonly openArtworkZoom: () => void;
  readonly closeArtworkZoom: () => void;
  readonly pickTableIcebreaker: () => void;
  readonly dismissTableIcebreaker: () => void;
  readonly openIcebreakerCard: () => void;
  readonly pickCardIcebreaker: () => void;
  readonly togglePresentationMode: () => void;
  readonly exitPresentationMode: () => void;
  readonly reset: () => void;
  readonly selectDeck: (deckId: ReadingDeckId) => void;
  readonly changeLocale: (locale: Locale) => void;
  readonly announceMessage: (message: string) => void;
  readonly copyGuide: () => Promise<void>;
  readonly shareSpread: () => Promise<void>;
  readonly closeFallback: () => void;
  readonly closeShareFallback: () => void;
  readonly dismissShareNotice: () => void;
}

interface SessionReducerState {
  readonly reading: ReadingState;
  readonly reduceMotion: boolean;
  readonly shareHydrationVersion: number;
  readonly isArtworkZoomed: boolean;
  readonly isPresentationMode: boolean;
  readonly tableIcebreaker: IcebreakerPromptRef | null;
  readonly tableIcebreakerHistory: readonly IcebreakerKey[];
  readonly cardIcebreaker: IcebreakerPromptRef | null;
  readonly cardIcebreakerHistory: readonly IcebreakerKey[];
  readonly dealBatch: ReadonlyMap<CardId, number>;
  readonly revealBatch: ReadonlyMap<CardId, number>;
  readonly detailNavDirection: -1 | 0 | 1;
  readonly shuffleVersion: number;
  readonly shareStatus: ShareStatus;
  readonly shareNotice: ShareNotice;
  readonly hydratedFromShare: boolean;
  readonly mutationVersion: number;
  readonly announcement: LiveAnnouncement;
}

type SessionAction =
  | { readonly type: 'DRAW_ONE'; readonly rng?: RandomGenerator }
  | { readonly type: 'DRAW_ALL'; readonly rng?: RandomGenerator }
  | { readonly type: 'TOGGLE_DEAL_FACE_DOWN' }
  | { readonly type: 'TOGGLE_REDUCE_MOTION' }
  | { readonly type: 'REVEAL_CARD'; readonly index: number }
  | { readonly type: 'REVEAL_ALL' }
  | {
      readonly type: 'REDRAW_CARD';
      readonly index: number;
      readonly rng?: RandomGenerator;
    }
  | {
      readonly type: 'REORDER_CARD';
      readonly fromIndex: number;
      readonly toIndex: number;
    }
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
  | { readonly type: 'PICK_TABLE_ICEBREAKER'; readonly rng?: RandomGenerator }
  | { readonly type: 'DISMISS_TABLE_ICEBREAKER' }
  | { readonly type: 'OPEN_ICEBREAKER_CARD' }
  | { readonly type: 'PICK_CARD_ICEBREAKER'; readonly rng?: RandomGenerator }
  | { readonly type: 'TOGGLE_PRESENTATION_MODE' }
  | { readonly type: 'EXIT_PRESENTATION_MODE' }
  | { readonly type: 'RESET'; readonly rng?: RandomGenerator }
  | {
      readonly type: 'SELECT_DECK';
      readonly deckId: ReadingDeckId;
      readonly rng?: RandomGenerator;
    }
  | {
      readonly type: 'HYDRATE_FROM_SHARE';
      readonly rawHash: string;
      readonly rng?: RandomGenerator;
    }
  | { readonly type: 'SET_LOCALE'; readonly locale: Locale }
  | {
      readonly type: 'SET_COPY_STATUS';
      readonly status: CopyStatus;
      readonly message?: string;
    }
  | {
      readonly type: 'SET_SHARE_STATUS';
      readonly status: ShareStatus;
      readonly message?: string;
    }
  | { readonly type: 'DISMISS_SHARE_NOTICE' }
  | { readonly type: 'ANNOUNCE'; readonly message: string };

function nextAnnouncement(prev: LiveAnnouncement, message: string): LiveAnnouncement {
  return { id: prev.id + 1, message };
}

function getDefaultShareHash(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  return window.location.hash;
}

function getDefaultBaseHref(): string {
  if (typeof window === 'undefined') {
    return 'http://localhost/';
  }
  return window.location.href;
}

function createInitialSessionState(
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
  rng?: RandomGenerator,
  shareHash?: string,
): SessionReducerState {
  const incomingHash = shareHash !== undefined ? shareHash : getDefaultShareHash();
  const decoded = decodeShareHash(incomingHash);
  const restored = loadReadingSession(storage);

  if (decoded.kind === 'ok' || decoded.kind === 'partial') {
    return {
      reading: createInitialReadingState(decoded.payload, rng),
      reduceMotion: restored.reduceMotion,
      shareHydrationVersion: 0,
      isArtworkZoomed: false,
      isPresentationMode: false,
      tableIcebreaker: null,
      tableIcebreakerHistory: [],
      cardIcebreaker: null,
      cardIcebreakerHistory: [],
      dealBatch: new Map(),
      revealBatch: new Map(),
      detailNavDirection: 0,
      shuffleVersion: 0,
      shareStatus: 'idle',
      shareNotice: decoded.kind === 'partial' ? 'invalid-link' : null,
      hydratedFromShare: true,
      mutationVersion: 0,
      announcement: { id: 0, message: '' },
    };
  }

  if (decoded.kind === 'invalid') {
    return {
      reading: createInitialReadingState(
        {
          deckId: restored.deckId,
          locale: restored.locale,
          dealFaceDown: restored.dealFaceDown,
        },
        rng,
      ),
      reduceMotion: restored.reduceMotion,
      shareHydrationVersion: 0,
      isArtworkZoomed: false,
      isPresentationMode: false,
      tableIcebreaker: null,
      tableIcebreakerHistory: [],
      cardIcebreaker: null,
      cardIcebreakerHistory: [],
      dealBatch: new Map(),
      revealBatch: new Map(),
      detailNavDirection: 0,
      shuffleVersion: 0,
      shareStatus: 'idle',
      shareNotice: 'invalid-link',
      hydratedFromShare: true,
      mutationVersion: 0,
      announcement: { id: 0, message: '' },
    };
  }

  return {
    reading: createInitialReadingState(restored, rng),
    reduceMotion: restored.reduceMotion,
    shareHydrationVersion: 0,
    isArtworkZoomed: false,
    isPresentationMode: false,
    tableIcebreaker: null,
    tableIcebreakerHistory: [],
    cardIcebreaker: null,
    cardIcebreakerHistory: [],
    dealBatch: new Map(),
    revealBatch: new Map(),
    detailNavDirection: 0,
    shuffleVersion: 0,
    shareStatus: 'idle',
    shareNotice: null,
    hydratedFromShare: false,
    mutationVersion: 0,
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
      const nextReading = drawNextCard(reading, action.rng);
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
        const drawnMsg = newlyDrawn.revealed
          ? copy.announceDrawn(
              getCardById(newlyDrawn.cardId).title[nextReading.locale],
              nextReading.drawn.length,
              MAX_SPREAD_CARDS,
            )
          : copy.cardFaceDownAria(newlyDrawn.position);
        message =
          nextReading.drawn.length >= MAX_SPREAD_CARDS
            ? `${drawnMsg} ${copy.announceLimitReached}`
            : drawnMsg;
      }

      return {
        ...current,
        reading: nextReading,
        dealBatch: nextDealBatch,
        revealBatch: new Map(),
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement: message
          ? nextAnnouncement(current.announcement, message)
          : current.announcement,
      };
    }

    case 'DRAW_ALL': {
      const previousCount = reading.drawn.length;
      const nextReading = drawAllRemainingCards(reading, action.rng);
      if (nextReading === reading) {
        return current;
      }

      const newlyAdded = nextReading.drawn.slice(previousCount);
      const nextDealBatch = new Map<CardId, number>();
      newlyAdded.forEach((slot, idx) => {
        nextDealBatch.set(slot.cardId, idx);
      });

      return {
        ...current,
        reading: nextReading,
        dealBatch: nextDealBatch,
        revealBatch: new Map(),
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceDrewAll(
            newlyAdded.length,
            nextReading.drawn.length,
            MAX_SPREAD_CARDS,
            reading.dealFaceDown,
          ),
        ),
      };
    }

    case 'TOGGLE_DEAL_FACE_DOWN': {
      const nextEnabled = !reading.dealFaceDown;
      const nextReading = setDealFaceDown(reading, nextEnabled);
      return {
        ...current,
        reading: nextReading,
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceDealFaceDownToggled(nextEnabled),
        ),
      };
    }

    case 'TOGGLE_REDUCE_MOTION': {
      const nextReduceMotion = !current.reduceMotion;
      return {
        ...current,
        reduceMotion: nextReduceMotion,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceReduceMotionToggled(nextReduceMotion),
        ),
      };
    }

    case 'REVEAL_CARD': {
      const nextReading = revealCard(reading, action.index);
      if (nextReading === reading) {
        return current;
      }

      const revealedSlot = nextReading.drawn[action.index];
      const nextRevealBatch = new Map<CardId, number>();
      let announcement = current.announcement;

      if (revealedSlot) {
        nextRevealBatch.set(revealedSlot.cardId, 0);
        const card = getCardById(revealedSlot.cardId);
        announcement = nextAnnouncement(
          current.announcement,
          copy.announceRevealed(card.title[nextReading.locale], revealedSlot.position),
        );
      }

      return {
        ...current,
        reading: nextReading,
        dealBatch: new Map(),
        revealBatch: nextRevealBatch,
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement,
      };
    }

    case 'REVEAL_ALL': {
      const concealedIds = reading.drawn
        .filter((slot) => !slot.revealed)
        .map((slot) => slot.cardId);
      if (concealedIds.length === 0) {
        return current;
      }

      const nextReading = revealAllCards(reading);
      const nextRevealBatch = new Map<CardId, number>();
      concealedIds.forEach((id, order) => {
        nextRevealBatch.set(id, order);
      });

      return {
        ...current,
        reading: nextReading,
        dealBatch: new Map(),
        revealBatch: nextRevealBatch,
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceRevealedAll(concealedIds.length),
        ),
      };
    }

    case 'REDRAW_CARD': {
      const previousSlot = reading.drawn[action.index];
      const nextReading = redrawCard(reading, action.index, action.rng);
      if (nextReading === reading) {
        return current;
      }

      const replacedSlot = nextReading.drawn[action.index];
      const nextDealBatch = new Map<CardId, number>();
      let announcement = current.announcement;

      if (replacedSlot) {
        nextDealBatch.set(replacedSlot.cardId, 0);
        const card = getCardById(replacedSlot.cardId);
        announcement = nextAnnouncement(
          current.announcement,
          copy.announceRedrawn(replacedSlot.position, card.title[nextReading.locale]),
        );
      }

      const clearedTableIcebreaker =
        previousSlot && current.tableIcebreaker?.cardId === previousSlot.cardId
          ? null
          : current.tableIcebreaker;
      const nextTableHistory = previousSlot
        ? current.tableIcebreakerHistory.filter(
            (key) => !key.startsWith(`${previousSlot.cardId}:`),
          )
        : current.tableIcebreakerHistory;
      const isRedrawnActiveDetail = reading.activeCardIndex === action.index;

      return {
        ...current,
        reading: nextReading,
        tableIcebreaker: clearedTableIcebreaker,
        tableIcebreakerHistory: nextTableHistory,
        cardIcebreaker: isRedrawnActiveDetail ? null : current.cardIcebreaker,
        cardIcebreakerHistory: isRedrawnActiveDetail ? [] : current.cardIcebreakerHistory,
        dealBatch: nextDealBatch,
        revealBatch: new Map(),
        detailNavDirection: 0,
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement,
      };
    }

    case 'REORDER_CARD': {
      const movedBefore = reading.drawn[action.fromIndex];
      const nextReading = reorderCards(reading, action.fromIndex, action.toIndex);
      if (nextReading === reading || !movedBefore) {
        return current;
      }

      const title = movedBefore.revealed
        ? getCardById(movedBefore.cardId).title[nextReading.locale]
        : null;

      return {
        ...current,
        reading: nextReading,
        dealBatch: new Map(),
        revealBatch: new Map(),
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceReordered(title, action.fromIndex + 1, action.toIndex + 1),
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
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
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
        shareStatus: 'idle',
        shareNotice: null,
        mutationVersion: current.mutationVersion + 1,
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
        cardIcebreaker: null,
        cardIcebreakerHistory: [],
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
        cardIcebreaker: null,
        cardIcebreakerHistory: [],
        detailNavDirection: action.delta,
        announcement,
      };
    }

    case 'CLOSE_DETAIL': {
      const nextReading = closeCardDetail(reading);
      if (
        nextReading === reading &&
        !current.isArtworkZoomed &&
        current.cardIcebreaker === null
      ) {
        return current;
      }
      return {
        ...current,
        reading: nextReading,
        isArtworkZoomed: false,
        cardIcebreaker: null,
        cardIcebreakerHistory: [],
        detailNavDirection: 0,
      };
    }

    case 'OPEN_ARTWORK_ZOOM': {
      const slot =
        reading.activeCardIndex !== null
          ? reading.drawn[reading.activeCardIndex]
          : undefined;
      if (!slot || !slot.revealed || current.isArtworkZoomed) {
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

    case 'PICK_TABLE_ICEBREAKER': {
      const candidates = getRevealedSpreadPrompts(reading.drawn);
      const picked = pickRandomIcebreaker(
        candidates,
        current.tableIcebreakerHistory,
        current.tableIcebreaker,
        action.rng,
      );
      if (!picked) {
        return current;
      }

      const card = getCardById(picked.selection.cardId);
      const promptText =
        card.discussionHints[reading.locale][picked.selection.promptIndex] ?? '';
      return {
        ...current,
        tableIcebreaker: picked.selection,
        tableIcebreakerHistory: picked.nextHistory,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceIcebreaker(card.title[reading.locale], promptText),
        ),
      };
    }

    case 'DISMISS_TABLE_ICEBREAKER': {
      if (current.tableIcebreaker === null) {
        return current;
      }
      return {
        ...current,
        tableIcebreaker: null,
      };
    }

    case 'OPEN_ICEBREAKER_CARD': {
      const selected = current.tableIcebreaker;
      if (!selected) {
        return current;
      }
      const targetIndex = reading.drawn.findIndex(
        (slot) => slot.cardId === selected.cardId && slot.revealed,
      );
      if (targetIndex === -1) {
        return current;
      }
      const nextReading = openCardDetail(reading, targetIndex);
      if (nextReading.activeCardIndex === null) {
        return current;
      }
      return {
        ...current,
        reading: nextReading,
        cardIcebreaker: selected,
        cardIcebreakerHistory: [getIcebreakerKey(selected)],
        detailNavDirection: 0,
      };
    }

    case 'PICK_CARD_ICEBREAKER': {
      if (reading.activeCardIndex === null) {
        return current;
      }
      const activeSlot = reading.drawn[reading.activeCardIndex];
      if (!activeSlot || !activeSlot.revealed) {
        return current;
      }
      const candidates = getCardPrompts(activeSlot.cardId);
      const picked = pickRandomIcebreaker(
        candidates,
        current.cardIcebreakerHistory,
        current.cardIcebreaker,
        action.rng,
      );
      if (!picked) {
        return current;
      }

      const card = getCardById(picked.selection.cardId);
      const promptText =
        card.discussionHints[reading.locale][picked.selection.promptIndex] ?? '';
      return {
        ...current,
        cardIcebreaker: picked.selection,
        cardIcebreakerHistory: picked.nextHistory,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceIcebreaker(card.title[reading.locale], promptText),
        ),
      };
    }

    case 'TOGGLE_PRESENTATION_MODE': {
      if (!current.isPresentationMode && reading.drawn.length === 0) {
        return current;
      }
      const nextPresentation = !current.isPresentationMode;
      return {
        ...current,
        isPresentationMode: nextPresentation,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announcePresentationMode(nextPresentation),
        ),
      };
    }

    case 'EXIT_PRESENTATION_MODE': {
      if (!current.isPresentationMode) {
        return current;
      }
      return {
        ...current,
        isPresentationMode: false,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announcePresentationMode(false),
        ),
      };
    }

    case 'RESET': {
      const nextReading = resetReading(reading, action.rng);
      return {
        reading: nextReading,
        reduceMotion: current.reduceMotion,
        shareHydrationVersion: current.shareHydrationVersion,
        isArtworkZoomed: false,
        isPresentationMode: false,
        tableIcebreaker: null,
        tableIcebreakerHistory: [],
        cardIcebreaker: null,
        cardIcebreakerHistory: [],
        dealBatch: new Map(),
        revealBatch: new Map(),
        detailNavDirection: 0,
        shuffleVersion: current.shuffleVersion + 1,
        shareStatus: 'idle',
        shareNotice: null,
        hydratedFromShare: current.hydratedFromShare,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(current.announcement, copy.announceReset),
      };
    }

    case 'SELECT_DECK': {
      const nextReading = selectReadingDeck(reading, action.deckId, action.rng);
      if (nextReading === reading) {
        return current;
      }
      const nextDeckName = getReadingDeckDisplayName(
        nextReading.deckId,
        nextReading.locale,
      );
      return {
        reading: nextReading,
        reduceMotion: current.reduceMotion,
        shareHydrationVersion: current.shareHydrationVersion,
        isArtworkZoomed: false,
        isPresentationMode: false,
        tableIcebreaker: null,
        tableIcebreakerHistory: [],
        cardIcebreaker: null,
        cardIcebreakerHistory: [],
        dealBatch: new Map(),
        revealBatch: new Map(),
        detailNavDirection: 0,
        shuffleVersion: current.shuffleVersion + 1,
        shareStatus: 'idle',
        shareNotice: null,
        hydratedFromShare: current.hydratedFromShare,
        mutationVersion: current.mutationVersion + 1,
        announcement: nextAnnouncement(
          current.announcement,
          copy.announceDeckChanged(nextDeckName),
        ),
      };
    }

    case 'HYDRATE_FROM_SHARE': {
      const decoded = decodeShareHash(action.rawHash);
      if (decoded.kind === 'none') {
        return current;
      }

      if (decoded.kind === 'ok' || decoded.kind === 'partial') {
        const nextReading = createInitialReadingState(decoded.payload, action.rng);
        return {
          ...current,
          reading: nextReading,
          shareHydrationVersion: current.shareHydrationVersion + 1,
          isArtworkZoomed: false,
          isPresentationMode:
            nextReading.drawn.length === 0 ? false : current.isPresentationMode,
          tableIcebreaker: null,
          tableIcebreakerHistory: [],
          cardIcebreaker: null,
          cardIcebreakerHistory: [],
          dealBatch: new Map(),
          revealBatch: new Map(),
          detailNavDirection: 0,
          shareStatus: 'idle',
          shareNotice: decoded.kind === 'partial' ? 'invalid-link' : null,
          hydratedFromShare: true,
        };
      }

      return {
        ...current,
        reading: createInitialReadingState(
          {
            deckId: reading.deckId,
            locale: reading.locale,
            dealFaceDown: reading.dealFaceDown,
          },
          action.rng,
        ),
        shareHydrationVersion: current.shareHydrationVersion + 1,
        isArtworkZoomed: false,
        isPresentationMode: false,
        tableIcebreaker: null,
        tableIcebreakerHistory: [],
        cardIcebreaker: null,
        cardIcebreakerHistory: [],
        dealBatch: new Map(),
        revealBatch: new Map(),
        detailNavDirection: 0,
        shareStatus: 'idle',
        shareNotice: 'invalid-link',
        hydratedFromShare: true,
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
        shareStatus: 'idle',
        mutationVersion: current.mutationVersion + 1,
      };
    }

    case 'SET_COPY_STATUS': {
      const nextReading = setCopyStatus(reading, action.status);
      return {
        ...current,
        reading: nextReading,
        shareStatus: action.status === 'idle' ? current.shareStatus : 'idle',
        announcement: action.message
          ? nextAnnouncement(current.announcement, action.message)
          : current.announcement,
      };
    }

    case 'SET_SHARE_STATUS': {
      const nextReading =
        action.status === 'idle' ? reading : setCopyStatus(reading, 'idle');
      return {
        ...current,
        reading: nextReading,
        shareStatus: action.status,
        announcement: action.message
          ? nextAnnouncement(current.announcement, action.message)
          : current.announcement,
      };
    }

    case 'DISMISS_SHARE_NOTICE': {
      if (current.shareNotice === null) {
        return current;
      }
      return {
        ...current,
        shareNotice: null,
      };
    }

    case 'ANNOUNCE': {
      return {
        ...current,
        announcement: nextAnnouncement(current.announcement, action.message),
      };
    }
  }
}

/**
 * Stateful React hook mediating Bookclub Tarot domain reducers, shareable URL
 * hydration/cleanup, local session persistence, card motion batches, and
 * screen-reader announcements.
 */
export function useReadingSession(
  options: UseReadingSessionOptions = {},
): UseReadingSessionResult {
  const { storage, rng, copyFn = copyTextToClipboard, shareHash, baseHref } = options;

  const [session, dispatch] = useReducer(sessionReducer, undefined, () =>
    createInitialSessionState(storage, rng, shareHash),
  );

  const stateRef = useRef(session.reading);
  stateRef.current = session.reading;

  // Persist immediately when hydrated from an incoming shareable URL, and on every subsequent mutation.
  const hasMountedRef = useRef(false);
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (session.hydratedFromShare) {
        saveReadingSession(
          { ...session.reading, reduceMotion: session.reduceMotion },
          storage,
        );
      }
      return;
    }

    saveReadingSession(
      { ...session.reading, reduceMotion: session.reduceMotion },
      storage,
    );
  }, [
    session.reading.deckId,
    session.reading.locale,
    session.reading.drawn,
    session.reading.dealFaceDown,
    session.reduceMotion,
    session.hydratedFromShare,
    storage,
    session.reading,
  ]);

  // Clear any incoming #r= share hash via replaceState on the first user edit so reload preserves edits and Back history stays clean.
  useEffect(() => {
    if (session.mutationVersion === 0 || typeof window === 'undefined') {
      return;
    }
    if (window.location.hash.startsWith(SHARE_HASH_PREFIX)) {
      const cleanUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, '', cleanUrl);
    }
  }, [session.mutationVersion]);

  // Hydrate when the user navigates to a new #r=... shareable link in an already-open tab.
  useEffect(() => {
    if (shareHash !== undefined || typeof window === 'undefined') {
      return;
    }
    const handleHashChange = () => {
      dispatch({
        type: 'HYDRATE_FROM_SHARE',
        rawHash: window.location.hash,
        rng,
      });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [rng, shareHash]);

  // Auto-dismiss brief copy/share completion popup toast after COPY_TOAST_DURATION_MS.
  useEffect(() => {
    const isCopyToast = session.reading.copyStatus === 'copied';
    const isShareToast = session.shareStatus === 'copied';
    if ((!isCopyToast && !isShareToast) || typeof window === 'undefined') {
      return;
    }

    const timerId = window.setTimeout(() => {
      if (isCopyToast) {
        dispatch({ type: 'SET_COPY_STATUS', status: 'idle' });
      }
      if (isShareToast) {
        dispatch({ type: 'SET_SHARE_STATUS', status: 'idle' });
      }
    }, COPY_TOAST_DURATION_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [session.announcement.id, session.reading.copyStatus, session.shareStatus]);

  const drawOne = useCallback(() => {
    dispatch({ type: 'DRAW_ONE', rng });
  }, [rng]);

  const drawAll = useCallback(() => {
    dispatch({ type: 'DRAW_ALL', rng });
  }, [rng]);

  const toggleDealFaceDown = useCallback(() => {
    dispatch({ type: 'TOGGLE_DEAL_FACE_DOWN' });
  }, []);

  const toggleReduceMotion = useCallback(() => {
    dispatch({ type: 'TOGGLE_REDUCE_MOTION' });
  }, []);

  const revealOne = useCallback((index: number) => {
    dispatch({ type: 'REVEAL_CARD', index });
  }, []);

  const revealAll = useCallback(() => {
    dispatch({ type: 'REVEAL_ALL' });
  }, []);

  const redrawOne = useCallback(
    (index: number) => {
      dispatch({ type: 'REDRAW_CARD', index, rng });
    },
    [rng],
  );

  const reorderCard = useCallback((fromIndex: number, toIndex: number) => {
    dispatch({ type: 'REORDER_CARD', fromIndex, toIndex });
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

  const pickTableIcebreaker = useCallback(() => {
    dispatch({ type: 'PICK_TABLE_ICEBREAKER', rng });
  }, [rng]);

  const dismissTableIcebreaker = useCallback(() => {
    dispatch({ type: 'DISMISS_TABLE_ICEBREAKER' });
  }, []);

  const openIcebreakerCard = useCallback(() => {
    dispatch({ type: 'OPEN_ICEBREAKER_CARD' });
  }, []);

  const pickCardIcebreaker = useCallback(() => {
    dispatch({ type: 'PICK_CARD_ICEBREAKER', rng });
  }, [rng]);

  const togglePresentationMode = useCallback(() => {
    dispatch({ type: 'TOGGLE_PRESENTATION_MODE' });
  }, []);

  const exitPresentationMode = useCallback(() => {
    dispatch({ type: 'EXIT_PRESENTATION_MODE' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET', rng });
  }, [rng]);

  const selectDeck = useCallback(
    (deckId: ReadingDeckId) => {
      dispatch({ type: 'SELECT_DECK', deckId, rng });
    },
    [rng],
  );

  const changeLocale = useCallback((locale: Locale) => {
    dispatch({ type: 'SET_LOCALE', locale });
  }, []);

  const announceMessage = useCallback((message: string) => {
    dispatch({ type: 'ANNOUNCE', message });
  }, []);

  const copyGuide = useCallback(async () => {
    const latest = stateRef.current;
    if (!latest.drawn.some((slot) => slot.revealed)) return;

    const activeCards = getReadingDeckCards(latest.deckId);
    const formatted = formatDiscussionGuide(latest, activeCards, NARRATIVE_MODIFIERS);
    if (!formatted) return;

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

  const shareSpread = useCallback(async () => {
    const latest = stateRef.current;
    if (latest.drawn.length === 0) return;

    const shareUrl = buildShareUrl(baseHref ?? getDefaultBaseHref(), latest);
    const ok = await copyFn(shareUrl);
    const copy = getUiCopy(stateRef.current.locale);

    if (ok) {
      dispatch({
        type: 'SET_SHARE_STATUS',
        status: 'copied',
        message: copy.shareSuccessToast,
      });
    } else {
      dispatch({
        type: 'SET_SHARE_STATUS',
        status: 'fallback',
        message: copy.shareFallbackHint,
      });
    }
  }, [baseHref, copyFn]);

  const closeFallback = useCallback(() => {
    dispatch({ type: 'SET_COPY_STATUS', status: 'idle' });
  }, []);

  const closeShareFallback = useCallback(() => {
    dispatch({ type: 'SET_SHARE_STATUS', status: 'idle' });
  }, []);

  const dismissShareNotice = useCallback(() => {
    dispatch({ type: 'DISMISS_SHARE_NOTICE' });
  }, []);

  const fallbackGuideText = useMemo(() => {
    if (session.reading.copyStatus !== 'fallback' || session.reading.drawn.length === 0) {
      return '';
    }
    const activeCards = getReadingDeckCards(session.reading.deckId);
    return formatDiscussionGuide(session.reading, activeCards, NARRATIVE_MODIFIERS);
  }, [session.reading]);

  const fallbackShareText = useMemo(() => {
    if (session.shareStatus !== 'fallback' || session.reading.drawn.length === 0) {
      return '';
    }
    return buildShareUrl(baseHref ?? getDefaultBaseHref(), session.reading);
  }, [baseHref, session.reading, session.shareStatus]);

  return {
    state: session.reading,
    reduceMotion: session.reduceMotion,
    shareHydrationVersion: session.shareHydrationVersion,
    isArtworkZoomed: session.isArtworkZoomed,
    isPresentationMode: session.isPresentationMode,
    tableIcebreaker: session.tableIcebreaker,
    cardIcebreaker: session.cardIcebreaker,
    dealBatch: session.dealBatch,
    revealBatch: session.revealBatch,
    detailNavDirection: session.detailNavDirection,
    shuffleVersion: session.shuffleVersion,
    shareStatus: session.shareStatus,
    shareNotice: session.shareNotice,
    fallbackGuideText,
    fallbackShareText,
    announcement: session.announcement,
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
  };
}
