import { MAX_SPREAD_CARDS } from './reading';
import type { RestoredReadingInput } from './reading';
import { CARD_IDS } from './types';
import type { CardId, Locale, ModifierId, ReadingState } from './types';

export const SHARE_HASH_PREFIX = '#r=';
export const SHARE_FORMAT_VERSION = '1';

export type ShareDecodeResult =
  | { readonly kind: 'none' }
  | { readonly kind: 'ok'; readonly payload: RestoredReadingInput }
  | {
      readonly kind: 'partial';
      readonly payload: RestoredReadingInput;
      readonly reason: string;
    }
  | { readonly kind: 'invalid'; readonly reason: string };

const CARD_BY_NUM: ReadonlyMap<string, CardId> = new Map(
  CARD_IDS.map((id) => [id.slice(0, 2), id]),
);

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

const SLOT_TOKEN_RE = /^(\d{2})(h)?(?::([a-z-]+))?$/;

/**
 * Encode the active reading (locale, ordered drawn cards, modifiers, and
 * concealed/revealed state) into a compact, deterministic URL hash fragment.
 */
export function encodeShareHash(state: Pick<ReadingState, 'locale' | 'drawn'>): string {
  if (state.drawn.length === 0) {
    return '';
  }

  const tokens = state.drawn.slice(0, MAX_SPREAD_CARDS).map((slot) => {
    const num = slot.cardId.slice(0, 2);
    const hiddenFlag = slot.revealed ? '' : 'h';
    const modSuffix = slot.modifierId ? `:${MODIFIER_TO_CODE[slot.modifierId]}` : '';
    return `${num}${hiddenFlag}${modSuffix}`;
  });

  return `${SHARE_HASH_PREFIX}${SHARE_FORMAT_VERSION}.${state.locale}.${tokens.join(',')}`;
}

/**
 * Build a complete shareable URL by replacing any existing hash fragment on `baseHref`.
 */
export function buildShareUrl(
  baseHref: string,
  state: Pick<ReadingState, 'locale' | 'drawn'>,
): string {
  const cleanBase = baseHref.split('#')[0] ?? baseHref;
  const hash = encodeShareHash(state);
  return hash ? `${cleanBase}${hash}` : cleanBase;
}

/**
 * Strictly decode and validate an incoming shareable URL hash fragment.
 * Never throws on arbitrary input; returns `none`, `ok`, `partial`, or `invalid`.
 */
export function decodeShareHash(rawHash: string): ShareDecodeResult {
  const trimmed = rawHash.trim();
  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;

  if (!withoutHash.startsWith('r=')) {
    return { kind: 'none' };
  }

  const encoded = withoutHash.slice(2);
  const parts = encoded.split('.');
  if (parts.length !== 3) {
    return { kind: 'invalid', reason: 'malformed-format' };
  }

  const [version, rawLocale, rawSlots] = parts;
  if (version !== SHARE_FORMAT_VERSION) {
    return { kind: 'invalid', reason: 'unsupported-version' };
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

    const cardNum = match[1];
    const hiddenFlag = match[2];
    const rawMod = match[3];

    const cardId = cardNum ? CARD_BY_NUM.get(cardNum) : undefined;
    if (!cardId) {
      reasons.push('unknown-card');
      continue;
    }

    if (seen.has(cardId)) {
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

    seen.add(cardId);
    drawnCardIds.push(cardId);
    modifiers.push(modifierId);
    revealed.push(hiddenFlag !== 'h');
  }

  if (drawnCardIds.length === 0) {
    return { kind: 'invalid', reason: reasons[0] ?? 'no-valid-cards' };
  }

  const payload: RestoredReadingInput = {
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
