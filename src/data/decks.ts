import {
  ALL_CARD_IDS,
  CLASSIC_CARD_IDS,
  DECK_IDS,
  DEFAULT_DECK_ID,
  WRITER_CARD_IDS,
} from '../domain/types';
import type {
  AlbumDeckFilter,
  CardId,
  DeckDefinition,
  DeckId,
  DeckPrefix,
  TarotCard,
} from '../domain/types';
import { CARD_BACK_IMAGE_PATH, TAROT_DECK } from './classic-deck';
import { WRITERS_CARD_BACK_IMAGE_PATH, WRITERS_DECK } from './writers-deck';

export { DEFAULT_DECK_ID };

export const CLASSIC_DECK_DEFINITION: DeckDefinition = {
  id: 'classic',
  sharePrefix: 'c',
  assetFolder: 'classic',
  cardBackImagePath: CARD_BACK_IMAGE_PATH,
  deckBackAlt: {
    it: 'Retro del mazzo Classico dei Tarocchi del Book Club con filigrana celeste dorata',
    en: 'Bookclub Tarot Classic deck back adorned with celestial golden filigree',
  },
  name: {
    it: 'Classico',
    en: 'Classic',
  },
  description: {
    it: 'I 22 Arcani Maggiori tradizionali in chiave letteraria.',
    en: 'The 22 traditional Major Arcana reimagined for literary discussion.',
  },
  cards: TAROT_DECK,
};

export const WRITERS_DECK_DEFINITION: DeckDefinition = {
  id: 'writers',
  sharePrefix: 'w',
  assetFolder: 'writers',
  cardBackImagePath: WRITERS_CARD_BACK_IMAGE_PATH,
  deckBackAlt: {
    it: 'Retro del mazzo Scrittori famosi con pennino dorato, libro celeste e filigrana Art Nouveau',
    en: 'Famous Writers deck back adorned with a golden nib, celestial book, and Art Nouveau filigree',
  },
  name: {
    it: 'Scrittori famosi',
    en: 'Famous Writers',
  },
  description: {
    it: '23 grandi autrici e autori della letteratura mondiale come arcani per il Book Club.',
    en: '23 iconic world authors reimagined as tarot prompts for book clubs.',
  },
  cards: WRITERS_DECK,
};

export const DECK_CATALOG: readonly DeckDefinition[] = [
  CLASSIC_DECK_DEFINITION,
  WRITERS_DECK_DEFINITION,
] as const;

export const ALL_CARDS: readonly TarotCard[] = DECK_CATALOG.flatMap((deck) => deck.cards);

const DECK_ID_SET = new Set<string>(DECK_IDS);

const DECK_BY_ID: Readonly<Record<DeckId, DeckDefinition>> = {
  classic: CLASSIC_DECK_DEFINITION,
  writers: WRITERS_DECK_DEFINITION,
};

const DECK_BY_PREFIX: Readonly<Record<DeckPrefix, DeckDefinition>> = {
  c: CLASSIC_DECK_DEFINITION,
  w: WRITERS_DECK_DEFINITION,
};

const DECK_CARD_IDS: Readonly<Record<DeckId, readonly CardId[]>> = {
  classic: CLASSIC_CARD_IDS,
  writers: WRITER_CARD_IDS,
};

const ALL_CARDS_BY_ID: Readonly<Record<CardId, TarotCard>> = Object.fromEntries(
  ALL_CARDS.map((card) => [card.id, card]),
) as Record<CardId, TarotCard>;

const VALID_CARD_ID_SET = new Set<string>(ALL_CARD_IDS);

const LEGACY_CLASSIC_ID_MAP: ReadonlyMap<string, CardId> = new Map(
  CLASSIC_CARD_IDS.map((id) => [id.replace(/^classic-/, ''), id]),
);

export function isDeckId(value: unknown): value is DeckId {
  return typeof value === 'string' && DECK_ID_SET.has(value);
}

export function getDeckById(deckId: DeckId): DeckDefinition {
  return DECK_BY_ID[deckId];
}

export function getDeckByPrefix(prefix: string): DeckDefinition | undefined {
  return (DECK_BY_PREFIX as Readonly<Record<string, DeckDefinition | undefined>>)[prefix];
}

export function getDeckCardIds(deckId: DeckId): readonly CardId[] {
  return DECK_CARD_IDS[deckId];
}

export function getCardById(id: CardId): TarotCard {
  return ALL_CARDS_BY_ID[id];
}

/**
 * Normalize either a canonical deck-prefixed CardId (`classic-00-fool`, `writers-00-cervantes`)
 * or a legacy unprefixed Classic ID (`00-fool`) into a canonical `CardId`.
 * Returns `null` for unrecognized strings.
 */
export function normalizeCardId(raw: string): CardId | null {
  if (VALID_CARD_ID_SET.has(raw)) {
    return raw as CardId;
  }
  return LEGACY_CLASSIC_ID_MAP.get(raw) ?? null;
}

/**
 * Return the ordered cards corresponding to an Album deck filter:
 * the cards of a single deck, or all cards across every deck in catalog-then-arcana order for `'all'`.
 */
export function getAlbumCardsForFilter(filter: AlbumDeckFilter): readonly TarotCard[] {
  if (filter === 'all') {
    return ALL_CARDS;
  }
  return getDeckById(filter).cards;
}
