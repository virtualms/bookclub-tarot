import type { Locale, LocalizedCopy } from '../domain/types';

export interface UiDictionary {
  readonly appTitle: string;
  readonly appSubtitle: string;
  readonly languageLabel: string;
  readonly modeNavAria: string;
  readonly modeReadingLabel: string;
  readonly modeAlbumLabel: string;
  readonly modeSettingsLabel: string;
  readonly albumTitle: string;
  readonly albumSubtitle: string;
  readonly albumSearchLabel: string;
  readonly albumSearchPlaceholder: string;
  readonly albumClearSearchAria: string;
  readonly albumDeckFilterAria: string;
  readonly albumAllDecksOption: string;
  readonly albumCountSummary: (visible: number, total: number) => string;
  readonly albumEmptyTitle: string;
  readonly albumEmptyHint: string;
  readonly albumResetFilterCta: string;
  readonly albumCardAria: (numeral: string, title: string) => string;
  readonly albumPositionBadge: (current: number, total: number) => string;
  readonly settingsTitle: string;
  readonly settingsSubtitle: string;
  readonly settingsLanguageHeading: string;
  readonly settingsLanguageDesc: string;
  readonly settingsLanguageIt: string;
  readonly settingsLanguageEn: string;
  readonly settingsDealingHeading: string;
  readonly settingsDealingDesc: string;
  readonly settingsMotionHeading: string;
  readonly settingsMotionLabel: string;
  readonly settingsMotionDesc: string;
  readonly settingsSessionHeading: string;
  readonly settingsSessionStatus: (drawn: number, max: number) => string;
  readonly deckRegionLabel: string;
  readonly spreadRegionLabel: string;
  readonly deckHeading: string;
  readonly deckSelectLabel: string;
  readonly deckSelectAria: string;
  readonly readingAllDecksOption: string;
  readonly allDecksBackAlt: string;
  readonly drawCardAria: string;
  readonly deckLimitReached: string;
  readonly drawAllCta: string;
  readonly drawAllAria: (remaining: number) => string;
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
  readonly cardIcebreakerCta: string;
  readonly cardIcebreakerAria: (title: string) => string;
  readonly cardIcebreakerBadge: string;
  readonly presentationModeCta: string;
  readonly presentationModeAria: string;
  readonly presentationBarLabel: string;
  readonly presentationExitAria: string;
  readonly modifierPlaceholder: string;
  readonly modifierSelectAria: (position: number, cardTitle: string) => string;
  readonly modifierRandomCta: string;
  readonly modifierRandomAria: (cardTitle: string) => string;
  readonly modifierClearCta: string;
  readonly modifierSectionHeading: string;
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
  readonly zoomArtworkAria: (title: string) => string;
  readonly lightboxCloseAria: string;
  readonly lightboxArtworkClickAria: (title: string) => string;
  readonly lightboxBrokenFallback: string;
  readonly announceZoomOpened: (title: string) => string;
  readonly keywordsHeading: string;
  readonly literaryMeaningHeading: string;
  readonly discussionHintsHeading: string;
  readonly deckBackAlt: string;
  readonly guideHeader: (count: number, max: number, deckName?: string) => string;
  readonly guideModifierLabel: string;
  readonly guideKeywordsLabel: string;
  readonly guideHintsLabel: string;
  readonly announceDrawn: (title: string, count: number, max: number) => string;
  readonly announceDrewAll: (
    added: number,
    total: number,
    max: number,
    faceDown: boolean,
  ) => string;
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
  readonly announceReduceMotionToggled: (enabled: boolean) => string;
  readonly announceModeChanged: (modeLabel: string) => string;
  readonly announceDeckChanged: (deckName: string) => string;
}

