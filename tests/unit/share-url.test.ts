import { describe, expect, it } from 'vitest';
import {
  SHARE_HASH_PREFIX,
  buildShareUrl,
  decodeShareHash,
  encodeShareHash,
} from '../../src/domain/share-url';
import type { DrawnSlot } from '../../src/domain/types';

describe('Shareable Reading URL Codec — Multi-Deck Prefixes & Legacy Classic Compatibility', () => {
  it('returns empty string for empty spreads and none for non-share hashes', () => {
    expect(encodeShareHash({ locale: 'it', drawn: [] })).toBe('');
    expect(
      buildShareUrl('https://example.org/bookclub-tarot/#old', {
        locale: 'it',
        drawn: [],
      }),
    ).toBe('https://example.org/bookclub-tarot/');

    expect(decodeShareHash('')).toEqual({ kind: 'none' });
    expect(decodeShareHash('#section-top')).toEqual({ kind: 'none' });
  });

  it('round-trips a 5-card Classic reading using deck-prefixed tokens with modifiers, concealed cards, and locale', () => {
    const drawn: DrawnSlot[] = [
      { position: 1, cardId: 'classic-00-fool', modifierId: 'setting', revealed: true },
      { position: 2, cardId: 'classic-06-lovers', modifierId: null, revealed: false },
      {
        position: 3,
        cardId: 'classic-13-death',
        modifierId: 'turning-point',
        revealed: true,
      },
      { position: 4, cardId: 'classic-16-tower', modifierId: 'tension', revealed: false },
      {
        position: 5,
        cardId: 'classic-21-world',
        modifierId: 'resonance',
        revealed: true,
      },
    ];

    const hash = encodeShareHash({ locale: 'en', drawn });
    expect(hash).toBe(`${SHARE_HASH_PREFIX}1.en.c00:s,c06h,c13:t,c16h:n,c21:r`);

    const decoded = decodeShareHash(hash);
    expect(decoded).toEqual({
      kind: 'ok',
      payload: {
        deckId: 'classic',
        locale: 'en',
        drawnCardIds: [
          'classic-00-fool',
          'classic-06-lovers',
          'classic-13-death',
          'classic-16-tower',
          'classic-21-world',
        ],
        modifiers: ['setting', null, 'turning-point', 'tension', 'resonance'],
        revealed: [true, false, true, false, true],
        dealFaceDown: false,
      },
    });
  });

  it('round-trips a Famous Writers reading using the w prefix without colliding with Classic IDs', () => {
    const drawn: DrawnSlot[] = [
      {
        position: 1,
        cardId: 'writers-00-cervantes',
        modifierId: 'setting',
        revealed: true,
      },
      { position: 2, cardId: 'writers-09-woolf', modifierId: null, revealed: false },
      {
        position: 3,
        cardId: 'writers-22-tolkien',
        modifierId: 'resonance',
        revealed: true,
      },
    ];

    const hash = encodeShareHash({ locale: 'it', drawn });
    expect(hash).toBe(`${SHARE_HASH_PREFIX}1.it.w00:s,w09h,w22:r`);

    const decoded = decodeShareHash(hash);
    expect(decoded).toEqual({
      kind: 'ok',
      payload: {
        deckId: 'writers',
        locale: 'it',
        drawnCardIds: ['writers-00-cervantes', 'writers-09-woolf', 'writers-22-tolkien'],
        modifiers: ['setting', null, 'resonance'],
        revealed: [true, false, true],
        dealFaceDown: false,
      },
    });
  });

  it('decodes legacy unprefixed Classic share URLs cleanly for 100% backward compatibility', () => {
    const decoded = decodeShareHash('#r=1.it.00:s,09h,19:r');
    expect(decoded).toEqual({
      kind: 'ok',
      payload: {
        deckId: 'classic',
        locale: 'it',
        drawnCardIds: ['classic-00-fool', 'classic-09-hermit', 'classic-19-sun'],
        modifiers: ['setting', null, 'resonance'],
        revealed: [true, false, true],
        dealFaceDown: false,
      },
    });
  });

  it('builds a full share URL stripping any prior hash fragment', () => {
    const url = buildShareUrl('https://bookclub.example/tarot/?utm=chat#r=1.it.00', {
      locale: 'it',
      drawn: [
        {
          position: 1,
          cardId: 'classic-09-hermit',
          modifierId: 'character',
          revealed: true,
        },
      ],
    });
    expect(url).toBe('https://bookclub.example/tarot/?utm=chat#r=1.it.c09:c');
  });

  it('round-trips a mixed-deck "all" spread with .a flag, single-deck-by-chance "all" spread, and infers "all" for 3-part mixed-deck hashes', () => {
    const mixedDrawn: DrawnSlot[] = [
      { position: 1, cardId: 'classic-00-fool', modifierId: 'setting', revealed: true },
      { position: 2, cardId: 'writers-14-calvino', modifierId: null, revealed: false },
      {
        position: 3,
        cardId: 'classic-19-sun',
        modifierId: 'resonance',
        revealed: true,
      },
    ];

    const mixedHash = encodeShareHash({ deckId: 'all', locale: 'it', drawn: mixedDrawn });
    expect(mixedHash).toBe(`${SHARE_HASH_PREFIX}1.it.c00:s,w14h,c19:r.a`);
    expect(decodeShareHash(mixedHash)).toEqual({
      kind: 'ok',
      payload: {
        deckId: 'all',
        locale: 'it',
        drawnCardIds: ['classic-00-fool', 'writers-14-calvino', 'classic-19-sun'],
        modifiers: ['setting', null, 'resonance'],
        revealed: [true, false, true],
        dealFaceDown: false,
      },
    });

    // Single-deck-by-chance spread created in 'all' mode preserves 'all' via .a flag
    const singleByChanceHash = encodeShareHash({
      deckId: 'all',
      locale: 'en',
      drawn: [
        { position: 1, cardId: 'classic-09-hermit', modifierId: null, revealed: true },
      ],
    });
    expect(singleByChanceHash).toBe(`${SHARE_HASH_PREFIX}1.en.c09.a`);
    expect(decodeShareHash(singleByChanceHash)).toEqual({
      kind: 'ok',
      payload: {
        deckId: 'all',
        locale: 'en',
        drawnCardIds: ['classic-09-hermit'],
        modifiers: [null],
        revealed: [true],
        dealFaceDown: false,
      },
    });

    // 3-part mixed-deck hash (without .a) still decodes cleanly as 'all' with zero warning
    expect(decodeShareHash('#r=1.it.c00:s,w14h,c19:r')).toEqual({
      kind: 'ok',
      payload: {
        deckId: 'all',
        locale: 'it',
        drawnCardIds: ['classic-00-fool', 'writers-14-calvino', 'classic-19-sun'],
        modifiers: ['setting', null, 'resonance'],
        revealed: [true, false, true],
        dealFaceDown: false,
      },
    });
  });

  it('recovers partial valid prefixes cleanly across mixed decks while deduplicating, truncating >5 cards, and dropping invalid modifiers', () => {
    const partial = decodeShareHash(
      '#r=1.it.c00:s,c00:t,c99,w01,c09:bogus,c16h:n,c19,c20,c21',
    );
    expect(partial.kind).toBe('partial');
    if (partial.kind === 'partial') {
      expect(partial.payload.deckId).toBe('all');
      expect(partial.payload.locale).toBe('it');
      expect(partial.payload.drawnCardIds).toEqual([
        'classic-00-fool',
        'writers-01-borges',
        'classic-09-hermit',
        'classic-16-tower',
        'classic-19-sun',
      ]);
      expect(partial.payload.modifiers).toEqual(['setting', null, null, 'tension', null]);
      expect(partial.payload.revealed).toEqual([true, true, true, false, true]);
    }

    const badLocale = decodeShareHash('#r=1.fr.02');
    expect(badLocale.kind).toBe('partial');
    if (badLocale.kind === 'partial') {
      expect(badLocale.payload.deckId).toBe('classic');
      expect(badLocale.payload.locale).toBe('it');
      expect(badLocale.payload.drawnCardIds).toEqual(['classic-02-high-priestess']);
    }
  });

  it('returns invalid without throwing on corrupted, unsupported-version, unknown-prefix, invalid 4th segment, or empty share hashes', () => {
    const invalidInputs = [
      '#r=',
      '#r=garbage',
      '#r=2.it.c00',
      '#r=1.it.',
      '#r=1.it.99,xx',
      '#r=1.it.z00,z01',
      '#r=1.it.c00.extra',
      '#r=1.it.c00.a.extra',
      'r=1.en.abc:def',
    ];

    for (const raw of invalidInputs) {
      const result = decodeShareHash(raw);
      expect(result.kind).toBe('invalid');
    }
  });
});
