import { CARD_IDS } from './types';
import type {
  CardId,
  CopyStatus,
  DrawnSlot,
  Locale,
  ReadingState,
  SlotNumber,
} from './types';
import { shuffleItems } from './shuffle';
import type { RandomGenerator } from './shuffle';

export const MAX_SPREAD_CARDS = 5;

export interface RestoredReadingInput {
  readonly locale?: Locale;
  readonly drawnCardIds?: readonly CardId[];
}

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
  const locale: Locale = restored?.locale === 'en' ? 'en' : 'it';
  const validIds = new Set<CardId>(CARD_IDS);
  const seen = new Set<CardId>();
  const drawn: DrawnSlot[] = [];

  if (restored?.drawnCardIds && restored.drawnCardIds.length <= MAX_SPREAD_CARDS) {
    for (const candidate of restored.drawnCardIds) {
      if (validIds.has(candidate) && !seen.has(candidate)) {
        seen.add(candidate);
        drawn.push({
          position: toSlotNumber(drawn.length),
          cardId: candidate,
        });
      }
    }
  }

  const unpicked = CARD_IDS.filter((id) => !seen.has(id));
  const remainingPool = shuffleItems(unpicked, rng);

  return {
    locale,
    drawn,
    remainingPool,
    activeCardIndex: null,
    copyStatus: 'idle',
  };
}

export function drawNextCard(state: ReadingState): ReadingState {
  if (state.drawn.length >= MAX_SPREAD_CARDS || state.remainingPool.length === 0) {
    return state;
  }

  const [nextId, ...rest] = state.remainingPool;
  if (!nextId) {
    return state;
  }

  const nextSlot: DrawnSlot = {
    position: toSlotNumber(state.drawn.length),
    cardId: nextId,
  };

  return {
    ...state,
    drawn: [...state.drawn, nextSlot],
    remainingPool: rest,
    copyStatus: 'idle',
  };
}

export function dealQuickSpread(state: ReadingState, count: SlotNumber): ReadingState {
  if (state.drawn.length > 0 || count < 1 || count > MAX_SPREAD_CARDS) {
    return state;
  }

  let next = state;
  for (let i = 0; i < count; i += 1) {
    next = drawNextCard(next);
  }
  return next;
}

export function resetReading(state: ReadingState, rng?: RandomGenerator): ReadingState {
  return {
    locale: state.locale,
    drawn: [],
    remainingPool: shuffleItems(CARD_IDS, rng),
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

export function openCardDetail(state: ReadingState, index: number): ReadingState {
  if (index < 0 || index >= state.drawn.length) {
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
  const total = state.drawn.length;
  if (state.activeCardIndex === null || total <= 1) {
    return state;
  }

  const nextIndex = (state.activeCardIndex + delta + total) % total;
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

export function setCopyStatus(state: ReadingState, copyStatus: CopyStatus): ReadingState {
  if (state.copyStatus === copyStatus) {
    return state;
  }
  return {
    ...state,
    copyStatus,
  };
}
