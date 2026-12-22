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

describe('Defensive Session Storage (FR-013, FR-015, FR-017)', () => {
  it('defaults to Italian, empty spread, face-up mode, and full motion when storage is empty', () => {
    const storage = createMemoryStorage();
    expect(loadReadingSession(storage)).toEqual({
      locale: 'it',
      drawnCardIds: [],
      modifiers: [],
      revealed: [],
      dealFaceDown: false,
      reduceMotion: false,
    });
  });

  it('saves and restores a valid PersistedReadingV1 payload including modifiers, revealed flags, dealFaceDown, and reduceMotion', () => {
    const storage = createMemoryStorage();
    const ok = saveReadingSession(
      {
        locale: 'en',
        dealFaceDown: true,
        reduceMotion: true,
        drawn: [
          { position: 1, cardId: '09-hermit', modifierId: null, revealed: false },
          {
            position: 2,
            cardId: '16-tower',
            modifierId: 'turning-point',
            revealed: true,
          },
        ],
      },
      storage,
    );

    expect(ok).toBe(true);
    expect(loadReadingSession(storage)).toEqual({
      locale: 'en',
      drawnCardIds: ['09-hermit', '16-tower'],
      modifiers: [null, 'turning-point'],
      revealed: [false, true],
      dealFaceDown: true,
      reduceMotion: true,
    });
  });

  it('loads legacy PersistedReadingV1 payloads without revealed, dealFaceDown, or reduceMotion safely', () => {
    const legacyRaw = JSON.stringify({
      version: 1,
      locale: 'it',
      drawnCardIds: ['00-fool', '19-sun'],
      modifiers: ['setting', null],
    });
    const storage = createMemoryStorage({ [STORAGE_KEY]: legacyRaw });

    expect(loadReadingSession(storage)).toEqual({
      locale: 'it',
      drawnCardIds: ['00-fool', '19-sun'],
      modifiers: ['setting', null],
      revealed: [true, true],
      dealFaceDown: false,
      reduceMotion: false,
    });
  });

  it('recovers silently from corrupted JSON, wrong version, duplicates, unknown IDs, >5 cards, or invalid modifiers', () => {
    const cases: Array<
      [
        string,
        {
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
          locale: 'it',
          drawnCardIds: [],
          modifiers: [],
          revealed: [],
          dealFaceDown: false,
          reduceMotion: false,
        },
      ],
      [
        JSON.stringify({ version: 2, locale: 'en', drawnCardIds: ['00-fool'] }),
        {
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
          drawnCardIds: ['00-fool', '00-fool'],
        }),
        {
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
          drawnCardIds: ['00-fool', '99-unknown'],
        }),
        {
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
            '00-fool',
            '01-magician',
            '02-high-priestess',
            '03-empress',
            '04-emperor',
            '05-hierophant',
          ],
        }),
        {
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
          locale: 'it',
          drawnCardIds: ['09-hermit'],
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
          locale: 'it',
          drawnCardIds: ['09-hermit', '16-tower'],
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
          locale: 'it',
          drawn: [{ position: 1, cardId: '00-fool', modifierId: null, revealed: true }],
        },
        brokenStorage,
      ),
    ).toBe(false);
  });
});
