import { describe, expect, it } from 'vitest';
import { TAROT_DECK, WRITERS_DECK, getCardById } from '../../src/data/deck';
import { NARRATIVE_MODIFIERS } from '../../src/data/positions';
import { formatDiscussionGuide } from '../../src/domain/discussion-guide';
import { createInitialReadingState } from '../../src/domain/reading';

describe('Bilingual Discussion Guide Formatter — Classic & Famous Writers Decks', () => {
  it('formats a clean Italian discussion guide for Classic omitting modifiers by default and including active ones', () => {
    const state = createInitialReadingState({
      deckId: 'classic',
      locale: 'it',
      drawnCardIds: ['classic-09-hermit', 'classic-16-tower'],
      modifiers: [null, 'turning-point'],
    });
    const output = formatDiscussionGuide(state, TAROT_DECK, NARRATIVE_MODIFIERS);
    const hermit = getCardById('classic-09-hermit');
    const tower = getCardById('classic-16-tower');

    expect(output).toContain(
      '✦ Tarocchi del Book Club (Classico) — Guida alla Discussione (2/5 carte) ✦',
    );
    expect(output).toContain('1. IX · L’Eremita\n');
    expect(output).not.toContain('1. IX · L’Eremita [Modificatore:');
    expect(output).toContain(`Parole chiave: ${hermit.keywords.it.join(', ')}`);
    expect(output).toContain(hermit.literaryDescription.it);
    expect(output).toContain('Spunti di discussione:');
    expect(output).toContain(`  1. ${hermit.discussionHints.it[0]}`);
    expect(output).toContain('2. XVI · La Torre [Modificatore: Punto di Svolta]');
    expect(output).toContain(tower.literaryDescription.it);
  });

  it('formats a clean English discussion guide for Famous Writers with active modifiers', () => {
    const state = createInitialReadingState({
      deckId: 'writers',
      locale: 'en',
      drawnCardIds: ['writers-09-woolf'],
      modifiers: ['setting'],
    });
    const output = formatDiscussionGuide(state, WRITERS_DECK, NARRATIVE_MODIFIERS);
    const woolf = getCardById('writers-09-woolf');

    expect(output).toContain(
      '✦ Bookclub Tarot (Famous Writers) — Discussion Guide (1/5 cards) ✦',
    );
    expect(output).toContain('1. IX · Virginia Woolf [Modifier: Setting & Atmosphere]');
    expect(output).toContain(`Keywords: ${woolf.keywords.en.join(', ')}`);
    expect(output).toContain(woolf.literaryDescription.en);
    expect(output).toContain('Discussion hints:');
    expect(output).toContain(`  1. ${woolf.discussionHints.en[0]}`);
  });

  it('returns an empty string when no cards are drawn', () => {
    const empty = createInitialReadingState({ locale: 'it', drawnCardIds: [] });
    expect(formatDiscussionGuide(empty, TAROT_DECK, NARRATIVE_MODIFIERS)).toBe('');
  });

  it('never leaks concealed (face-down) cards in the formatted discussion guide (FR-011)', () => {
    const mixed = createInitialReadingState({
      deckId: 'classic',
      locale: 'it',
      drawnCardIds: ['classic-00-fool', 'classic-09-hermit', 'classic-16-tower'],
      modifiers: ['setting', 'character', 'turning-point'],
      revealed: [false, true, false],
    });

    const output = formatDiscussionGuide(mixed, TAROT_DECK, NARRATIVE_MODIFIERS);
    const fool = getCardById('classic-00-fool');
    const hermit = getCardById('classic-09-hermit');
    const tower = getCardById('classic-16-tower');

    expect(output).toContain('(1/5 carte)');
    expect(output).toContain(hermit.title.it);
    expect(output).not.toContain(fool.title.it);
    expect(output).not.toContain(tower.title.it);

    const allHidden = createInitialReadingState({
      deckId: 'classic',
      locale: 'en',
      drawnCardIds: ['classic-00-fool', 'classic-16-tower'],
      revealed: [false, false],
    });
    expect(formatDiscussionGuide(allHidden, TAROT_DECK, NARRATIVE_MODIFIERS)).toBe('');
  });
});
