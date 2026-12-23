import { describe, expect, it } from 'vitest';
import {
  ALL_CARDS,
  TAROT_DECK,
  WRITERS_DECK,
  getAlbumCardsForFilter,
} from '../../src/data/deck';
import { filterAlbumCards, stepAlbumCardId } from '../../src/domain/album';

describe('Album Domain Logic — Multi-Deck Filtering & Cyclic Stepping', () => {
  it('returns all 22 Classic cards in canonical ascending arcanaNumber order when query is empty or whitespace', () => {
    const shuffledInput = [...TAROT_DECK].reverse();
    const result = filterAlbumCards(shuffledInput, '   ', 'it');

    expect(result).toHaveLength(22);
    expect(result[0]?.id).toBe('classic-00-fool');
    expect(result[21]?.id).toBe('classic-21-world');
    expect(result.map((c) => c.arcanaNumber)).toEqual(
      Array.from({ length: 22 }, (_, i) => i),
    );
  });

  it('preserves catalog deck order then ascending arcanaNumber when viewing all decks together', () => {
    const shuffledAll = [...ALL_CARDS].reverse();
    const result = filterAlbumCards(shuffledAll, '', 'it');

    expect(result).toHaveLength(45);
    expect(result[0]?.id).toBe('classic-00-fool');
    expect(result[21]?.id).toBe('classic-21-world');
    expect(result[22]?.id).toBe('writers-00-cervantes');
    expect(result[44]?.id).toBe('writers-22-tolkien');

    expect(getAlbumCardsForFilter('classic')).toHaveLength(22);
    expect(getAlbumCardsForFilter('writers')).toHaveLength(23);
    expect(getAlbumCardsForFilter('all')).toHaveLength(45);
  });

  it('matches cards case- and diacritic-insensitively by localized title, author name, Roman numeral, arcana number, and keywords', () => {
    // Classic Italian title match
    const matto = filterAlbumCards(TAROT_DECK, 'matto', 'it');
    expect(matto.map((c) => c.id)).toEqual(['classic-00-fool']);

    // Classic English title match
    const hermit = filterAlbumCards(TAROT_DECK, 'HERMIT', 'en');
    expect(hermit.map((c) => c.id)).toEqual(['classic-09-hermit']);

    // Famous Writers author match with diacritic tolerance
    const marquez = filterAlbumCards(WRITERS_DECK, 'garcia marquez', 'it');
    expect(marquez.map((c) => c.id)).toEqual(['writers-10-marquez']);

    // Famous Writers localized title match (Omero vs Homer)
    expect(filterAlbumCards(WRITERS_DECK, 'omero', 'it').map((c) => c.id)).toEqual([
      'writers-07-homer',
    ]);
    expect(filterAlbumCards(WRITERS_DECK, 'homer', 'en').map((c) => c.id)).toEqual([
      'writers-07-homer',
    ]);

    // Roman numeral match across All decks returns both IX cards
    const allIx = filterAlbumCards(ALL_CARDS, 'ix', 'it');
    expect(allIx.some((c) => c.id === 'classic-09-hermit')).toBe(true);
    expect(allIx.some((c) => c.id === 'writers-09-woolf')).toBe(true);

    // Numeric arcana match within Classic
    const arcana19 = filterAlbumCards(TAROT_DECK, '19', 'it');
    expect(arcana19.map((c) => c.id)).toEqual(['classic-19-sun']);

    // Localized literary keyword match
    const keywordIt = filterAlbumCards(TAROT_DECK, 'sottotesto', 'it');
    expect(keywordIt.map((c) => c.id)).toEqual(['classic-02-high-priestess']);

    const keywordEn = filterAlbumCards(WRITERS_DECK, 'labyrinth', 'en');
    expect(keywordEn.map((c) => c.id)).toEqual(['writers-01-borges']);
  });

  it('returns an empty list when no card matches the query within the active deck filter', () => {
    expect(filterAlbumCards(TAROT_DECK, 'calvino', 'it')).toEqual([]);
    expect(filterAlbumCards(WRITERS_DECK, 'zzzz-nonexistent-card', 'it')).toEqual([]);
  });

  it('steps cyclically forward and backward and returns null for <2 cards or missing id', () => {
    const subset = TAROT_DECK.slice(0, 3);
    expect(stepAlbumCardId(subset, 'classic-00-fool', 1)).toBe('classic-01-magician');
    expect(stepAlbumCardId(subset, 'classic-02-high-priestess', 1)).toBe(
      'classic-00-fool',
    );
    expect(stepAlbumCardId(subset, 'classic-00-fool', -1)).toBe(
      'classic-02-high-priestess',
    );

    expect(stepAlbumCardId(TAROT_DECK.slice(0, 1), 'classic-00-fool', 1)).toBeNull();
    expect(stepAlbumCardId(subset, 'classic-19-sun', 1)).toBeNull();
  });
});
