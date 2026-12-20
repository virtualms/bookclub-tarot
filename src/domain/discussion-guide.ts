import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from './reading';
import type { ReadingState, SpreadPosition, TarotCard } from './types';

export function formatDiscussionGuide(
  state: ReadingState,
  deck: readonly TarotCard[],
  positions: readonly SpreadPosition[],
): string {
  if (state.drawn.length === 0) {
    return '';
  }

  const { locale } = state;
  const copy = getUiCopy(locale);
  const deckMap = new Map(deck.map((card) => [card.id, card]));
  const positionMap = new Map(positions.map((pos) => [pos.position, pos]));

  const sections: string[] = [copy.guideHeader(state.drawn.length, MAX_SPREAD_CARDS)];

  for (const slot of state.drawn) {
    const card = deckMap.get(slot.cardId);
    const pos = positionMap.get(slot.position);
    if (!card || !pos) {
      continue;
    }

    const lines: string[] = [
      `${slot.position}. [${pos.label[locale]}] — ${card.numeral} · ${card.title[locale]}`,
      `${copy.guideKeywordsLabel}: ${card.keywords[locale].join(', ')}`,
      card.literaryDescription[locale],
      `${copy.guideHintsLabel}:`,
      ...card.discussionHints[locale].map((hint, idx) => `  ${idx + 1}. ${hint}`),
    ];

    sections.push(lines.join('\n'));
  }

  return sections.join('\n\n');
}
