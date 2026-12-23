import { getReadingDeckDisplayName } from '../data/decks';
import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from './reading';
import type { NarrativeModifier, ReadingState, TarotCard } from './types';

export function formatDiscussionGuide(
  state: ReadingState,
  deck: readonly TarotCard[],
  modifiers: readonly NarrativeModifier[],
): string {
  const revealedSlots = state.drawn.filter((slot) => slot.revealed);
  if (revealedSlots.length === 0) {
    return '';
  }

  const { locale } = state;
  const copy = getUiCopy(locale);
  const deckDisplayName = getReadingDeckDisplayName(state.deckId, locale);
  const deckMap = new Map(deck.map((card) => [card.id, card]));
  const modifierMap = new Map(modifiers.map((mod) => [mod.id, mod]));

  const sections: string[] = [
    copy.guideHeader(revealedSlots.length, MAX_SPREAD_CARDS, deckDisplayName),
  ];

  for (const slot of revealedSlots) {
    const card = deckMap.get(slot.cardId);
    if (!card) {
      continue;
    }

    const activeMod = slot.modifierId ? modifierMap.get(slot.modifierId) : undefined;
    const headerLine = activeMod
      ? `${slot.position}. ${card.numeral} · ${card.title[locale]} [${copy.guideModifierLabel}: ${activeMod.label[locale]}]`
      : `${slot.position}. ${card.numeral} · ${card.title[locale]}`;

    const lines: string[] = [headerLine];
    if (activeMod) {
      lines.push(activeMod.cue[locale]);
    }

    lines.push(
      `${copy.guideKeywordsLabel}: ${card.keywords[locale].join(', ')}`,
      card.literaryDescription[locale],
      `${copy.guideHintsLabel}:`,
      ...card.discussionHints[locale].map((hint, idx) => `  ${idx + 1}. ${hint}`),
    );

    sections.push(lines.join('\n'));
  }

  return sections.join('\n\n');
}
