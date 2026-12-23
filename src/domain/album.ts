import { DECK_IDS } from './types';
import type { CardId, DeckId, Locale, TarotCard } from './types';

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const DECK_ORDER = new Map<DeckId, number>(DECK_IDS.map((id, idx) => [id, idx]));

/**
 * Filter cards for the collector Album view while preserving canonical deck order
 * and ascending `arcanaNumber` order (0 through XXI) within each deck.
 * Matches case- and diacritic-insensitively across localized title, Roman numeral,
 * arcana number, and localized literary keywords.
 */
export function filterAlbumCards(
  deck: readonly TarotCard[],
  query: string,
  locale: Locale,
): readonly TarotCard[] {
  const ordered = [...deck].sort((a, b) => {
    const deckDiff = (DECK_ORDER.get(a.deckId) ?? 0) - (DECK_ORDER.get(b.deckId) ?? 0);
    if (deckDiff !== 0) {
      return deckDiff;
    }
    return a.arcanaNumber - b.arcanaNumber;
  });
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) {
    return ordered;
  }

  return ordered.filter((card) => {
    const title = normalizeSearchText(card.title[locale]);
    const numeral = normalizeSearchText(card.numeral);
    const numberStr = String(card.arcanaNumber);
    const matchesKeyword = card.keywords[locale].some((kw) =>
      normalizeSearchText(kw).includes(normalizedQuery),
    );

    return (
      title.includes(normalizedQuery) ||
      numeral === normalizedQuery ||
      numeral.includes(normalizedQuery) ||
      numberStr === normalizedQuery ||
      matchesKeyword
    );
  });
}

/**
 * Compute the next or previous card identifier cyclically within the active
 * Album card list. Returns `null` when fewer than 2 cards are visible or the
 * current card is not present in the list.
 */
export function stepAlbumCardId(
  cards: readonly TarotCard[],
  currentId: CardId,
  delta: -1 | 1,
): CardId | null {
  if (cards.length < 2) {
    return null;
  }
  const currentIndex = cards.findIndex((card) => card.id === currentId);
  if (currentIndex === -1) {
    return null;
  }
  const nextIndex = (currentIndex + delta + cards.length) % cards.length;
  return cards[nextIndex]?.id ?? null;
}
