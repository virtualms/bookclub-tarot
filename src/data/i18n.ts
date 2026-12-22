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
  readonly emptySlotCue: string;
  readonly emptySlotDrawAria: (position: number) => string;
  readonly cardAriaLabel: (
    position: number,
    numeral: string,
    title: string,
    modifierLabel: string | null,
  ) => string;
  readonly cardFaceDownAria: (position: number) => string;
  readonly emptySlotLabel: (position: number) => string;
  readonly dealFaceDownLabel: string;
  readonly revealAllCta: string;
  readonly revealCardCue: string;
  readonly redrawCardCta: string;
  readonly redrawCardAria: (position: number, title: string) => string;
  readonly redrawDetailCta: string;
  readonly moveCardLeftAria: (position: number) => string;
  readonly moveCardRightAria: (position: number) => string;
  readonly shareSpreadCta: string;
  readonly shareSuccessToast: string;
  readonly shareFallbackTitle: string;
  readonly shareFallbackHint: string;
  readonly shareInvalidNotice: string;
  readonly dismissNoticeAria: string;
  readonly tableIcebreakerCta: string;
  readonly tableIcebreakerAria: string;
  readonly icebreakerRegionLabel: string;
  readonly icebreakerEyebrow: string;
  readonly icebreakerAnotherCta: string;
  readonly icebreakerOpenCardCta: string;
  readonly icebreakerDismissCta: string;
  readonly cardIcebreakerCta: string;
  readonly cardIcebreakerAria: (title: string) => string;
  readonly cardIcebreakerBadge: string;
  readonly presentationModeCta: string;
  readonly presentationModeAria: string;
  readonly presentationBarLabel: string;
  readonly presentationExitCta: string;
  readonly presentationExitAria: string;
  readonly modifierPlaceholder: string;
  readonly modifierSelectAria: (position: number, cardTitle: string) => string;
  readonly modifierRandomCta: string;
  readonly modifierRandomAria: (cardTitle: string) => string;
  readonly modifierClearCta: string;
  readonly modifierSectionHeading: string;
  readonly modifierSectionHint: string;
  readonly modifierActivePrefix: string;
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
  readonly zoomArtworkCue: string;
  readonly zoomArtworkAria: (title: string) => string;
  readonly lightboxCloseAria: string;
  readonly lightboxArtworkClickAria: (title: string) => string;
  readonly lightboxBrokenFallback: string;
  readonly announceZoomOpened: (title: string) => string;
  readonly keywordsHeading: string;
  readonly literaryMeaningHeading: string;
  readonly discussionHintsHeading: string;
  readonly deckBackAlt: string;
  readonly guideHeader: (count: number, max: number) => string;
  readonly guideModifierLabel: string;
  readonly guideKeywordsLabel: string;
  readonly guideHintsLabel: string;
  readonly footerNote: string;
  readonly announceDrawn: (title: string, count: number, max: number) => string;
  readonly announceDealt: (count: number, max: number) => string;
  readonly announceReset: string;
  readonly announceLimitReached: string;
  readonly announceModifierApplied: (cardTitle: string, modifierLabel: string) => string;
  readonly announceModifierCleared: (cardTitle: string) => string;
  readonly announceRevealed: (title: string, position: number) => string;
  readonly announceRevealedAll: (count: number) => string;
  readonly announceDealFaceDownToggled: (enabled: boolean) => string;
  readonly announceRedrawn: (position: number, title: string) => string;
  readonly announceReordered: (
    title: string | null,
    fromPosition: number,
    toPosition: number,
  ) => string;
  readonly announceIcebreaker: (title: string, prompt: string) => string;
  readonly announcePresentationMode: (active: boolean) => string;
}

