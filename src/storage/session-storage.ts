import { MAX_SPREAD_CARDS } from '../domain/reading';
import { CARD_IDS, MODIFIER_IDS } from '../domain/types';
import type {
  CardId,
  Locale,
  ModifierId,
  PersistedReadingV1,
  ReadingState,
} from '../domain/types';

export const STORAGE_KEY = 'bookclub-tarot:reading:v1';

export interface RestoredSession {
  readonly locale: Locale;
  readonly drawnCardIds: CardId[];
  readonly modifiers: (ModifierId | null)[];
  readonly revealed: boolean[];
  readonly dealFaceDown: boolean;
  readonly reduceMotion: boolean;
}

const VALID_CARD_IDS = new Set<string>(CARD_IDS);
const VALID_MODIFIER_IDS = new Set<string>(MODIFIER_IDS);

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

function parseModifiers(value: unknown, expectedLength: number): (ModifierId | null)[] {
  if (!Array.isArray(value) || expectedLength === 0) {
    return Array.from({ length: expectedLength }, () => null);
  }

  return Array.from({ length: expectedLength }, (_, idx) => {
    const entry = value[idx];
    if (typeof entry === 'string' && VALID_MODIFIER_IDS.has(entry)) {
      return entry as ModifierId;
    }
    return null;
  });
}

function parseRevealed(value: unknown, expectedLength: number): boolean[] {
  if (!Array.isArray(value) || expectedLength === 0) {
    return Array.from({ length: expectedLength }, () => true);
  }

  return Array.from({ length: expectedLength }, (_, idx) => value[idx] !== false);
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
  const fallback: RestoredSession = {
    locale: 'it',
    drawnCardIds: [],
    modifiers: [],
    revealed: [],
    dealFaceDown: false,
    reduceMotion: false,
  };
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
    const modifiers = parseModifiers(record.modifiers, drawnCardIds.length);
    const revealed = parseRevealed(record.revealed, drawnCardIds.length);
    const dealFaceDown = record.dealFaceDown === true;
    const reduceMotion = record.reduceMotion === true;

    return { locale, drawnCardIds, modifiers, revealed, dealFaceDown, reduceMotion };
  } catch {
    return fallback;
  }
}

export interface SaveReadingSessionInput {
  readonly locale: ReadingState['locale'];
  readonly drawn: readonly {
    readonly position?: number;
    readonly cardId: CardId;
    readonly modifierId: ModifierId | null;
    readonly revealed?: boolean;
  }[];
  readonly dealFaceDown?: boolean;
  readonly reduceMotion?: boolean;
}

export function saveReadingSession(
  state: SaveReadingSessionInput,
  storage: Pick<Storage, 'setItem'> | undefined = getDefaultStorage(),
): boolean {
  if (!storage) {
    return false;
  }

  const payload: PersistedReadingV1 = {
    version: 1,
    locale: state.locale,
    drawnCardIds: state.drawn.map((slot) => slot.cardId),
    modifiers: state.drawn.map((slot) => slot.modifierId),
    revealed: state.drawn.map((slot) => slot.revealed !== false),
    dealFaceDown: state.dealFaceDown === true,
    reduceMotion: state.reduceMotion === true,
  };

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}
