import type { Locale, LocalizedCopy } from '../domain/types';

export interface UiDictionary {
  readonly appTitle: string;
  readonly appSubtitle: string;
  readonly languageLabel: string;
  readonly deckRegionLabel: string;
  readonly spreadRegionLabel: string;
  readonly drawCardCta: string;
  readonly drawCardAria: string;
  readonly deckStackLabel: string;
  readonly deckLimitReached: string;
  readonly quickDealLabel: string;
  readonly quickDealOption: (count: number) => string;
  readonly quickDealAria: (count: number) => string;
  readonly drawnCounter: (count: number, max: number) => string;
  readonly emptyTableHint: string;
  readonly clickCardCue: string;
  readonly cardAriaLabel: (
    position: number,
    lens: string,
    numeral: string,
    title: string,
  ) => string;
  readonly emptySlotLabel: (position: number) => string;
  readonly newReadingCta: string;
  readonly copyGuideCta: string;
  readonly copySuccessToast: string;
  readonly copyFallbackTitle: string;
  readonly copyFallbackHint: string;
  readonly copyFallbackSelectAll: string;
  readonly closeLabel: string;
  readonly prevCardLabel: string;
  readonly nextCardLabel: string;
  readonly dialogPositionBadge: (current: number, total: number) => string;
  readonly keywordsHeading: string;
  readonly literaryMeaningHeading: string;
  readonly discussionHintsHeading: string;
  readonly deckBackAlt: string;
  readonly guideHeader: (count: number, max: number) => string;
  readonly guideKeywordsLabel: string;
  readonly guideHintsLabel: string;
  readonly footerNote: string;
  readonly announceDrawn: (title: string, count: number, max: number) => string;
  readonly announceDealt: (count: number, max: number) => string;
  readonly announceReset: string;
  readonly announceLimitReached: string;
}

