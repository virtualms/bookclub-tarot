import {
  ALL_DECKS_ID,
  DEFAULT_DECK_ID,
  getCardById,
  getDeckById,
  getDeckByPrefix,
} from '../data/decks';
import { MAX_SPREAD_CARDS } from './reading';
import type { RestoredReadingInput } from './reading';
import type {
  CardId,
  DeckId,
  Locale,
  ModifierId,
  ReadingDeckId,
  ReadingState,
} from './types';

export const SHARE_HASH_PREFIX = '#r=';
export const SHARE_FORMAT_VERSION = '1';
export const SHARE_ALL_DECKS_FLAG = 'a';

export type ShareDecodeResult =
  | { readonly kind: 'none' }
  | { readonly kind: 'ok'; readonly payload: RestoredReadingInput }
  | {
      readonly kind: 'partial';
      readonly payload: RestoredReadingInput;
      readonly reason: string;
    }
  | { readonly kind: 'invalid'; readonly reason: string };

const MODIFIER_TO_CODE: Readonly<Record<ModifierId, string>> = {
  setting: 's',
  character: 'c',
  'turning-point': 't',
  tension: 'n',
  resonance: 'r',
};

const CODE_TO_MODIFIER: Readonly<Record<string, ModifierId>> = {
  s: 'setting',
  c: 'character',
  t: 'turning-point',
  n: 'tension',
  r: 'resonance',
  setting: 'setting',
  character: 'character',
  'turning-point': 'turning-point',
  tension: 'tension',
  resonance: 'resonance',
};

/**
 * Matches either a deck-prefixed token (`c00`, `w14h:t`) or a legacy bare-numeric
 * Classic token (`00`, `09h`, `19:r`) for 100% backward compatibility.
 */
const SLOT_TOKEN_RE = /^([a-z]+)?(\d{2})(h)?(?::([a-z-]+))?$/;

/**
 * Encode the active reading (locale, deck-prefixed ordered drawn cards, modifiers,
 * concealed/revealed state, and optional `.a` flag when drawn under the combined
 * `'all'` deck mode) into a compact, deterministic URL hash fragment.
 */
export function encodeShareHash(
  state: Pick<ReadingState, 'locale' | 'drawn'> & { readonly deckId?: ReadingDeckId },
): string {
  if (state.drawn.length === 0) {
    return '';
  }

  const tokens = state.drawn.slice(0, MAX_SPREAD_CARDS).map((slot) => {
    const card = getCardById(slot.cardId);
    const deck = getDeckById(card.deckId);
    const num = String(card.arcanaNumber).padStart(2, '0');
    const hiddenFlag = slot.revealed ? '' : 'h';
    const modSuffix = slot.modifierId ? `:${MODIFIER_TO_CODE[slot.modifierId]}` : '';
    return `${deck.sharePrefix}${num}${hiddenFlag}${modSuffix}`;
  });

  const modeSuffix = state.deckId === ALL_DECKS_ID ? `.${SHARE_ALL_DECKS_FLAG}` : '';
  return `${SHARE_HASH_PREFIX}${SHARE_FORMAT_VERSION}.${state.locale}.${tokens.join(',')}${modeSuffix}`;
}

/**
 * Build a complete shareable URL by replacing any existing hash fragment on `baseHref`.
 */
export function buildShareUrl(
  baseHref: string,
  state: Pick<ReadingState, 'locale' | 'drawn'> & { readonly deckId?: ReadingDeckId },
): string {
  const cleanBase = baseHref.split('#')[0] ?? baseHref;
  const hash = encodeShareHash(state);
  return hash ? `${cleanBase}${hash}` : cleanBase;
}

/**
 * Strictly decode and validate an incoming shareable URL hash fragment.
 * Supports deck-prefixed tokens (`c00`, `w09h:c`), legacy unprefixed Classic
 * tokens (`00`, `09h:c`), mixed-deck spreads, and the optional `.a` all-decks
 * mode segment. Never throws on arbitrary input.
 */
export function decodeShareHash(rawHash: string): ShareDecodeResult {
  const trimmed = rawHash.trim();
  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;

  if (!withoutHash.startsWith('r=')) {
    return { kind: 'none' };
  }

  const encoded = withoutHash.slice(2);
  const parts = encoded.split('.');
  if (parts.length !== 3 && parts.length !== 4) {
    return { kind: 'invalid', reason: 'malformed-format' };
  }

  const [version, rawLocale, rawSlots, rawModeFlag] = parts;
  if (version !== SHARE_FORMAT_VERSION) {
    return { kind: 'invalid', reason: 'unsupported-version' };
  }

  if (rawModeFlag !== undefined && rawModeFlag !== SHARE_ALL_DECKS_FLAG) {
    return { kind: 'invalid', reason: 'malformed-format' };
  }

  if (!rawSlots) {
    return { kind: 'invalid', reason: 'empty-spread' };
  }

  const reasons: string[] = [];
  let locale: Locale = 'it';
  if (rawLocale === 'it' || rawLocale === 'en') {
    locale = rawLocale;
  } else {
    reasons.push('invalid-locale');
  }

  const tokens = rawSlots.split(',');
  const seen = new Set<CardId>();
  const decksSeen = new Set<DeckId>();
  const drawnCardIds: CardId[] = [];
  const modifiers: (ModifierId | null)[] = [];
  const revealed: boolean[] = [];

  for (const token of tokens) {
    if (drawnCardIds.length >= MAX_SPREAD_CARDS) {
      reasons.push('too-many-cards');
      break;
    }

    const match = SLOT_TOKEN_RE.exec(token);
    if (!match) {
      reasons.push('invalid-slot');
      continue;
    }

    const rawPrefix = match[1];
    const cardNumStr = match[2];
    const hiddenFlag = match[3];
    const rawMod = match[4];

    const deck = rawPrefix ? getDeckByPrefix(rawPrefix) : getDeckById(DEFAULT_DECK_ID);
    if (!deck) {
      reasons.push('unknown-deck');
      continue;
    }

    const arcanaIndex = cardNumStr ? Number.parseInt(cardNumStr, 10) : -1;
    const card = deck.cards[arcanaIndex];
    if (!card || card.arcanaNumber !== arcanaIndex) {
      reasons.push('unknown-card');
      continue;
    }

    if (seen.has(card.id)) {
      reasons.push('duplicate-card');
      continue;
    }

    let modifierId: ModifierId | null = null;
    if (rawMod !== undefined) {
      const resolvedMod = CODE_TO_MODIFIER[rawMod];
      if (resolvedMod) {
        modifierId = resolvedMod;
      } else {
        reasons.push('invalid-modifier');
      }
    }

    seen.add(card.id);
    decksSeen.add(deck.id);
    drawnCardIds.push(card.id);
    modifiers.push(modifierId);
    revealed.push(hiddenFlag !== 'h');
  }

  if (drawnCardIds.length === 0) {
    return { kind: 'invalid', reason: reasons[0] ?? 'no-valid-cards' };
  }

  const resolvedDeckId: ReadingDeckId =
    rawModeFlag === SHARE_ALL_DECKS_FLAG || decksSeen.size > 1
      ? ALL_DECKS_ID
      : (Array.from(decksSeen)[0] ?? DEFAULT_DECK_ID);

  const payload: RestoredReadingInput = {
    deckId: resolvedDeckId,
    locale,
    drawnCardIds,
    modifiers,
    revealed,
    dealFaceDown: false,
  };

  if (reasons.length > 0) {
    return { kind: 'partial', payload, reason: reasons.join(',') };
  }

  return { kind: 'ok', payload };
}