export const UI_COPY: LocalizedCopy<UiDictionary> = {
  it: {
    appTitle: 'Book Club Tarot',
    appSubtitle:
      'Pesca fino a cinque Arcani Maggiori per accendere la discussione letteraria.',
    languageLabel: 'Seleziona lingua',
    modeNavAria: 'Modalità applicazione',
    modeReadingLabel: 'Lettura Tarocchi',
    modeAlbumLabel: 'Album',
    modeSettingsLabel: 'Settings',
    albumTitle: 'Album degli Arcani',
    albumSubtitle: 'Esplora le carte e gli spunti narrativi',
    albumSearchLabel: 'Cerca carta per nome, numero o parola chiave',
    albumSearchPlaceholder: 'Cerca per titolo, numero romano o parola chiave…',
    albumClearSearchAria: 'Cancella ricerca',
    albumDeckFilterAria: 'Filtra album per mazzo',
    albumAllDecksOption: 'Tutti i mazzi',
    albumCountSummary: (visible, total) =>
      visible === total ? `${total} carte` : `${visible} di ${total} carte`,
    albumEmptyTitle: 'Nessun Arcano trovato',
    albumEmptyHint:
      'Prova con un altro titolo, numero romano o parola chiave letteraria.',
    albumResetFilterCta: 'Mostra tutte le carte',
    albumCardAria: (numeral, title) =>
      `${numeral} ${title}. Premi per aprire illustrazione e spunti di discussione.`,
    albumPositionBadge: (current, total) => `Arcano ${current} di ${total}`,
    settingsTitle: 'Settings',
    settingsSubtitle:
      'Personalizza lingua, rituale di pesca, animazioni e sessione corrente.',
    settingsLanguageHeading: 'Lingua',
    settingsLanguageDesc:
      'Scegli la lingua dell’interfaccia, delle carte e degli spunti di discussione.',
    settingsLanguageIt: 'Italiano',
    settingsLanguageEn: 'English',
    settingsDealingHeading: 'Rituale di pesca',
    settingsDealingDesc:
      'Quando attivo, le nuove carte pescate compaiono coperte per una rivelazione graduale.',
    settingsMotionHeading: 'Animazioni',
    settingsMotionLabel: 'Riduci animazioni',
    settingsMotionDesc:
      'Disattiva transizioni decorative, sollevamenti e mescolamenti del mazzo oltre alle preferenze di sistema.',
    settingsSessionHeading: 'Sessione di lettura',
    settingsSessionStatus: (drawn, max) =>
      drawn === 0
        ? 'Nessuna carta sul tavolo in questo momento.'
        : `${drawn} di ${max} carte attualmente sul tavolo.`,
    deckRegionLabel: 'Comandi rapidi di lettura',
    spreadRegionLabel: 'Stesa delle carte pescate',
    deckHeading: 'Mazzo',
    deckSelectLabel: 'Mazzo',
    deckSelectAria: 'Seleziona il mazzo di carte',
    readingAllDecksOption: 'Tutti',
    allDecksBackAlt:
      'Retro del mazzo combinato con carte da tutti i mazzi dei Tarocchi del Book Club',
    drawCardAria: 'Pesca la prossima carta dal mazzo dei Tarocchi',
    deckLimitReached:
      'Stesa completa (5 su 5) — avvia una Nuova Lettura per pescare ancora.',
    drawAllCta: 'Pesca Tutte',
    drawAllAria: (remaining) =>
      remaining <= 0
        ? 'Stesa completa (5 su 5)'
        : remaining === 1
          ? 'Pesca l’ultima carta rimanente fino al limite di 5'
          : `Pesca tutte le ${remaining} carte rimanenti fino al limite di 5`,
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
    cardIcebreakerCta: 'Spunto casuale',
    cardIcebreakerAria: (title) =>
      `Evidenzia uno spunto di discussione casuale per ${title}`,
    cardIcebreakerBadge: 'Spunto scelto',
    presentationModeCta: 'Modalità Presentazione',
    presentationModeAria: 'Attiva la modalità presentazione a tavolo pulito',
    presentationBarLabel: 'Controlli modalità presentazione',
    presentationExitAria: 'Esci dalla modalità presentazione e mostra tutti i controlli',
    modifierPlaceholder: '+ Modificatore',
    modifierSelectAria: (position, cardTitle) =>
      `Scegli modificatore narrativo per Carta ${position} (${cardTitle})`,
    modifierRandomCta: 'Casuale',
    modifierRandomAria: (cardTitle) =>
      `Estrai un modificatore narrativo casuale per ${cardTitle}`,
    modifierClearCta: 'Nessuno',
    modifierSectionHeading: 'Modificatore narrativo (opzionale)',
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
    guideHeader: (count, max, deckName) =>
      deckName
        ? `✦ Tarocchi del Book Club (${deckName}) — Guida alla Discussione (${count}/${max} carte) ✦`
        : `✦ Tarocchi del Book Club — Guida alla Discussione (${count}/${max} carte) ✦`,
    guideModifierLabel: 'Modificatore',
    guideKeywordsLabel: 'Parole chiave',
    guideHintsLabel: 'Spunti di discussione',
    announceDrawn: (title, count, max) =>
      `Pescata la carta ${title}. ${count} di ${max} carte sul tavolo.`,
    announceDrewAll: (added, total, max, faceDown) => {
      if (added === 1) {
        return faceDown
          ? `Pescata l’ultima carta coperta. ${total} di ${max} carte sul tavolo.`
          : `Pescata l’ultima carta. ${total} di ${max} carte sul tavolo.`;
      }
      return faceDown
        ? `Pescate ${added} carte coperte. ${total} di ${max} carte sul tavolo.`
        : `Pescate ${added} carte. ${total} di ${max} carte sul tavolo.`;
    },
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
    announceReduceMotionToggled: (enabled) =>
      enabled ? 'Animazioni ridotte attivate.' : 'Animazioni complete ripristinate.',
    announceModeChanged: (modeLabel) => `Modalità attiva: ${modeLabel}.`,
    announceDeckChanged: (deckName) =>
      `Mazzo selezionato: ${deckName}. Tavolo pronto per una nuova lettura.`,
  },
  en: {
    appTitle: 'Bookclub Tarot',
    appSubtitle:
      'Draw up to five Major Arcana cards to spark rich literary conversation.',
    languageLabel: 'Select language',
    modeNavAria: 'Application modes',
    modeReadingLabel: 'Tarot Reading',
    modeAlbumLabel: 'Album',
    modeSettingsLabel: 'Settings',
    albumTitle: 'Arcana Album',
    albumSubtitle: 'Explore the cards and narrative prompts',
    albumSearchLabel: 'Search card by title, numeral, or keyword',
    albumSearchPlaceholder: 'Search by title, Roman numeral, or keyword…',
    albumClearSearchAria: 'Clear search',
    albumDeckFilterAria: 'Filter album by deck',
    albumAllDecksOption: 'All decks',
    albumCountSummary: (visible, total) =>
      visible === total ? `${total} cards` : `${visible} of ${total} cards`,
    albumEmptyTitle: 'No Arcana found',
    albumEmptyHint: 'Try a different title, Roman numeral, or literary keyword.',
    albumResetFilterCta: 'Show all cards',
    albumCardAria: (numeral, title) =>
      `${numeral} ${title}. Activate to open illustration and discussion hints.`,
    albumPositionBadge: (current, total) => `Arcana ${current} of ${total}`,
    settingsTitle: 'Settings',
    settingsSubtitle:
      'Customize language, dealing ritual, animations, and your current session.',
    settingsLanguageHeading: 'Language',
    settingsLanguageDesc:
      'Choose the language for the interface, card texts, and discussion prompts.',
    settingsLanguageIt: 'Italiano',
    settingsLanguageEn: 'English',
    settingsDealingHeading: 'Dealing ritual',
    settingsDealingDesc:
      'When enabled, newly drawn cards land face-down for spoiler-safe group reveals.',
    settingsMotionHeading: 'Animations',
    settingsMotionLabel: 'Reduce animations',
    settingsMotionDesc:
      'Suppresses decorative transitions, card hover lifts, and deck riffle animations in addition to system settings.',
    settingsSessionHeading: 'Reading session',
    settingsSessionStatus: (drawn, max) =>
      drawn === 0
        ? 'No cards on the table right now.'
        : `${drawn} of ${max} cards currently on the table.`,
    deckRegionLabel: 'Quick reading commands',
    spreadRegionLabel: 'Drawn tarot card spread',
    deckHeading: 'Deck',
    deckSelectLabel: 'Deck',
    deckSelectAria: 'Select tarot deck',
    readingAllDecksOption: 'All',
    allDecksBackAlt:
      'Combined tarot deck back containing cards from all Bookclub Tarot decks',
    drawCardAria: 'Draw the next card from the Tarot deck',
    deckLimitReached: 'Spread complete (5 of 5) — start a New Reading to draw again.',
    drawAllCta: 'Draw All',
    drawAllAria: (remaining) =>
      remaining <= 0
        ? 'Spread complete (5 of 5)'
        : remaining === 1
          ? 'Draw the final remaining card to reach 5'
          : `Draw all ${remaining} remaining cards to reach 5`,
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
    cardIcebreakerCta: 'Random prompt',
    cardIcebreakerAria: (title) => `Highlight a random discussion prompt for ${title}`,
    cardIcebreakerBadge: 'Highlighted prompt',
    presentationModeCta: 'Presentation Mode',
    presentationModeAria: 'Enter clean-table presentation mode',
    presentationBarLabel: 'Presentation mode controls',
    presentationExitAria: 'Exit presentation mode and restore table controls',
    modifierPlaceholder: '+ Modifier',
    modifierSelectAria: (position, cardTitle) =>
      `Choose narrative modifier for Card ${position} (${cardTitle})`,
    modifierRandomCta: 'Random',
    modifierRandomAria: (cardTitle) =>
      `Pick a random narrative modifier for ${cardTitle}`,
    modifierClearCta: 'None',
    modifierSectionHeading: 'Narrative Modifier (optional)',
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
    zoomArtworkAria: (title) => `Enlarge full artwork for ${title}`,
    lightboxCloseAria: 'Close enlarged view',
    lightboxArtworkClickAria: (title) => `${title} — click to return to details`,
    lightboxBrokenFallback: 'Illustration is currently unavailable.',
    announceZoomOpened: (title) => `Enlarged artwork view opened for ${title}.`,
    keywordsHeading: 'Literary Keywords',
    literaryMeaningHeading: 'Narrative Interpretation',
    discussionHintsHeading: 'Book Club Discussion Hints',
    deckBackAlt: 'Bookclub Tarot deck back adorned with celestial golden filigree',
    guideHeader: (count, max, deckName) =>
      deckName
        ? `✦ Bookclub Tarot (${deckName}) — Discussion Guide (${count}/${max} cards) ✦`
        : `✦ Bookclub Tarot — Discussion Guide (${count}/${max} cards) ✦`,
    guideModifierLabel: 'Modifier',
    guideKeywordsLabel: 'Keywords',
    guideHintsLabel: 'Discussion hints',
    announceDrawn: (title, count, max) =>
      `Drew ${title}. ${count} of ${max} cards on the table.`,
    announceDrewAll: (added, total, max, faceDown) => {
      if (added === 1) {
        return faceDown
          ? `Drew the final face-down card. ${total} of ${max} cards on the table.`
          : `Drew the final card. ${total} of ${max} cards on the table.`;
      }
      return faceDown
        ? `Drew ${added} face-down cards. ${total} of ${max} cards on the table.`
        : `Drew ${added} cards. ${total} of ${max} cards on the table.`;
    },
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
    announceReduceMotionToggled: (enabled) =>
      enabled ? 'Reduced animations enabled.' : 'Full animations restored.',
    announceModeChanged: (modeLabel) => `Active mode: ${modeLabel}.`,
    announceDeckChanged: (deckName) =>
      `Selected deck: ${deckName}. Table shuffled for a fresh reading.`,
  },
};

export function getUiCopy(locale: Locale): UiDictionary {
  return UI_COPY[locale];
}
