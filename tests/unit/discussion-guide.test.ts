import { describe, expect, it } from 'vitest';
import { TAROT_DECK, getCardById } from '../../src/data/deck';
import { NARRATIVE_MODIFIERS } from '../../src/data/positions';
import { formatDiscussionGuide } from '../../src/domain/discussion-guide';
import { createInitialReadingState } from '../../src/domain/reading';

describe('Bilingual Discussion Guide Formatter (FR-014, FR-015)', () => {
  it('formats a clean Italian discussion guide omitting modifiers by default and including active ones', () => {
    const state = createInitialReadingState({
      locale: 'it',
      drawnCardIds: ['09-hermit', '16-tower'],
      modifiers: [null, 'turning-point'],
    });
    const output = formatDiscussionGuide(state, TAROT_DECK, NARRATIVE_MODIFIERS);
    const hermit = getCardById('09-hermit');
    const tower = getCardById('16-tower');

    expect(output).toContain(
      '✦ Tarocchi del Book Club — Guida alla Discussione (2/5 carte) ✦',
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

  it('formats a clean English discussion guide with active modifiers when locale is en', () => {
    const state = createInitialReadingState({
      locale: 'en',
      drawnCardIds: ['09-hermit'],
      modifiers: ['setting'],
    });
    const output = formatDiscussionGuide(state, TAROT_DECK, NARRATIVE_MODIFIERS);
    const hermit = getCardById('09-hermit');

    expect(output).toContain('✦ Bookclub Tarot — Discussion Guide (1/5 cards) ✦');
    expect(output).toContain('1. IX · The Hermit [Modifier: Setting & Atmosphere]');
    expect(output).toContain(`Keywords: ${hermit.keywords.en.join(', ')}`);
    expect(output).toContain(hermit.literaryDescription.en);
    expect(output).toContain('Discussion hints:');
    expect(output).toContain(`  1. ${hermit.discussionHints.en[0]}`);
  });

  it('returns an empty string when no cards are drawn', () => {
    const empty = createInitialReadingState({ locale: 'it', drawnCardIds: [] });
    expect(formatDiscussionGuide(empty, TAROT_DECK, NARRATIVE_MODIFIERS)).toBe('');
  });

  it('never leaks concealed (face-down) cards in the formatted discussion guide (FR-011)', () => {
    const mixed = createInitialReadingState({
      locale: 'it',
      drawnCardIds: ['00-fool', '09-hermit', '16-tower'],
      modifiers: ['setting', 'character', 'turning-point'],
      revealed: [false, true, false],
    });

    const output = formatDiscussionGuide(mixed, TAROT_DECK, NARRATIVE_MODIFIERS);
    const fool = getCardById('00-fool');
    const hermit = getCardById('09-hermit');
    const tower = getCardById('16-tower');

    expect(output).toContain('(1/5 carte)');
    expect(output).toContain(hermit.title.it);
    expect(output).not.toContain(fool.title.it);
    expect(output).not.toContain(tower.title.it);

    const allHidden = createInitialReadingState({
      locale: 'en',
      drawnCardIds: ['00-fool', '16-tower'],
      revealed: [false, false],
    });
    expect(formatDiscussionGuide(allHidden, TAROT_DECK, NARRATIVE_MODIFIERS)).toBe('');
  });
});
