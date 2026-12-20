import { describe, expect, it } from 'vitest';
import { TAROT_DECK, getCardById } from '../../src/data/deck';
import { SPREAD_POSITIONS } from '../../src/data/positions';
import { formatDiscussionGuide } from '../../src/domain/discussion-guide';
import { createInitialReadingState } from '../../src/domain/reading';

describe('Bilingual Discussion Guide Formatter (FR-014, FR-015)', () => {
  it('formats a clean Italian discussion guide matching the export contract', () => {
    const state = createInitialReadingState({
      locale: 'it',
      drawnCardIds: ['09-hermit', '16-tower'],
    });
    const output = formatDiscussionGuide(state, TAROT_DECK, SPREAD_POSITIONS);
    const hermit = getCardById('09-hermit');
    const tower = getCardById('16-tower');

    expect(output).toContain(
      '✦ Tarocchi del Book Club — Guida alla Discussione (2/5 carte) ✦',
    );
    expect(output).toContain('1. [Ambientazione e Atmosfera] — IX · L’Eremita');
    expect(output).toContain(`Parole chiave: ${hermit.keywords.it.join(', ')}`);
    expect(output).toContain(hermit.literaryDescription.it);
    expect(output).toContain('Spunti di discussione:');
    expect(output).toContain(`  1. ${hermit.discussionHints.it[0]}`);
    expect(output).toContain('2. [Personaggio e Motivazione] — XVI · La Torre');
    expect(output).toContain(tower.literaryDescription.it);
  });

  it('formats a clean English discussion guide when locale is en', () => {
    const state = createInitialReadingState({
      locale: 'en',
      drawnCardIds: ['09-hermit'],
    });
    const output = formatDiscussionGuide(state, TAROT_DECK, SPREAD_POSITIONS);
    const hermit = getCardById('09-hermit');

    expect(output).toContain('✦ Bookclub Tarot — Discussion Guide (1/5 cards) ✦');
    expect(output).toContain('1. [Setting & Atmosphere] — IX · The Hermit');
    expect(output).toContain(`Keywords: ${hermit.keywords.en.join(', ')}`);
    expect(output).toContain(hermit.literaryDescription.en);
    expect(output).toContain('Discussion hints:');
    expect(output).toContain(`  1. ${hermit.discussionHints.en[0]}`);
  });

  it('returns an empty string when no cards are drawn', () => {
    const empty = createInitialReadingState({ locale: 'it', drawnCardIds: [] });
    expect(formatDiscussionGuide(empty, TAROT_DECK, SPREAD_POSITIONS)).toBe('');
  });
});