export const UI_COPY: LocalizedCopy<UiDictionary> = {
  it: {
    appTitle: 'Book Club Tarot',
    appSubtitle:
      'Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria.',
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
    emptySlotCue: 'Tocca per pescare',
    emptySlotDrawAria: (position) =>
      `Slot ${position} vuoto: premi per pescare la prossima carta`,
    cardAriaLabel: (position, numeral, title, modifierLabel) =>
      modifierLabel
        ? `Carta ${position}: ${numeral} ${title}, modificatore ${modifierLabel}. Premi per aprire descrizione e spunti di discussione.`
        : `Carta ${position}: ${numeral} ${title}. Premi per aprire descrizione e spunti di discussione.`,
    cardFaceDownAria: (position) => `Carta ${position} coperta. Premi per rivelarla.`,
    emptySlotLabel: (position) => `Slot ${position} in attesa`,
    dealFaceDownLabel: 'Pesca coperte',
    revealAllCta: 'Rivela tutte',
    revealCardCue: 'Rivela',
    redrawCardCta: 'Ripesca',
    redrawCardAria: (position, title) =>
      `Sostituisci Carta ${position} (${title}) con una nuova carta`,
    redrawDetailCta: 'Ripesca carta',
    moveCardLeftAria: (position) => `Sposta Carta ${position} a sinistra`,
    moveCardRightAria: (position) => `Sposta Carta ${position} a destra`,
    shareSpreadCta: 'Condividi Stesa',
    shareSuccessToast: 'Link della stesa copiato negli appunti.',
    shareFallbackTitle: 'Copia manuale del link',
    shareFallbackHint:
      'L’accesso agli appunti è bloccato dal browser. Seleziona e copia il link della stesa qui sotto (Ctrl+C o Cmd+C).',
    shareInvalidNotice:
      'Il link condiviso era incompleto o non valido: è stata ripristinata una stesa valida.',
    dismissNoticeAria: 'Chiudi avviso',
    tableIcebreakerCta: 'Spunto casuale',
    tableIcebreakerAria: 'Estrai uno spunto casuale tra le carte scoperte sul tavolo',
    icebreakerRegionLabel: 'Spunto rompighiaccio in evidenza',
    icebreakerEyebrow: 'Rompighiaccio',
    icebreakerAnotherCta: 'Un altro spunto',
    icebreakerOpenCardCta: 'Apri carta',
    icebreakerDismissCta: 'Chiudi',
    cardIcebreakerCta: 'Spunto casuale',
    cardIcebreakerAria: (title) =>
      `Evidenzia uno spunto di discussione casuale per ${title}`,
    cardIcebreakerBadge: 'Spunto scelto',
    presentationModeCta: 'Modalità Presentazione',
    presentationModeAria: 'Attiva la modalità presentazione a tavolo pulito',
    presentationBarLabel: 'Controlli modalità presentazione',
    presentationExitCta: 'Esci',
    presentationExitAria: 'Esci dalla modalità presentazione e mostra tutti i controlli',
    modifierPlaceholder: '+ Modificatore',
    modifierSelectAria: (position, cardTitle) =>
      `Scegli modificatore narrativo per Carta ${position} (${cardTitle})`,
    modifierRandomCta: 'Casuale',
    modifierRandomAria: (cardTitle) =>
      `Estrai un modificatore narrativo casuale per ${cardTitle}`,
    modifierClearCta: 'Nessuno',
    modifierSectionHeading: 'Modificatore narrativo (opzionale)',
    modifierSectionHint:
      'Aggiungi o cambia una lente narrativa solo se si sposa bene con questa carta.',
    modifierActivePrefix: 'Modificatore',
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
    zoomArtworkCue: 'Ingrandisci',
    zoomArtworkAria: (title) => `Ingrandisci l'illustrazione completa di ${title}`,
    lightboxCloseAria: 'Chiudi vista ingrandita',
    lightboxArtworkClickAria: (title) => `${title} — clicca per tornare ai dettagli`,
    lightboxBrokenFallback: 'Illustrazione non disponibile al momento.',
    announceZoomOpened: (title) => `Vista ingrandita aperta per ${title}.`,
    keywordsHeading: 'Parole chiave letterarie',
    literaryMeaningHeading: 'Chiave di lettura narrativa',
    discussionHintsHeading: 'Spunti per la discussione del Book Club',
    deckBackAlt:
      'Retro del mazzo dei Tarocchi del Book Club con filigrana celeste dorata',
    guideHeader: (count, max) =>
      `✦ Tarocchi del Book Club — Guida alla Discussione (${count}/${max} carte) ✦`,
    guideModifierLabel: 'Modificatore',
    guideKeywordsLabel: 'Parole chiave',
    guideHintsLabel: 'Spunti di discussione',
    footerNote:
      '22 Arcani Maggiori per lettori curiosi · Clicca qualsiasi carta per spunti di discussione e aggiungi un modificatore narrativo quando vuoi.',
    announceDrawn: (title, count, max) =>
      `Pescata la carta ${title}. ${count} di ${max} carte sul tavolo.`,
    announceDealt: (count, max) =>
      `Stesa completata: ${count} di ${max} carte rivelate sul tavolo.`,
    announceReset: 'Tavolo azzerato e mazzo mescolato per una nuova lettura.',
    announceLimitReached:
      'Hai raggiunto il limite massimo di 5 carte per questa lettura.',
    announceModifierApplied: (cardTitle, modifierLabel) =>
      `Modificatore "${modifierLabel}" applicato a ${cardTitle}.`,
    announceModifierCleared: (cardTitle) => `Modificatore rimosso da ${cardTitle}.`,
    announceRevealed: (title, position) => `Carta ${position} rivelata: ${title}.`,
    announceRevealedAll: (count) =>
      count === 1
        ? 'La carta coperta è stata rivelata.'
        : `Tutte le ${count} carte coperte sono state rivelate.`,
    announceDealFaceDownToggled: (enabled) =>
      enabled
        ? 'Modalità carte coperte attivata.'
        : 'Modalità carte coperte disattivata.',
    announceRedrawn: (position, title) => `Carta ${position} sostituita con ${title}.`,
    announceReordered: (title, fromPosition, toPosition) =>
      title
        ? `${title} spostata dallo slot ${fromPosition} allo slot ${toPosition}.`
        : `Carta coperta spostata dallo slot ${fromPosition} allo slot ${toPosition}.`,
    announceIcebreaker: (title, prompt) => `Spunto casuale da ${title}: ${prompt}`,
    announcePresentationMode: (active) =>
      active
        ? 'Modalità presentazione attivata. Premi Esc o il pulsante Esci per tornare al tavolo completo.'
        : 'Modalità presentazione disattivata. Tutti i controlli del tavolo sono di nuovo visibili.',
  },
  en: {
    appTitle: 'Bookclub Tarot',
    appSubtitle:
      'Draw up to five Major Arcana cards to spark rich literary conversation.',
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
    emptySlotCue: 'Tap to draw',
    emptySlotDrawAria: (position) =>
      `Empty slot ${position}: activate to draw the next card`,
    cardAriaLabel: (position, numeral, title, modifierLabel) =>
      modifierLabel
        ? `Card ${position}: ${numeral} ${title}, modifier ${modifierLabel}. Activate to open description and book discussion hints.`
        : `Card ${position}: ${numeral} ${title}. Activate to open description and book discussion hints.`,
    cardFaceDownAria: (position) => `Card ${position} face-down. Activate to reveal.`,
    emptySlotLabel: (position) => `Slot ${position} awaiting draw`,
    dealFaceDownLabel: 'Deal face-down',
    revealAllCta: 'Reveal All',
    revealCardCue: 'Reveal',
    redrawCardCta: 'Redraw',
    redrawCardAria: (position, title) =>
      `Replace Card ${position} (${title}) with a new card`,
    redrawDetailCta: 'Redraw card',
    moveCardLeftAria: (position) => `Move Card ${position} earlier`,
    moveCardRightAria: (position) => `Move Card ${position} later`,
    shareSpreadCta: 'Share Spread',
    shareSuccessToast: 'Shareable spread link copied to clipboard.',
    shareFallbackTitle: 'Copy shareable link manually',
    shareFallbackHint:
      'Clipboard access is blocked by your browser. Select and copy the spread link below (Ctrl+C or Cmd+C).',
    shareInvalidNotice:
      'The shared link was incomplete or invalid; a valid reading has been restored.',
    dismissNoticeAria: 'Dismiss notice',
    tableIcebreakerCta: 'Random Icebreaker',
    tableIcebreakerAria:
      'Pick a random discussion prompt from revealed cards on the table',
    icebreakerRegionLabel: 'Highlighted icebreaker prompt',
    icebreakerEyebrow: 'Icebreaker',
    icebreakerAnotherCta: 'Pick another',
    icebreakerOpenCardCta: 'Open card',
    icebreakerDismissCta: 'Dismiss',
    cardIcebreakerCta: 'Random prompt',
    cardIcebreakerAria: (title) => `Highlight a random discussion prompt for ${title}`,
    cardIcebreakerBadge: 'Highlighted prompt',
    presentationModeCta: 'Presentation Mode',
    presentationModeAria: 'Enter clean-table presentation mode',
    presentationBarLabel: 'Presentation mode controls',
    presentationExitCta: 'Exit',
    presentationExitAria: 'Exit presentation mode and restore table controls',
    modifierPlaceholder: '+ Modifier',
    modifierSelectAria: (position, cardTitle) =>
      `Choose narrative modifier for Card ${position} (${cardTitle})`,
    modifierRandomCta: 'Random',
    modifierRandomAria: (cardTitle) =>
      `Pick a random narrative modifier for ${cardTitle}`,
    modifierClearCta: 'None',
    modifierSectionHeading: 'Narrative Modifier (optional)',
    modifierSectionHint:
      'Attach or switch a narrative lens only when it pairs well with this card.',
    modifierActivePrefix: 'Modifier',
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
    zoomArtworkCue: 'Full view',
    zoomArtworkAria: (title) => `Enlarge full artwork for ${title}`,
    lightboxCloseAria: 'Close enlarged view',
    lightboxArtworkClickAria: (title) => `${title} — click to return to details`,
    lightboxBrokenFallback: 'Illustration is currently unavailable.',
    announceZoomOpened: (title) => `Enlarged artwork view opened for ${title}.`,
    keywordsHeading: 'Literary Keywords',
    literaryMeaningHeading: 'Narrative Interpretation',
    discussionHintsHeading: 'Book Club Discussion Hints',
    deckBackAlt: 'Bookclub Tarot deck back adorned with celestial golden filigree',
    guideHeader: (count, max) =>
      `✦ Bookclub Tarot — Discussion Guide (${count}/${max} cards) ✦`,
    guideModifierLabel: 'Modifier',
    guideKeywordsLabel: 'Keywords',
    guideHintsLabel: 'Discussion hints',
    footerNote:
      '22 Major Arcana for curious readers · Click any drawn card for book discussion hints and attach an optional narrative modifier whenever you like.',
    announceDrawn: (title, count, max) =>
      `Drew ${title}. ${count} of ${max} cards on the table.`,
    announceDealt: (count, max) => `Spread dealt: ${count} of ${max} cards revealed.`,
    announceReset: 'Table cleared and full deck reshuffled for a new reading.',
    announceLimitReached: 'Maximum of 5 cards reached for this reading.',
    announceModifierApplied: (cardTitle, modifierLabel) =>
      `Applied "${modifierLabel}" modifier to ${cardTitle}.`,
    announceModifierCleared: (cardTitle) => `Removed modifier from ${cardTitle}.`,
    announceRevealed: (title, position) => `Card ${position} revealed: ${title}.`,
    announceRevealedAll: (count) =>
      count === 1
        ? 'The concealed card has been revealed.'
        : `All ${count} concealed cards have been revealed.`,
    announceDealFaceDownToggled: (enabled) =>
      enabled ? 'Deal face-down mode enabled.' : 'Deal face-down mode disabled.',
    announceRedrawn: (position, title) => `Card ${position} replaced with ${title}.`,
    announceReordered: (title, fromPosition, toPosition) =>
      title
        ? `Moved ${title} from slot ${fromPosition} to slot ${toPosition}.`
        : `Moved concealed card from slot ${fromPosition} to slot ${toPosition}.`,
    announceIcebreaker: (title, prompt) => `Random icebreaker from ${title}: ${prompt}`,
    announcePresentationMode: (active) =>
      active
        ? 'Presentation mode enabled. Press Escape or activate Exit to restore table controls.'
        : 'Presentation mode disabled. Full reading table controls restored.',
  },
};

export function getUiCopy(locale: Locale): UiDictionary {
  return UI_COPY[locale];
}
