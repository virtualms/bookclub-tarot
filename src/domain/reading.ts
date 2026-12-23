import {
  DEFAULT_DECK_ID,
  getReadingDeckCardIds,
  isReadingDeckId,
  normalizeCardId,
} from '../data/decks';
import { shuffleItems } from './shuffle';
import type { RandomGenerator } from './shuffle';
import { MODIFIER_IDS } from './types';
import type {
  CardId,
  CopyStatus,
  DrawnSlot,
  Locale,
  ModifierId,
  ReadingDeckId,
  ReadingState,
  SlotNumber,
} from './types';

export const MAX_SPREAD_CARDS = 5;

export interface RestoredReadingInput {
  readonly deckId?: ReadingDeckId;
  readonly locale?: Locale;
  readonly drawnCardIds?: readonly CardId[];
  readonly modifiers?: readonly (ModifierId | null)[];
  readonly revealed?: readonly boolean[];
  readonly dealFaceDown?: boolean;
}

const VALID_MODIFIER_IDS = new Set<ModifierId>(MODIFIER_IDS);

function toSlotNumber(index: number): SlotNumber {
  const num = index + 1;
  if (num < 1 || num > MAX_SPREAD_CARDS) {
    throw new RangeError(`Slot index out of range: ${num}`);
  }
  return num as SlotNumber;
}

export function createInitialReadingState(
  restored?: RestoredReadingInput,
  rng?: RandomGenerator,
): ReadingState {
  const deckId: ReadingDeckId = isReadingDeckId(restored?.deckId)
    ? restored.deckId
    : DEFAULT_DECK_ID;
  const locale: Locale = restored?.locale === 'en' ? 'en' : 'it';
  const dealFaceDown = restored?.dealFaceDown === true;
  const deckCardIds = getReadingDeckCardIds(deckId);
  const validIds = new Set<CardId>(deckCardIds);
  const seen = new Set<CardId>();
  const drawn: DrawnSlot[] = [];

  if (restored?.drawnCardIds && restored.drawnCardIds.length <= MAX_SPREAD_CARDS) {
    for (let i = 0; i < restored.drawnCardIds.length; i += 1) {
      const rawCandidate = restored.drawnCardIds[i];
      const candidate = rawCandidate ? normalizeCardId(rawCandidate) : null;
      if (candidate && validIds.has(candidate) && !seen.has(candidate)) {
        seen.add(candidate);
        const rawMod = restored.modifiers?.[i] ?? null;
        const modifierId =
          rawMod !== null && VALID_MODIFIER_IDS.has(rawMod) ? rawMod : null;
        const revealed = restored.revealed?.[i] !== false;
        drawn.push({
          position: toSlotNumber(drawn.length),
          cardId: candidate,
          modifierId,
          revealed,
        });
      }
    }
  }

  const unpicked = deckCardIds.filter((id) => !seen.has(id));
  const remainingPool = shuffleItems(unpicked, rng);

  return {
    deckId,
    locale,
    drawn,
    remainingPool,
    discardedPool: [],
    dealFaceDown,
    activeCardIndex: null,
    copyStatus: 'idle',
  };
}

export function drawNextCard(state: ReadingState, rng?: RandomGenerator): ReadingState {
  if (state.drawn.length >= MAX_SPREAD_CARDS) {
    return state;
  }

  let pool = state.remainingPool;
  let discarded = state.discardedPool;

  if (pool.length === 0) {
    const onTable = new Set(state.drawn.map((slot) => slot.cardId));
    const deckCardIds = getReadingDeckCardIds(state.deckId);
    const recyclable = deckCardIds.filter((id) => !onTable.has(id));
    if (recyclable.length === 0) {
      return state;
    }
    pool = shuffleItems(recyclable, rng);
    discarded = [];
  }

  const [nextId, ...rest] = pool;
  if (!nextId) {
    return state;
  }

  const nextSlot: DrawnSlot = {
    position: toSlotNumber(state.drawn.length),
    cardId: nextId,
    modifierId: null,
    revealed: !state.dealFaceDown,
  };

  return {
    ...state,
    drawn: [...state.drawn, nextSlot],
    remainingPool: rest,
    discardedPool: discarded,
    copyStatus: 'idle',
  };
}

