import { describe, expect, it } from 'vitest';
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
  selectDeck,
  setCardModifier,
  setCopyStatus,
  setDealFaceDown,
  setLocale,
  stepCardDetail,
} from '../../src/domain/reading';
import {
  ALL_CARD_IDS,
  CARD_IDS,
  MODIFIER_IDS,
  WRITER_CARD_IDS,
} from '../../src/domain/types';

function deterministicRng(): () => number {
  let step = 0;
  return () => {
    step += 1;
    return ((step * 37) % 97) / 97;
  };
}

describe('Reading State Engine — US1 Core Draw Mechanics', () => {
  it('starts empty in Italian by default with all 22 cards in the shuffled pool', () => {
    const state = createInitialReadingState(undefined, deterministicRng());

    expect(state.locale).toBe('it');
    expect(state.drawn).toEqual([]);
    expect(state.remainingPool).toHaveLength(22);
    expect(new Set(state.remainingPool).size).toBe(22);
    expect(state.activeCardIndex).toBeNull();
    expect(state.copyStatus).toBe('idle');
  });

  it('draws unique cards incrementally from 0 up to 5 with contiguous 1..5 slots', () => {
    let state = createInitialReadingState(undefined, deterministicRng());

    for (let expected = 1; expected <= MAX_SPREAD_CARDS; expected += 1) {
      state = drawNextCard(state);
      expect(state.drawn).toHaveLength(expected);
      expect(state.remainingPool).toHaveLength(22 - expected);
      expect(state.drawn[expected - 1]?.position).toBe(expected);
      expect(state.drawn[expected - 1]?.modifierId).toBeNull();

      const drawnIds = new Set(state.drawn.map((slot) => slot.cardId));
      expect(drawnIds.size).toBe(expected);
      for (const id of drawnIds) {
        expect(state.remainingPool).not.toContain(id);
      }
    }
  });

  it('enforces a strict 5-card maximum and treats a 6th draw as a no-op', () => {
    let state = createInitialReadingState(undefined, deterministicRng());
    for (let i = 0; i < 5; i += 1) {
      state = drawNextCard(state);
    }

    const sixth = drawNextCard(state);
    expect(sixth).toBe(state);
    expect(sixth.drawn).toHaveLength(5);
    expect(sixth.remainingPool).toHaveLength(17);
  });

  it('hydrates valid restored cards while keeping remainingPool strictly disjoint', () => {
    const restoredIds = [CARD_IDS[2], CARD_IDS[9], CARD_IDS[16]] as const;
    const state = createInitialReadingState(
      { locale: 'en', drawnCardIds: restoredIds },
      deterministicRng(),
    );

    expect(state.locale).toBe('en');
    expect(state.drawn.map((slot) => slot.cardId)).toEqual([...restoredIds]);
    expect(state.drawn.map((slot) => slot.position)).toEqual([1, 2, 3]);
    expect(state.remainingPool).toHaveLength(19);
    for (const id of restoredIds) {
      expect(state.remainingPool).not.toContain(id);
    }
  });
});

describe('Reading State Engine — US2 Card Detail Inspection & Navigation', () => {
  it('opens a drawn card, steps circularly Prev/Next, and closes cleanly', () => {
    let state = createInitialReadingState(undefined, deterministicRng());
    state = drawNextCard(drawNextCard(drawNextCard(state)));

    expect(openCardDetail(state, -1)).toBe(state);
    expect(openCardDetail(state, 3)).toBe(state);

    state = openCardDetail(state, 0);
    expect(state.activeCardIndex).toBe(0);

    state = stepCardDetail(state, -1);
    expect(state.activeCardIndex).toBe(2);

    state = stepCardDetail(state, 1);
    expect(state.activeCardIndex).toBe(0);

    state = stepCardDetail(state, 1);
    expect(state.activeCardIndex).toBe(1);

    state = closeCardDetail(state);
    expect(state.activeCardIndex).toBeNull();
  });

  it('treats stepping when closed or with only 1 card as a safe no-op', () => {
    let state = createInitialReadingState(undefined, deterministicRng());
    state = drawNextCard(state);

    expect(stepCardDetail(state, 1)).toBe(state);

    state = openCardDetail(state, 0);
    expect(stepCardDetail(state, 1)).toBe(state);
    expect(stepCardDetail(state, -1)).toBe(state);
  });
});

