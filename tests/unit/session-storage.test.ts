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

describe('Defensive Session Storage (FR-013, FR-015)', () => {
  it('defaults to Italian and empty spread when storage is empty', () => {
    const storage = createMemoryStorage();
    expect(loadReadingSession(storage)).toEqual({
      locale: 'it',
      drawnCardIds: [],
    });
  });

  it('saves and restores a valid PersistedReadingV1 payload', () => {
    const storage = createMemoryStorage();
    const ok = saveReadingSession(
      {
        locale: 'en',
        drawn: [
          { position: 1, cardId: '09-hermit' },
          { position: 2, cardId: '16-tower' },
        ],
      },
      storage,
    );

    expect(ok).toBe(true);
    expect(loadReadingSession(storage)).toEqual({
      locale: 'en',
      drawnCardIds: ['09-hermit', '16-tower'],
    });
  });

  it('recovers silently from corrupted JSON, wrong version, duplicates, unknown IDs, or >5 cards', () => {
    const cases: Array<[string, { locale: 'it' | 'en'; drawnCardIds: string[] }]> = [
      ['{not-valid-json', { locale: 'it', drawnCardIds: [] }],
      [
        JSON.stringify({ version: 2, locale: 'en', drawnCardIds: ['00-fool'] }),
        { locale: 'it', drawnCardIds: [] },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'en',
          drawnCardIds: ['00-fool', '00-fool'],
        }),
        { locale: 'en', drawnCardIds: [] },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'it',
          drawnCardIds: ['00-fool', '99-unknown'],
        }),
        { locale: 'it', drawnCardIds: [] },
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
        { locale: 'en', drawnCardIds: [] },
      ],
      [
        JSON.stringify({
          version: 1,
          locale: 'fr',
          drawnCardIds: ['09-hermit'],
        }),
        { locale: 'it', drawnCardIds: ['09-hermit'] },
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
    });
    expect(
      saveReadingSession(
        { locale: 'it', drawn: [{ position: 1, cardId: '00-fool' }] },
        brokenStorage,
      ),
    ).toBe(false);
  });
});
