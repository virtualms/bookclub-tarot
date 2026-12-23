import { describe, expect, it } from 'vitest';
import { getCardById } from '../../src/data/deck';
import {
  getCardPrompts,
  getIcebreakerKey,
  getRevealedSpreadPrompts,
  pickRandomIcebreaker,
} from '../../src/domain/icebreaker';
import type { IcebreakerKey, IcebreakerPromptRef } from '../../src/domain/icebreaker';
import type { DrawnSlot } from '../../src/domain/types';

function createSequenceRng(values: readonly number[]) {
  let index = 0;
  return () => {
    const value = values[index % values.length] ?? 0;
    index += 1;
    return value;
  };
}

describe('icebreaker domain picker', () => {
  it('excludes face-down slots strictly from revealed spread prompts', () => {
    const drawn: DrawnSlot[] = [
      { position: 1, cardId: 'classic-00-fool', modifierId: null, revealed: false },
      { position: 2, cardId: 'classic-09-hermit', modifierId: 'tension', revealed: true },
      { position: 3, cardId: 'classic-18-moon', modifierId: null, revealed: false },
    ];

    const pool = getRevealedSpreadPrompts(drawn);
    const expectedCount = getCardById('classic-09-hermit').discussionHints.it.length;

    expect(pool).toHaveLength(expectedCount);
    expect(pool.every((ref) => ref.cardId === 'classic-09-hermit')).toBe(true);
  });

  it('returns an empty pool when spread is empty or all cards are concealed', () => {
    expect(getRevealedSpreadPrompts([])).toEqual([]);
    expect(
      getRevealedSpreadPrompts([
        { position: 1, cardId: 'classic-00-fool', modifierId: null, revealed: false },
        { position: 2, cardId: 'classic-01-magician', modifierId: null, revealed: false },
      ]),
    ).toEqual([]);
    expect(pickRandomIcebreaker([], [], null)).toBeNull();
  });

  it('cycles through every distinct prompt before repeating and avoids back-to-back repeat on reset', () => {
    const candidates = getCardPrompts('classic-09-hermit');
    expect(candidates.length).toBeGreaterThanOrEqual(2);

    const rng = createSequenceRng([0.0, 0.0, 0.0, 0.0]);
    const seenInFirstCycle = new Set<string>();
    let history: readonly IcebreakerKey[] = [];
    let last: IcebreakerPromptRef | null = null;

    for (let i = 0; i < candidates.length; i += 1) {
      const result = pickRandomIcebreaker(candidates, history, last, rng);
      expect(result).not.toBeNull();
      if (!result) break;

      const key = getIcebreakerKey(result.selection);
      expect(seenInFirstCycle.has(key)).toBe(false);
      seenInFirstCycle.add(key);
      history = result.nextHistory;
      last = result.selection;
    }

    expect(seenInFirstCycle.size).toBe(candidates.length);

    // Cycle rollover: history resets to length 1 and NEVER immediately repeats `last`
    const rollover = pickRandomIcebreaker(candidates, history, last, () => 0.9999);
    expect(rollover).not.toBeNull();
    expect(rollover?.nextHistory).toHaveLength(1);
    expect(rollover && last && getIcebreakerKey(rollover.selection)).not.toBe(
      last ? getIcebreakerKey(last) : '',
    );
  });

  it('handles a single-prompt candidate pool cleanly without throwing or hanging', () => {
    const singlePool = [{ cardId: 'classic-00-fool' as const, promptIndex: 0 }];
    const first = pickRandomIcebreaker(singlePool, [], null);
    expect(first).toEqual({
      selection: { cardId: 'classic-00-fool', promptIndex: 0 },
      nextHistory: ['classic-00-fool:0'],
    });

    const second = pickRandomIcebreaker(
      singlePool,
      first?.nextHistory ?? [],
      first?.selection ?? null,
    );
    expect(second).toEqual({
      selection: { cardId: 'classic-00-fool', promptIndex: 0 },
      nextHistory: ['classic-00-fool:0'],
    });
  });

  it('prunes stale history keys from removed cards while continuing seamlessly with remaining unseen prompts', () => {
    const drawn: DrawnSlot[] = [
      { position: 1, cardId: 'classic-01-magician', modifierId: null, revealed: true },
    ];
    const candidates = getRevealedSpreadPrompts(drawn);
    const staleHistory = [
      'classic-00-fool:0',
      'classic-00-fool:1',
      'classic-01-magician:0',
    ] as const;

    const result = pickRandomIcebreaker(
      candidates,
      staleHistory,
      { cardId: 'classic-01-magician', promptIndex: 0 },
      () => 0,
    );

    expect(result).not.toBeNull();
    expect(result?.selection).toEqual({ cardId: 'classic-01-magician', promptIndex: 1 });
    expect(result?.nextHistory).toEqual([
      'classic-01-magician:0',
      'classic-01-magician:1',
    ]);
  });
});