describe('Reading State Engine — US3 Draw All Remaining, Reset & Copy Status', () => {
  it('draws all remaining unique cards up to 5 from empty or partial spreads, preserves existing slots/modifiers, respects mixed face-down, recycles pool, and is idempotent at 5', () => {
    const rng = deterministicRng();
    const empty = createInitialReadingState(undefined, rng);

    // From 0 -> fills all 5 unique cards
    const fullFromEmpty = drawAllRemainingCards(empty, rng);
    expect(fullFromEmpty.drawn).toHaveLength(5);
    expect(fullFromEmpty.remainingPool).toHaveLength(17);
    expect(new Set(fullFromEmpty.drawn.map((s) => s.cardId)).size).toBe(5);
    expect(fullFromEmpty.drawn.every((s) => s.revealed)).toBe(true);

    // Idempotent when already at 5
    expect(drawAllRemainingCards(fullFromEmpty, rng)).toBe(fullFromEmpty);

    // From 2 drawn cards (with modifier on slot 0) + toggled face-down -> keeps slots 0..1 face-up & draws 3..5 face-down
    let partial = drawNextCard(drawNextCard(empty, rng), rng);
    partial = setCardModifier(partial, 0, 'character');
    const keptSlot0 = partial.drawn[0]!;
    const keptSlot1 = partial.drawn[1]!;
    partial = setDealFaceDown(partial, true);

    const completed = drawAllRemainingCards(partial, rng);
    expect(completed.drawn).toHaveLength(5);
    expect(completed.drawn[0]).toEqual(keptSlot0);
    expect(completed.drawn[1]).toEqual(keptSlot1);
    expect(completed.drawn.slice(2).every((slot) => !slot.revealed)).toBe(true);
    expect(new Set(completed.drawn.map((s) => s.cardId)).size).toBe(5);

    // Exhausted remainingPool after many redraws still fills remaining slots cleanly by recycling discards
    let lowPool = drawNextCard(drawNextCard(empty, rng), rng);
    for (let i = 0; i < 20; i += 1) {
      lowPool = redrawCard(lowPool, 0, rng);
    }
    const filledAfterRecycle = drawAllRemainingCards(lowPool, rng);
    expect(filledAfterRecycle.drawn).toHaveLength(5);
    expect(new Set(filledAfterRecycle.drawn.map((s) => s.cardId)).size).toBe(5);
  });

  it('resets spread, closes dialog, preserves locale, resets copyStatus, and reshuffles all 22 cards', () => {
    let state = createInitialReadingState({ locale: 'en' }, deterministicRng());
    state = drawAllRemainingCards(state);
    state = openCardDetail(state, 2);
    state = setCopyStatus(state, 'copied');

    const fresh = resetReading(state, deterministicRng());
    expect(fresh.locale).toBe('en');
    expect(fresh.drawn).toEqual([]);
    expect(fresh.remainingPool).toHaveLength(22);
    expect(fresh.activeCardIndex).toBeNull();
    expect(fresh.copyStatus).toBe('idle');
  });
});

describe('Reading State Engine — US4 Locale Switching', () => {
  it('switches locale without altering drawn cards, remaining pool, or open dialog index', () => {
    let state = createInitialReadingState(undefined, deterministicRng());
    state = drawNextCard(drawNextCard(drawNextCard(state)));
    state = openCardDetail(state, 1);

    const switched = setLocale(state, 'en');
    expect(switched.locale).toBe('en');
    expect(switched.drawn).toEqual(state.drawn);
    expect(switched.remainingPool).toEqual(state.remainingPool);
    expect(switched.activeCardIndex).toBe(1);
    expect(setLocale(switched, 'en')).toBe(switched);
  });
});

describe('Reading State Engine — Optional Per-Card Narrative Modifiers', () => {
  it('starts with null modifiers, allows setting/clearing, and randomizes to a different valid modifier', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState(undefined, rng);
    state = drawNextCard(drawNextCard(state, rng), rng);

    expect(state.drawn[0]?.modifierId).toBeNull();
    expect(state.drawn[1]?.modifierId).toBeNull();

    state = setCardModifier(state, 0, 'turning-point');
    expect(state.drawn[0]?.modifierId).toBe('turning-point');
    expect(state.drawn[1]?.modifierId).toBeNull();

    const randomized = randomizeCardModifier(state, 0, rng);
    const nextMod = randomized.drawn[0]?.modifierId;
    expect(nextMod).not.toBeNull();
    expect(nextMod).not.toBe('turning-point');
    expect(MODIFIER_IDS).toContain(nextMod);

    const cleared = setCardModifier(randomized, 0, null);
    expect(cleared.drawn[0]?.modifierId).toBeNull();
  });
});

