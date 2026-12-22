import { describe, expect, it } from 'vitest';
import { TAROT_DECK } from '../../src/data/deck';
import { filterAlbumCards, stepAlbumCardId } from '../../src/domain/album';

describe('Album Domain Logic — Filtering & Cyclic Stepping', () => {
  it('returns all 22 Major Arcana in canonical ascending arcanaNumber order when query is empty or whitespace', () => {
    const shuffledInput = [...TAROT_DECK].reverse();
    const result = filterAlbumCards(shuffledInput, '   ', 'it');

    expect(result).toHaveLength(22);
    expect(result[0]?.id).toBe('00-fool');
    expect(result[21]?.id).toBe('21-world');
    expect(result.map((c) => c.arcanaNumber)).toEqual(
      Array.from({ length: 22 }, (_, i) => i),
    );
  });

  it('matches cards case- and diacritic-insensitively by localized title, Roman numeral, arcana number, and keywords', () => {
    // Italian title match
    const matto = filterAlbumCards(TAROT_DECK, 'matto', 'it');
    expect(matto.map((c) => c.id)).toEqual(['00-fool']);

    // English title match
    const hermit = filterAlbumCards(TAROT_DECK, 'HERMIT', 'en');
    expect(hermit.map((c) => c.id)).toEqual(['09-hermit']);

    // Roman numeral match
    const numeralIx = filterAlbumCards(TAROT_DECK, 'ix', 'it');
    expect(numeralIx.some((c) => c.id === '09-hermit')).toBe(true);

    // Numeric arcana match
    const arcana19 = filterAlbumCards(TAROT_DECK, '19', 'it');
    expect(arcana19.map((c) => c.id)).toEqual(['19-sun']);

    // Localized literary keyword match (with diacritic tolerance)
    const keywordIt = filterAlbumCards(TAROT_DECK, 'sottotesto', 'it');
    expect(keywordIt.map((c) => c.id)).toEqual(['02-high-priestess']);

    const keywordEn = filterAlbumCards(TAROT_DECK, 'recklessness', 'en');
    expect(keywordEn.map((c) => c.id)).toEqual(['00-fool']);
  });

  it('returns an empty list when no Arcana matches the query', () => {
    expect(filterAlbumCards(TAROT_DECK, 'zzzz-nonexistent-card', 'it')).toEqual([]);
  });

  it('steps cyclically forward and backward and returns null for <2 cards or missing id', () => {
    const subset = TAROT_DECK.slice(0, 3);
    expect(stepAlbumCardId(subset, '00-fool', 1)).toBe('01-magician');
    expect(stepAlbumCardId(subset, '02-high-priestess', 1)).toBe('00-fool');
    expect(stepAlbumCardId(subset, '00-fool', -1)).toBe('02-high-priestess');

    expect(stepAlbumCardId(TAROT_DECK.slice(0, 1), '00-fool', 1)).toBeNull();
    expect(stepAlbumCardId(subset, '19-sun', 1)).toBeNull();
  });
});