export function drawAllRemainingCards(
  state: ReadingState,
  rng?: RandomGenerator,
): ReadingState {
  const remainingToDraw = MAX_SPREAD_CARDS - state.drawn.length;
  if (remainingToDraw <= 0) {
    return state;
  }

  let next = state;
  for (let i = 0; i < remainingToDraw; i += 1) {
    next = drawNextCard(next, rng);
  }
  return next;
}

export function resetReading(state: ReadingState, rng?: RandomGenerator): ReadingState {
  return {
    deckId: state.deckId,
    locale: state.locale,
    drawn: [],
    remainingPool: shuffleItems(getReadingDeckCardIds(state.deckId), rng),
    discardedPool: [],
    dealFaceDown: state.dealFaceDown,
    activeCardIndex: null,
    copyStatus: 'idle',
  };
}

/**
 * Switch the active reading deck (individual deck or `'all'` combined pool).
 * Re-selecting the current option is a no-op; selecting a different option clears
 * drawn cards and shuffles the newly chosen pool while preserving locale and
 * dealFaceDown preferences.
 */
export function selectDeck(
  state: ReadingState,
  nextDeckId: ReadingDeckId,
  rng?: RandomGenerator,
): ReadingState {
  if (!isReadingDeckId(nextDeckId) || state.deckId === nextDeckId) {
    return state;
  }
  return {
    deckId: nextDeckId,
    locale: state.locale,
    drawn: [],
    remainingPool: shuffleItems(getReadingDeckCardIds(nextDeckId), rng),
    discardedPool: [],
    dealFaceDown: state.dealFaceDown,
    activeCardIndex: null,
    copyStatus: 'idle',
  };
}

export function setLocale(state: ReadingState, locale: Locale): ReadingState {
  if (state.locale === locale) {
    return state;
  }
  return {
    ...state,
    locale,
  };
}

export function setDealFaceDown(state: ReadingState, enabled: boolean): ReadingState {
  if (state.dealFaceDown === enabled) {
    return state;
  }
  return {
    ...state,
    dealFaceDown: enabled,
  };
}

export function revealCard(state: ReadingState, index: number): ReadingState {
  const target = state.drawn[index];
  if (!target || target.revealed) {
    return state;
  }

  const nextDrawn = state.drawn.map((slot, i) =>
    i === index ? { ...slot, revealed: true } : slot,
  );

  return {
    ...state,
    drawn: nextDrawn,
    copyStatus: 'idle',
  };
}

export function revealAllCards(state: ReadingState): ReadingState {
  const hasConcealed = state.drawn.some((slot) => !slot.revealed);
  if (!hasConcealed) {
    return state;
  }

  return {
    ...state,
    drawn: state.drawn.map((slot) =>
      slot.revealed ? slot : { ...slot, revealed: true },
    ),
    copyStatus: 'idle',
  };
}

export function redrawCard(
  state: ReadingState,
  index: number,
  rng?: RandomGenerator,
): ReadingState {
  const target = state.drawn[index];
  if (!target || !target.revealed) {
    return state;
  }

  const replacedId = target.cardId;
  let nextId: CardId | undefined;
  let nextRemaining: readonly CardId[];
  let nextDiscarded: readonly CardId[];

  if (state.remainingPool.length > 0) {
    const [picked, ...rest] = state.remainingPool;
    nextId = picked;
    nextRemaining = rest;
    nextDiscarded = [...state.discardedPool, replacedId];
  } else {
    const tableIds = new Set(state.drawn.map((slot) => slot.cardId));
    const deckCardIds = getReadingDeckCardIds(state.deckId);
    const recyclable = deckCardIds.filter((id) => !tableIds.has(id) && id !== replacedId);
    const shuffled = shuffleItems(recyclable, rng);
    const [picked, ...rest] = shuffled;
    nextId = picked;
    nextRemaining = rest;
    nextDiscarded = [replacedId];
  }

  if (!nextId) {
    return state;
  }

  const nextDrawn = state.drawn.map((slot, i) =>
    i === index ? { ...slot, cardId: nextId, revealed: true } : slot,
  );

  return {
    ...state,
    drawn: nextDrawn,
    remainingPool: nextRemaining,
    discardedPool: nextDiscarded,
    copyStatus: 'idle',
  };
}