describe('Reading State Engine — Concealed Deal & Progressive Reveal (US3)', () => {
  it('deals cards face-down when dealFaceDown is enabled, reveals individually or all at once, and preserves preference on reset', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState(undefined, rng);
    expect(state.dealFaceDown).toBe(false);

    state = setDealFaceDown(state, true);
    state = drawNextCard(drawNextCard(drawNextCard(state, rng), rng), rng);
    expect(state.drawn.every((slot) => !slot.revealed)).toBe(true);

    // Cannot open detail on face-down card
    expect(openCardDetail(state, 1)).toBe(state);

    // Reveal slot 1 (index 1)
    state = revealCard(state, 1);
    expect(state.drawn.map((s) => s.revealed)).toEqual([false, true, false]);
    expect(revealCard(state, 1)).toBe(state);

    // Detail can open on revealed card, but stepping is no-op when only 1 card is revealed
    state = openCardDetail(state, 1);
    expect(state.activeCardIndex).toBe(1);
    expect(stepCardDetail(state, 1)).toBe(state);

    // Reveal index 2 -> stepping toggles strictly between revealed indices 1 and 2 (never 0)
    state = revealCard(state, 2);
    state = stepCardDetail(state, 1);
    expect(state.activeCardIndex).toBe(2);
    state = stepCardDetail(state, 1);
    expect(state.activeCardIndex).toBe(1);

    // Reveal all flips remaining face-down card 0
    state = revealAllCards(state);
    expect(state.drawn.every((slot) => slot.revealed)).toBe(true);
    expect(revealAllCards(state)).toBe(state);

    // Reset preserves dealFaceDown preference
    const afterReset = resetReading(state, rng);
    expect(afterReset.dealFaceDown).toBe(true);
    expect(afterReset.drawn).toEqual([]);
  });
});

describe('Reading State Engine — Single-Card Redraw / Mulligan (US4)', () => {
  it('replaces a revealed card preserving modifier, rejects face-down cards, never immediately repeats, and recycles discarded cards across 25 redraws', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState(undefined, rng);
    state = drawAllRemainingCards(state, rng);
    state = setCardModifier(state, 2, 'tension');

    const beforeSlot2 = state.drawn[2]!.cardId;
    const otherIdsBefore = state.drawn.filter((_, i) => i !== 2).map((s) => s.cardId);

    state = redrawCard(state, 2, rng);
    expect(state.drawn[2]!.cardId).not.toBe(beforeSlot2);
    expect(state.drawn[2]!.modifierId).toBe('tension');
    expect(state.drawn[2]!.position).toBe(3);
    expect(state.drawn.filter((_, i) => i !== 2).map((s) => s.cardId)).toEqual(
      otherIdsBefore,
    );
    expect(new Set(state.drawn.map((s) => s.cardId)).size).toBe(5);

    // Run 25 consecutive redraws (exceeding the 17 off-table cards) to verify automatic pool recycling
    for (let step = 0; step < 25; step += 1) {
      const prevId = state.drawn[0]!.cardId;
      state = redrawCard(state, 0, rng);
      expect(state.drawn[0]!.cardId).not.toBe(prevId);
      expect(new Set(state.drawn.map((s) => s.cardId)).size).toBe(5);
    }

    // Face-down cards cannot be redrawn
    let concealed = setDealFaceDown(createInitialReadingState(undefined, rng), true);
    concealed = drawNextCard(concealed, rng);
    expect(redrawCard(concealed, 0, rng)).toBe(concealed);
  });
});

describe('Reading State Engine — Reorder Drawn Cards (US5)', () => {
  it('reorders cards preserving modifiers, reveal states, contiguous positions, and activeCardIndex', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState(
      {
        deckId: 'classic',
        locale: 'it',
        drawnCardIds: ['classic-00-fool', 'classic-09-hermit', 'classic-16-tower'],
        modifiers: ['setting', null, 'resonance'],
        revealed: [true, false, true],
      },
      rng,
    );

    state = openCardDetail(state, 2); // classic-16-tower is active

    // Move index 2 ('classic-16-tower') to index 0
    state = reorderCards(state, 2, 0);
    expect(state.drawn.map((s) => s.cardId)).toEqual([
      'classic-16-tower',
      'classic-00-fool',
      'classic-09-hermit',
    ]);
    expect(state.drawn.map((s) => s.position)).toEqual([1, 2, 3]);
    expect(state.drawn.map((s) => s.modifierId)).toEqual(['resonance', 'setting', null]);
    expect(state.drawn.map((s) => s.revealed)).toEqual([true, true, false]);
    expect(state.activeCardIndex).toBe(0);

    // Out-of-bounds or same-index moves are no-ops
    expect(reorderCards(state, 0, 0)).toBe(state);
    expect(reorderCards(state, -1, 1)).toBe(state);
    expect(reorderCards(state, 0, 3)).toBe(state);
  });
});