export const UI_COPY: LocalizedCopy<UiDictionary> = {
  it: {
    appTitle: 'Tarocchi del Book Club',
    appSubtitle:
      'Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria del tuo club del libro.',
    languageLabel: 'Seleziona lingua',
    deckRegionLabel: 'Mazzo e controlli di lettura',
    spreadRegionLabel: 'Stesa delle carte pescate',
    drawCardCta: 'Pesca una carta',
    drawCardAria: 'Pesca la prossima carta dal mazzo dei Tarocchi',
    deckStackLabel: 'Mazzo degli Arcani Maggiori',
    deckLimitReached:
      'Stesa completa (5 su 5) — avvia una Nuova Lettura per pescare ancora.',
    quickDealLabel: 'Stesa rapida:',
    quickDealOption: (count) => (count === 1 ? '1 carta' : `${count} carte`),
    quickDealAria: (count) =>
      count === 1
        ? 'Pesca subito 1 carta per iniziare'
        : `Pesca subito una stesa di ${count} carte`,
    drawnCounter: (count, max) =>
      count === 1
        ? `${count} di ${max} carta pescata`
        : `${count} di ${max} carte pescate`,
    emptyTableHint:
      'Tocca il mazzo o scegli una stesa rapida per evocare gli archetipi della tua discussione.',
    clickCardCue: 'Apri spunti',
    cardAriaLabel: (position, lens, numeral, title) =>
      `Carta ${position}, ${lens}: ${numeral} ${title}. Premi per aprire descrizione e spunti di discussione.`,
    emptySlotLabel: (position) => `Slot ${position} in attesa`,
    newReadingCta: 'Nuova Lettura',
    copyGuideCta: 'Copia Guida alla Discussione',
    copySuccessToast: 'Guida copiata negli appunti.',
    copyFallbackTitle: 'Copia manuale della guida',
    copyFallbackHint:
      'L’accesso agli appunti è bloccato dal browser. Seleziona e copia il testo qui sotto (Ctrl+C o Cmd+C).',
    copyFallbackSelectAll: 'Seleziona tutto',
    closeLabel: 'Chiudi',
    prevCardLabel: 'Carta precedente',
    nextCardLabel: 'Carta successiva',
    dialogPositionBadge: (current, total) => `Carta ${current} di ${total}`,
    keywordsHeading: 'Parole chiave letterarie',
    literaryMeaningHeading: 'Chiave di lettura narrativa',
    discussionHintsHeading: 'Spunti per la discussione del Book Club',
    deckBackAlt:
      'Retro del mazzo dei Tarocchi del Book Club con filigrana celeste dorata',
    guideHeader: (count, max) =>
      `✦ Tarocchi del Book Club — Guida alla Discussione (${count}/${max} carte) ✦`,
    guideKeywordsLabel: 'Parole chiave',
    guideHintsLabel: 'Spunti di discussione',
    footerNote:
      '22 Arcani Maggiori per lettori curiosi · Clicca qualsiasi carta pescata per scoprire domande e prospettive sul libro.',
    announceDrawn: (title, count, max) =>
      `Pescata la carta ${title}. ${count} di ${max} carte sul tavolo.`,
    announceDealt: (count, max) =>
      `Stesa completata: ${count} di ${max} carte rivelate sul tavolo.`,
    announceReset: 'Tavolo azzerato e mazzo mescolato per una nuova lettura.',
    announceLimitReached:
      'Hai raggiunto il limite massimo di 5 carte per questa lettura.',
  },
  en: {
    appTitle: 'Bookclub Tarot',
    appSubtitle:
      'Draw up to five Major Arcana cards to spark rich literary conversation in your book club.',
    languageLabel: 'Select language',
    deckRegionLabel: 'Tarot deck and reading controls',
    spreadRegionLabel: 'Drawn tarot card spread',
    drawCardCta: 'Draw a Card',
    drawCardAria: 'Draw the next card from the Tarot deck',
    deckStackLabel: 'Major Arcana Deck',
    deckLimitReached: 'Spread complete (5 of 5) — start a New Reading to draw again.',
    quickDealLabel: 'Quick spread:',
    quickDealOption: (count) => (count === 1 ? '1 card' : `${count} cards`),
    quickDealAria: (count) =>
      count === 1 ? 'Deal 1 card immediately' : `Deal a ${count}-card spread immediately`,
    drawnCounter: (count, max) =>
      count === 1 ? `${count} of ${max} card drawn` : `${count} of ${max} cards drawn`,
    emptyTableHint:
      'Tap the deck or choose a quick spread to reveal archetypes for your book discussion.',
    clickCardCue: 'View hints',
    cardAriaLabel: (position, lens, numeral, title) =>
      `Card ${position}, ${lens}: ${numeral} ${title}. Activate to open description and book discussion hints.`,
    emptySlotLabel: (position) => `Slot ${position} awaiting draw`,
    newReadingCta: 'New Reading',
    copyGuideCta: 'Copy Discussion Guide',
    copySuccessToast: 'Discussion guide copied to clipboard.',
    copyFallbackTitle: 'Copy discussion guide manually',
    copyFallbackHint:
      'Clipboard access is blocked by your browser. Select and copy the formatted guide below (Ctrl+C or Cmd+C).',
    copyFallbackSelectAll: 'Select all',
    closeLabel: 'Close',
    prevCardLabel: 'Previous card',
    nextCardLabel: 'Next card',
    dialogPositionBadge: (current, total) => `Card ${current} of ${total}`,
    keywordsHeading: 'Literary Keywords',
    literaryMeaningHeading: 'Narrative Interpretation',
    discussionHintsHeading: 'Book Club Discussion Hints',
    deckBackAlt: 'Bookclub Tarot deck back adorned with celestial golden filigree',
    guideHeader: (count, max) =>
      `✦ Bookclub Tarot — Discussion Guide (${count}/${max} cards) ✦`,
    guideKeywordsLabel: 'Keywords',
    guideHintsLabel: 'Discussion hints',
    footerNote:
      '22 Major Arcana for curious readers · Click any drawn card to reveal tailored book discussion prompts.',
    announceDrawn: (title, count, max) =>
      `Drew ${title}. ${count} of ${max} cards on the table.`,
    announceDealt: (count, max) => `Spread dealt: ${count} of ${max} cards revealed.`,
    announceReset: 'Table cleared and full deck reshuffled for a new reading.',
    announceLimitReached: 'Maximum of 5 cards reached for this reading.',
  },
};

export function getUiCopy(locale: Locale): UiDictionary {
  return UI_COPY[locale];
}
