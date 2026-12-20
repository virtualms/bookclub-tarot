import { describe, expect, it } from 'vitest';
import { createInitialReadingState, drawNextCard } from '../../src/domain/reading';
import { shuffleItems } from '../../src/domain/shuffle';
import { CARD_IDS } from '../../src/domain/types';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

describe('Fisher-Yates Shuffle & 1,000-Reading Fairness (SC-003)', () => {
  it('returns a permutation without mutating the input array', () => {
    const original = [...CARD_IDS];
    const shuffled = shuffleItems(original, createSeededRng(42));

    expect(original).toEqual([...CARD_IDS]);
    expect(shuffled).toHaveLength(22);
    expect(new Set(shuffled).size).toBe(22);
    expect(shuffled).not.toEqual(original);
  });

  it('produces 0 duplicates, 0 spreads exceeding 5 cards, and balanced distribution across 1,000 readings', () => {
    const rng = createSeededRng(20261220);
    const counts = new Map<string, number>();
    for (const id of CARD_IDS) {
      counts.set(id, 0);
    }

    for (let reading = 0; reading < 1000; reading += 1) {
      let state = createInitialReadingState(undefined, rng);
      for (let draw = 0; draw < 7; draw += 1) {
        state = drawNextCard(state);
      }

      expect(state.drawn).toHaveLength(5);
      const ids = state.drawn.map((slot) => slot.cardId);
      expect(new Set(ids).size).toBe(5);

      for (const id of ids) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
      }
    }

    // Expected frequency per card = 5000 / 22 ≈ 227.3; allow generous statistical bounds
    for (const id of CARD_IDS) {
      const seen = counts.get(id) ?? 0;
      expect(seen, `Card ${id} appeared ${seen} times`).toBeGreaterThan(150);
      expect(seen, `Card ${id} appeared ${seen} times`).toBeLessThan(310);
    }
  });
});
