import { MAX_SPREAD_CARDS } from '../domain/reading';
import { CARD_IDS } from '../domain/types';
import type { CardId, Locale, PersistedReadingV1, ReadingState } from '../domain/types';

export const STORAGE_KEY = 'bookclub-tarot:reading:v1';

export interface RestoredSession {
  readonly locale: Locale;
  readonly drawnCardIds: CardId[];
}

const VALID_CARD_IDS = new Set<string>(CARD_IDS);

function isLocale(value: unknown): value is Locale {
  return value === 'it' || value === 'en';
}

function parseDrawnCardIds(value: unknown): CardId[] {
  if (!Array.isArray(value) || value.length > MAX_SPREAD_CARDS) {
    return [];
  }

  const seen = new Set<string>();
  const valid: CardId[] = [];
  for (const entry of value) {
    if (typeof entry !== 'string' || !VALID_CARD_IDS.has(entry) || seen.has(entry)) {
      return [];
    }
    seen.add(entry);
    valid.push(entry as CardId);
  }
  return valid;
}

function getDefaultStorage(): Storage | undefined {
  try {
    return typeof window !== 'undefined' ? window.localStorage : undefined;
  } catch {
    return undefined;
  }
}

export function loadReadingSession(
  storage: Pick<Storage, 'getItem'> | undefined = getDefaultStorage(),
): RestoredSession {
  const fallback: RestoredSession = { locale: 'it', drawnCardIds: [] };
  if (!storage) {
    return fallback;
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return fallback;
    }

    const record = parsed as Record<string, unknown>;
    if (record.version !== 1) {
      return fallback;
    }

    const locale: Locale = isLocale(record.locale) ? record.locale : 'it';
    const drawnCardIds = parseDrawnCardIds(record.drawnCardIds);

    return { locale, drawnCardIds };
  } catch {
    return fallback;
  }
}

export function saveReadingSession(
  state: Pick<ReadingState, 'locale' | 'drawn'>,
  storage: Pick<Storage, 'setItem'> | undefined = getDefaultStorage(),
): boolean {
  if (!storage) {
    return false;
  }

  const payload: PersistedReadingV1 = {
    version: 1,
    locale: state.locale,
    drawnCardIds: state.drawn.map((slot) => slot.cardId),
  };

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}
