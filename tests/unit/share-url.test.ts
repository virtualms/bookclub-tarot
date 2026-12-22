import { describe, expect, it } from 'vitest';
import {
  SHARE_HASH_PREFIX,
  buildShareUrl,
  decodeShareHash,
  encodeShareHash,
} from '../../src/domain/share-url';
import type { DrawnSlot } from '../../src/domain/types';

describe('Shareable Reading URL Codec (FR-001, FR-005, SC-001, SC-002)', () => {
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

  it('round-trips a 5-card reading with mixed modifiers, concealed cards, and both locales', () => {
    const drawn: DrawnSlot[] = [
      { position: 1, cardId: '00-fool', modifierId: 'setting', revealed: true },
      { position: 2, cardId: '06-lovers', modifierId: null, revealed: false },
      { position: 3, cardId: '13-death', modifierId: 'turning-point', revealed: true },
      { position: 4, cardId: '16-tower', modifierId: 'tension', revealed: false },
      { position: 5, cardId: '21-world', modifierId: 'resonance', revealed: true },
    ];

    const hash = encodeShareHash({ locale: 'en', drawn });
    expect(hash).toBe(`${SHARE_HASH_PREFIX}1.en.00:s,06h,13:t,16h:n,21:r`);

    const decoded = decodeShareHash(hash);
    expect(decoded).toEqual({
      kind: 'ok',
      payload: {
        locale: 'en',
        drawnCardIds: ['00-fool', '06-lovers', '13-death', '16-tower', '21-world'],
        modifiers: ['setting', null, 'turning-point', 'tension', 'resonance'],
        revealed: [true, false, true, false, true],
        dealFaceDown: false,
      },
    });
  });

  it('builds a full share URL stripping any prior hash fragment', () => {
    const url = buildShareUrl('https://bookclub.example/tarot/?utm=chat#r=1.it.00', {
      locale: 'it',
      drawn: [
        { position: 1, cardId: '09-hermit', modifierId: 'character', revealed: true },
      ],
    });
    expect(url).toBe('https://bookclub.example/tarot/?utm=chat#r=1.it.09:c');
  });

  it('recovers partial valid prefixes cleanly while deduplicating, truncating >5 cards, and dropping invalid modifiers', () => {
    const partial = decodeShareHash('#r=1.it.00:s,00:t,99,09:bogus,16h:n,19,20,21');
    expect(partial.kind).toBe('partial');
    if (partial.kind === 'partial') {
      expect(partial.payload.locale).toBe('it');
      expect(partial.payload.drawnCardIds).toEqual([
        '00-fool',
        '09-hermit',
        '16-tower',
        '19-sun',
        '20-judgement',
      ]);
      expect(partial.payload.modifiers).toEqual(['setting', null, 'tension', null, null]);
      expect(partial.payload.revealed).toEqual([true, true, false, true, true]);
    }

    const badLocale = decodeShareHash('#r=1.fr.02');
    expect(badLocale.kind).toBe('partial');
    if (badLocale.kind === 'partial') {
      expect(badLocale.payload.locale).toBe('it');
      expect(badLocale.payload.drawnCardIds).toEqual(['02-high-priestess']);
    }
  });

  it('returns invalid without throwing on corrupted, unsupported-version, or empty share hashes', () => {
    const invalidInputs = [
      '#r=',
      '#r=garbage',
      '#r=2.it.00',
      '#r=1.it.',
      '#r=1.it.99,xx',
      '#r=1.it.00.extra',
      'r=1.en.abc:def',
    ];

    for (const raw of invalidInputs) {
      const result = decodeShareHash(raw);
      expect(result.kind).toBe('invalid');
    }
  });
});
