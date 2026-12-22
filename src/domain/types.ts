export type Locale = 'it' | 'en';

export type AppMode = 'reading' | 'album' | 'settings';

export interface LocalizedCopy<T> {
  readonly it: T;
  readonly en: T;
}

export const CARD_IDS = [
  '00-fool',
  '01-magician',
  '02-high-priestess',
  '03-empress',
  '04-emperor',
  '05-hierophant',
  '06-lovers',
  '07-chariot',
  '08-strength',
  '09-hermit',
  '10-wheel-of-fortune',
  '11-justice',
  '12-hanged-man',
  '13-death',
  '14-temperance',
  '15-devil',
  '16-tower',
  '17-star',
  '18-moon',
  '19-sun',
  '20-judgement',
  '21-world',
] as const;

export type CardId = (typeof CARD_IDS)[number];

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

export type SlotNumber = 1 | 2 | 3 | 4 | 5;

export interface DrawnSlot {
  readonly position: SlotNumber;
  readonly cardId: CardId;
  readonly modifierId: ModifierId | null;
  readonly revealed: boolean;
}

export type CopyStatus = 'idle' | 'copied' | 'fallback';

export interface ReadingState {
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
  readonly locale: Locale;
  readonly drawnCardIds: readonly CardId[];
  readonly modifiers?: readonly (ModifierId | null)[];
  readonly revealed?: readonly boolean[];
  readonly dealFaceDown?: boolean;
  readonly reduceMotion?: boolean;
}
