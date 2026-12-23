import { describe, expect, it } from 'vitest';
import {
  STORAGE_KEY,
  loadReadingSession,
  saveReadingSession,
} from '../../src/storage/session-storage';

function createMemoryStorage(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    dump: () => store.get(STORAGE_KEY) ?? null,
  };
}

describe('Defensive Session Storage — Multi-Deck & Legacy Classic Migration', () => {
  it('defaults to Classic deck, Italian, empty spread, face-up mode, and full motion when storage is empty', () => {
    const storage = createMemoryStorage();
    expect(loadReadingSession(storage)).toEqual({
      deckId: 'classic',
      locale: 'it',
      drawnCardIds: [],
      modifiers: [],
      revealed: [],
      dealFaceDown: false,
      reduceMotion: false,
    });
  });

  it('saves and restores a valid PersistedReadingV1 payload including deckId, modifiers, revealed flags, dealFaceDown, and reduceMotion', () => {
    const storage = createMemoryStorage();
    const ok = saveReadingSession(
      {
        deckId: 'writers',
        locale: 'en',
        dealFaceDown: true,
        reduceMotion: true,
        drawn: [
          {
            position: 1,
            cardId: 'writers-09-woolf',
            modifierId: null,
            revealed: false,
          },
          {
            position: 2,
            cardId: 'writers-16-poe',
            modifierId: 'turning-point',
            revealed: true,
          },
        ],
      },
      storage,
    );

    expect(ok).toBe(true);
    expect(loadReadingSession(storage)).toEqual({
      deckId: 'writers',
      locale: 'en',
      drawnCardIds: ['writers-09-woolf', 'writers-16-poe'],
      modifiers: [null, 'turning-point'],
      revealed: [false, true],
      dealFaceDown: true,
      reduceMotion: true,
    });
  });

  it('migrates legacy PersistedReadingV1 payloads with unprefixed Classic IDs and no deckId safely', () => {
    const legacyRaw = JSON.stringify({
      version: 1,
      locale: 'it',
      drawnCardIds: ['00-fool', '19-sun'],
      modifiers: ['setting', null],
    });
    const storage = createMemoryStorage({ [STORAGE_KEY]: legacyRaw });

    expect(loadReadingSession(storage)).toEqual({
      deckId: 'classic',
      locale: 'it',
      drawnCardIds: ['classic-00-fool', 'classic-19-sun'],
      modifiers: ['setting', null],
      revealed: [true, true],
      dealFaceDown: false,
      reduceMotion: false,
    });
  });

  it('recovers silently from corrupted JSON, wrong version, unknown deckId, cross-deck cards, duplicates, unknown IDs, >5 cards, or invalid modifiers', () => {
    const cases: Array<
      [
        string,
        {
          deckId: 'classic' | 'writers';
          locale: 'it' | 'en';
          drawnCardIds: string[];
          modifiers: (string | null)[];
          revealed: boolean[];
          dealFaceDown: boolean;
          reduceMotion: boolean;
        },
      ]
    > = [
      [
        '{not-valid-json',
        {
          deckId: 'classic',
          locale: 'it',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({ version: 2, locale: 'en', drawnCardIds: ['classic-00-fool'] }),
        {
          deckId: 'classic',
          locale: 'it',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          deckId: 'unknown-deck',
          locale: 'en',
          drawnCardIds: ['classic-00-fool'],
        }),
        {
          deckId: 'classic',
          locale: 'en',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          deckId: 'writers',
          locale: 'it',
          drawnCardIds: ['classic-00-fool', 'writers-00-cervantes'],
        }),
        {
          deckId: 'writers',
          locale: 'it',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'en',
          drawnCardIds: ['classic-00-fool', 'classic-00-fool'],
        }),
        {
          deckId: 'classic',
          locale: 'en',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'it',
          drawnCardIds: ['classic-00-fool', '99-unknown'],
        }),
        {
          deckId: 'classic',
          locale: 'it',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'en',
          drawnCardIds: [
            'classic-00-fool',
            'classic-01-magician',
            'classic-02-high-priestess',
            'classic-03-empress',
            'classic-04-emperor',
            'classic-05-hierophant',
          ],
        }),
        {
          deckId: 'classic',
          locale: 'en',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'fr',
          drawnCardIds: ['09-hermit'],
        }),
        {
          deckId: 'classic',
          locale: 'it',
          drawnCardIds: ['classic-09-hermit'],
          modifiers: [null],
          revealed: [true],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'it',
          drawnCardIds: ['09-hermit', '16-tower'],
          modifiers: ['bogus-modifier', 'tension'],
          revealed: [false, 'invalid'],
          dealFaceDown: 'yes',
          reduceMotion: 'always',
        }),
        {
          deckId: 'classic',
          locale: 'it',
          drawnCardIds: ['classic-09-hermit', 'classic-16-tower'],
          modifiers: [null, 'tension'],
          revealed: [false, true],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
    ];

    for (const [raw, expected] of cases) {
      const storage = createMemoryStorage({ [STORAGE_KEY]: raw });
      expect(loadReadingSession(storage)).toEqual(expected);
    }
  });

  it('handles storage access exceptions without throwing', () => {
    const brokenStorage = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };

    expect(loadReadingSession(brokenStorage)).toEqual({
      deckId: 'classic',
      locale: 'it',
      drawnCardIds: [],
      modifiers: [],
      revealed: [],
      dealFaceDown: false,
      reduceMotion: false,
    });
    expect(
      saveReadingSession(
        {
          deckId: 'classic',
          locale: 'it',
          drawn: [
            { position: 1, cardId: 'classic-00-fool', modifierId: null, revealed: true },
          ],
        },
        brokenStorage,
      ),
    ).toBe(false);
  });
});
