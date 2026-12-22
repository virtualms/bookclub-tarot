import { getCardById } from '../data/deck';
import type { RandomGenerator } from './shuffle';
import type { CardId, DrawnSlot } from './types';

export interface IcebreakerPromptRef {
  readonly cardId: CardId;
  readonly promptIndex: number;
}

export type IcebreakerKey = `${CardId}:${number}`;

export interface IcebreakerPickResult {
  readonly selection: IcebreakerPromptRef;
  readonly nextHistory: readonly IcebreakerKey[];
}

/** Derive the canonical unique cycle key for a prompt reference. */
export function getIcebreakerKey(ref: IcebreakerPromptRef): IcebreakerKey {
  return `${ref.cardId}:${ref.promptIndex}`;
}

/** Enumerate all localized discussion prompt references for a single card. */
export function getCardPrompts(cardId: CardId): readonly IcebreakerPromptRef[] {
  const card = getCardById(cardId);
  const promptCount = Math.min(
    card.discussionHints.it.length,
    card.discussionHints.en.length,
  );
  const refs: IcebreakerPromptRef[] = [];
  for (let promptIndex = 0; promptIndex < promptCount; promptIndex += 1) {
    refs.push({ cardId, promptIndex });
  }
  return refs;
}

/**
 * Enumerate all eligible discussion prompt references across currently revealed cards.
 * Strictly excludes face-down (unrevealed) cards to prevent spoilers.
 */
export function getRevealedSpreadPrompts(
  drawn: readonly DrawnSlot[],
): readonly IcebreakerPromptRef[] {
  const refs: IcebreakerPromptRef[] = [];
  for (const slot of drawn) {
    if (!slot.revealed) {
      continue;
    }
    refs.push(...getCardPrompts(slot.cardId));
  }
  return refs;
}

function clampRandomIndex(length: number, rng: RandomGenerator): number {
  const raw = rng();
  const normalized = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.999999999) : 0;
  return Math.floor(normalized * length);
}

/**
 * Pick a random prompt from `candidates` without repeating any key already in `history`
 * until the entire candidate pool has been exhausted. On cycle reset, excludes
 * `lastSelection` whenever `candidates.length >= 2` to prevent back-to-back repeats.
 */
export function pickRandomIcebreaker(
  candidates: readonly IcebreakerPromptRef[],
  history: readonly IcebreakerKey[],
  lastSelection: IcebreakerPromptRef | null,
  rng: RandomGenerator = Math.random,
): IcebreakerPickResult | null {
  if (candidates.length === 0) {
    return null;
  }

  if (candidates.length === 1) {
    const only = candidates[0]!;
    return {
      selection: only,
      nextHistory: [getIcebreakerKey(only)],
    };
  }

  const candidateKeySet = new Set(candidates.map(getIcebreakerKey));
  const validHistory = history.filter((key) => candidateKeySet.has(key));
  const seenSet = new Set(validHistory);
  const unseen = candidates.filter((ref) => !seenSet.has(getIcebreakerKey(ref)));

  if (unseen.length > 0) {
    const selection = unseen[clampRandomIndex(unseen.length, rng)]!;
    return {
      selection,
      nextHistory: [...validHistory, getIcebreakerKey(selection)],
    };
  }

  const lastKey = lastSelection ? getIcebreakerKey(lastSelection) : null;
  const freshPool = lastKey
    ? candidates.filter((ref) => getIcebreakerKey(ref) !== lastKey)
    : candidates;
  const effectivePool = freshPool.length > 0 ? freshPool : candidates;
  const selection = effectivePool[clampRandomIndex(effectivePool.length, rng)]!;

  return {
    selection,
    nextHistory: [getIcebreakerKey(selection)],
  };
}