describe('Reading State Engine — Multi-Deck Selection & Pool Isolation (011)', () => {
  it('defaults to Classic, treats re-selecting active deck as no-op, resets on switch, and keeps Writers draws/redraws strictly isolated', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState(undefined, rng);
    expect(state.deckId).toBe('classic');

    state = setLocale(setDealFaceDown(state, true), 'en');
    state = drawNextCard(state, rng);
    expect(state.drawn).toHaveLength(1);
    expect(state.drawn[0]?.cardId.startsWith('classic-')).toBe(true);

    // Re-selecting already-active deck is a no-op
    expect(selectDeck(state, 'classic', rng)).toBe(state);

    // Switching to writers clears drawn cards, shuffles 23 writers cards, preserves locale & dealFaceDown
    state = selectDeck(state, 'writers', rng);
    expect(state.deckId).toBe('writers');
    expect(state.locale).toBe('en');
    expect(state.dealFaceDown).toBe(true);
    expect(state.drawn).toEqual([]);
    expect(state.remainingPool).toHaveLength(23);
    expect(state.remainingPool.every((id) => WRITER_CARD_IDS.includes(id as never))).toBe(
      true,
    );

    // Draw all 5 & reveal & redraw 25 times -> zero Classic card leakage
    state = revealAllCards(drawAllRemainingCards(state, rng));
    expect(state.drawn).toHaveLength(5);
    expect(state.drawn.every((s) => s.cardId.startsWith('writers-'))).toBe(true);

    for (let i = 0; i < 25; i += 1) {
      state = redrawCard(state, 0, rng);
      expect(state.drawn.every((s) => s.cardId.startsWith('writers-'))).toBe(true);
      expect(new Set(state.drawn.map((s) => s.cardId)).size).toBe(5);
    }
  });
});

describe('Reading State Engine — Combined "Tutti" / "All" Decks Mode (013)', () => {
  it('switches to "all", shuffles the full combined catalog pool, treats re-selecting "all" as a no-op, and preserves preferences', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState({ locale: 'en', dealFaceDown: true }, rng);
    state = drawNextCard(state, rng);
    expect(state.drawn).toHaveLength(1);

    state = selectDeck(state, 'all', rng);
    expect(state.deckId).toBe('all');
    expect(state.locale).toBe('en');
    expect(state.dealFaceDown).toBe(true);
    expect(state.drawn).toEqual([]);
    expect(state.remainingPool).toHaveLength(ALL_CARD_IDS.length);
    expect(new Set(state.remainingPool).size).toBe(ALL_CARD_IDS.length);

    // Draw 2 cards and verify re-selecting 'all' is a strict no-op
    state = drawNextCard(drawNextCard(state, rng), rng);
    expect(state.drawn).toHaveLength(2);
    expect(selectDeck(state, 'all', rng)).toBe(state);

    // Reset preserves 'all' deck selection and reshuffles the full combined pool
    const afterReset = resetReading(state, rng);
    expect(afterReset.deckId).toBe('all');
    expect(afterReset.drawn).toEqual([]);
    expect(afterReset.remainingPool).toHaveLength(ALL_CARD_IDS.length);
  });

  it('draws mixed-deck spreads without duplicates, recycles across all decks on repeated redraws, and retains "all" when drawn cards happen to come from one deck', () => {
    const rng = deterministicRng();
    let state = createInitialReadingState({ deckId: 'all', locale: 'it' }, rng);

    // Draw all 5 cards -> spans both classic and writers with zero duplicates
    state = drawAllRemainingCards(state, rng);
    expect(state.deckId).toBe('all');
    expect(state.drawn).toHaveLength(5);
    expect(new Set(state.drawn.map((s) => s.cardId)).size).toBe(5);
    expect(state.remainingPool).toHaveLength(ALL_CARD_IDS.length - 5);

    const seenDecks = new Set<string>(
      state.drawn.map((s) => (s.cardId.startsWith('classic-') ? 'classic' : 'writers')),
    );

    // Redraw across more than the full 45-card combined pool to exercise cross-deck recycling
    for (let step = 0; step < ALL_CARD_IDS.length + 10; step += 1) {
      const prevId = state.drawn[0]!.cardId;
      state = redrawCard(state, 0, rng);
      expect(state.deckId).toBe('all');
      expect(state.drawn[0]!.cardId).not.toBe(prevId);
      expect(new Set(state.drawn.map((s) => s.cardId)).size).toBe(5);
      seenDecks.add(
        state.drawn[0]!.cardId.startsWith('classic-') ? 'classic' : 'writers',
      );
    }
    expect(seenDecks.has('classic')).toBe(true);
    expect(seenDecks.has('writers')).toBe(true);

    // Hydrating 'all' with cards that happen to belong to a single deck still keeps deckId === 'all'
    const singleDeckByChance = createInitialReadingState(
      {
        deckId: 'all',
        locale: 'it',
        drawnCardIds: ['classic-00-fool', 'classic-09-hermit'],
      },
      rng,
    );
    expect(singleDeckByChance.deckId).toBe('all');
    expect(singleDeckByChance.remainingPool).toHaveLength(ALL_CARD_IDS.length - 2);
    expect(singleDeckByChance.remainingPool.some((id) => id.startsWith('writers-'))).toBe(
      true,
    );
  });
});