export function reorderCards(
  state: ReadingState,
  fromIndex: number,
  toIndex: number,
): ReadingState {
  const total = state.drawn.length;
  if (
    fromIndex < 0 ||
    fromIndex >= total ||
    toIndex < 0 ||
    toIndex >= total ||
    fromIndex === toIndex
  ) {
    return state;
  }

  const activeCardId =
    state.activeCardIndex !== null
      ? (state.drawn[state.activeCardIndex]?.cardId ?? null)
      : null;

  const mutable = [...state.drawn];
  const [moved] = mutable.splice(fromIndex, 1);
  if (!moved) {
    return state;
  }
  mutable.splice(toIndex, 0, moved);

  const nextDrawn = mutable.map((slot, i) => ({
    ...slot,
    position: toSlotNumber(i),
  }));

  const nextActiveIndex =
    activeCardId !== null
      ? nextDrawn.findIndex((slot) => slot.cardId === activeCardId)
      : null;

  return {
    ...state,
    drawn: nextDrawn,
    activeCardIndex:
      nextActiveIndex !== null && nextActiveIndex >= 0 ? nextActiveIndex : null,
    copyStatus: 'idle',
  };
}

export function openCardDetail(state: ReadingState, index: number): ReadingState {
  const target = state.drawn[index];
  if (!target || !target.revealed) {
    return state;
  }
  if (state.activeCardIndex === index) {
    return state;
  }
  return {
    ...state,
    activeCardIndex: index,
  };
}

export function stepCardDetail(state: ReadingState, delta: -1 | 1): ReadingState {
  if (state.activeCardIndex === null) {
    return state;
  }

  const revealedIndices: number[] = [];
  state.drawn.forEach((slot, idx) => {
    if (slot.revealed) {
      revealedIndices.push(idx);
    }
  });

  if (revealedIndices.length <= 1) {
    return state;
  }

  const currentPos = revealedIndices.indexOf(state.activeCardIndex);
  if (currentPos === -1) {
    return {
      ...state,
      activeCardIndex: revealedIndices[0] ?? null,
    };
  }

  const nextPos = (currentPos + delta + revealedIndices.length) % revealedIndices.length;
  const nextIndex = revealedIndices[nextPos];
  if (nextIndex === undefined) {
    return state;
  }

  return {
    ...state,
    activeCardIndex: nextIndex,
  };
}

export function closeCardDetail(state: ReadingState): ReadingState {
  if (state.activeCardIndex === null) {
    return state;
  }
  return {
    ...state,
    activeCardIndex: null,
  };
}

export function setCardModifier(
  state: ReadingState,
  index: number,
  modifierId: ModifierId | null,
): ReadingState {
  const target = state.drawn[index];
  if (!target) {
    return state;
  }
  if (modifierId !== null && !VALID_MODIFIER_IDS.has(modifierId)) {
    return state;
  }
  if (target.modifierId === modifierId) {
    return state;
  }

  const nextDrawn = state.drawn.map((slot, i) =>
    i === index ? { ...slot, modifierId } : slot,
  );

  return {
    ...state,
    drawn: nextDrawn,
    copyStatus: 'idle',
  };
}

export function randomizeCardModifier(
  state: ReadingState,
  index: number,
  rng?: RandomGenerator,
): ReadingState {
  const target = state.drawn[index];
  if (!target) {
    return state;
  }

  const candidates = MODIFIER_IDS.filter((id) => id !== target.modifierId);
  const shuffled = shuffleItems(candidates, rng);
  const picked = shuffled[0] ?? MODIFIER_IDS[0];

  return setCardModifier(state, index, picked);
}

export function setCopyStatus(state: ReadingState, copyStatus: CopyStatus): ReadingState {
  if (state.copyStatus === copyStatus) {
    return state;
  }
  return {
    ...state,
    copyStatus,
  };
}
