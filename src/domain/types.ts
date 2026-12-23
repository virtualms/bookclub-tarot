export type Locale = 'it' | 'en';

export type AppMode = 'reading' | 'album' | 'settings';

export const DECK_IDS = ['classic', 'writers'] as const;

export type DeckId = (typeof DECK_IDS)[number];

export const DEFAULT_DECK_ID: DeckId = 'classic';

export const ALL_DECKS_ID = 'all' as const;

export type ReadingDeckId = DeckId | typeof ALL_DECKS_ID;

export type DeckPrefix = 'c' | 'w';

export type AlbumDeckFilter = ReadingDeckId;

export interface LocalizedCopy<T> {
  readonly it: T;
  readonly en: T;
}

export const CLASSIC_CARD_IDS = [
  'classic-00-fool',
  'classic-01-magician',
  'classic-02-high-priestess',
  'classic-03-empress',
  'classic-04-emperor',
  'classic-05-hierophant',
  'classic-06-lovers',
  'classic-07-chariot',
  'classic-08-strength',
  'classic-09-hermit',
  'classic-10-wheel-of-fortune',
  'classic-11-justice',
  'classic-12-hanged-man',
  'classic-13-death',
  'classic-14-temperance',
  'classic-15-devil',
  'classic-16-tower',
  'classic-17-star',
  'classic-18-moon',
  'classic-19-sun',
  'classic-20-judgement',
  'classic-21-world',
] as const;

export type ClassicCardId = (typeof CLASSIC_CARD_IDS)[number];

export const WRITER_CARD_IDS = [
  'writers-00-cervantes',
  'writers-01-borges',
  'writers-02-dickinson',
  'writers-03-austen',
  'writers-04-dante',
  'writers-05-eco',
  'writers-06-shakespeare',
  'writers-07-homer',
  'writers-08-morrison',
  'writers-09-woolf',
  'writers-10-marquez',
  'writers-11-dostoevsky',
  'writers-12-kafka',
  'writers-13-shelley',
  'writers-14-calvino',
  'writers-15-wilde',
  'writers-16-poe',
  'writers-17-leopardi',
  'writers-18-christie',
  'writers-19-tolstoy',
  'writers-20-orwell',
  'writers-21-proust',
  'writers-22-tolkien',
] as const;

export type WriterCardId = (typeof WRITER_CARD_IDS)[number];

/** Backward-compatible alias for the default Classic deck's 22 card IDs. */
export const CARD_IDS = CLASSIC_CARD_IDS;

export const ALL_CARD_IDS = [...CLASSIC_CARD_IDS, ...WRITER_CARD_IDS] as const;

export type CardId = (typeof ALL_CARD_IDS)[number];

export const MODIFIER_IDS = [
  'setting',
  'character',
  'turning-point',
  'tension',
  'resonance',
] as const;

export type ModifierId = (typeof MODIFIER_IDS)[number];

export interface NarrativeModifier {
  readonly id: ModifierId;
  readonly label: LocalizedCopy<string>;
  readonly cue: LocalizedCopy<string>;
}

export type CardArtworkTheme =
  'sapphire' | 'amethyst' | 'emerald' | 'crimson' | 'amber' | 'celestial';

export type KeywordsTuple =
  readonly [string, string, string] | readonly [string, string, string, string];

export interface TarotCard {
  readonly id: CardId;
  readonly deckId: DeckId;
  readonly arcanaNumber: number;
  readonly numeral: string;
  readonly imagePath: string;
  readonly accentTheme: CardArtworkTheme;
  readonly title: LocalizedCopy<string>;
  readonly visualDescription: LocalizedCopy<string>;
  readonly keywords: LocalizedCopy<KeywordsTuple>;
  readonly literaryDescription: LocalizedCopy<string>;
  readonly discussionHints: LocalizedCopy<readonly string[]>;
}

export interface DeckDefinition {
  readonly id: DeckId;
  readonly sharePrefix: DeckPrefix;
  readonly assetFolder: string;
  readonly cardBackImagePath: string;
  readonly deckBackAlt: LocalizedCopy<string>;
  readonly name: LocalizedCopy<string>;
  readonly description: LocalizedCopy<string>;
  readonly cards: readonly TarotCard[];
}

export interface DeckStackVisual {
  readonly id: ReadingDeckId;
  readonly cardBackImagePath: string;
  readonly deckBackAlt: LocalizedCopy<string>;
}

export type SlotNumber = 1 | 2 | 3 | 4 | 5;

export interface DrawnSlot {
  readonly position: SlotNumber;
  readonly cardId: CardId;
  readonly modifierId: ModifierId | null;
  readonly revealed: boolean;
}

export type CopyStatus = 'idle' | 'copied' | 'fallback';

export interface ReadingState {
  readonly deckId: ReadingDeckId;
  readonly locale: Locale;
  readonly drawn: readonly DrawnSlot[];
  readonly remainingPool: readonly CardId[];
  readonly discardedPool: readonly CardId[];
  readonly dealFaceDown: boolean;
  readonly activeCardIndex: number | null;
  readonly copyStatus: CopyStatus;
}

export interface PersistedReadingV1 {
  readonly version: 1;
  readonly deckId?: ReadingDeckId;
  readonly locale: Locale;
  readonly drawnCardIds: readonly CardId[];
  readonly modifiers?: readonly (ModifierId | null)[];
  readonly revealed?: readonly boolean[];
  readonly dealFaceDown?: boolean;
  readonly reduceMotion?: boolean;
}
