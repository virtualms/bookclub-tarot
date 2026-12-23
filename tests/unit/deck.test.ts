import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ALL_CARDS,
  ALL_DECKS_ID,
  CARD_BACK_IMAGE_PATH,
  DECK_CATALOG,
  DEFAULT_DECK_ID,
  TAROT_DECK,
  WRITERS_DECK,
  getAlbumCardsForFilter,
  getCardById,
  getDeckById,
  getDeckByPrefix,
  getReadingDeckCardIds,
  getReadingDeckCards,
  getReadingDeckDisplayName,
  getReadingDeckStackVisual,
  isDeckId,
  isReadingDeckId,
  normalizeCardId,
} from '../../src/data/deck';
import { NARRATIVE_MODIFIERS, getModifierById } from '../../src/data/positions';
import {
  ALL_CARD_IDS,
  CARD_IDS,
  CLASSIC_CARD_IDS,
  DECK_IDS,
  MODIFIER_IDS,
  WRITER_CARD_IDS,
} from '../../src/domain/types';

const PUBLIC_DIR = resolve(process.cwd(), 'public');

function resolvePublicAsset(relativePath: string): string {
  const normalized = relativePath.replace(/^\.\//, '');
  return resolve(PUBLIC_DIR, normalized);
}

function isWebpFile(filePath: string): boolean {
  const bytes = readFileSync(filePath);
  if (bytes.length < 12) return false;
  return (
    bytes.subarray(0, 4).toString('ascii') === 'RIFF' &&
    bytes.subarray(8, 12).toString('ascii') === 'WEBP'
  );
}

describe('Multi-Deck Catalog, Curated 22-Card Decks & Per-Deck WebP Assets', () => {
  it('registers Classic (default) and Famous Writers decks with unique deck IDs, prefixes, folders, and 44 unique prefixed card IDs', () => {
    expect(DEFAULT_DECK_ID).toBe('classic');
    expect(DECK_CATALOG.map((d) => d.id)).toEqual([...DECK_IDS]);
    expect(new Set(DECK_CATALOG.map((d) => d.sharePrefix)).size).toBe(
      DECK_CATALOG.length,
    );
    expect(new Set(DECK_CATALOG.map((d) => d.assetFolder)).size).toBe(
      DECK_CATALOG.length,
    );

    expect(getDeckByPrefix('c')?.id).toBe('classic');
    expect(getDeckByPrefix('w')?.id).toBe('writers');
    expect(getDeckByPrefix('z')).toBeUndefined();

    expect(TAROT_DECK).toHaveLength(22);
    expect(WRITERS_DECK).toHaveLength(23);
    expect(ALL_CARDS).toHaveLength(45);

    const allIds = ALL_CARDS.map((card) => card.id);
    expect(new Set(allIds).size).toBe(45);
    expect(allIds).toEqual([...ALL_CARD_IDS]);
    expect(TAROT_DECK.map((c) => c.id)).toEqual([...CLASSIC_CARD_IDS]);
    expect(TAROT_DECK.map((c) => c.id)).toEqual([...CARD_IDS]);
    expect(WRITERS_DECK.map((c) => c.id)).toEqual([...WRITER_CARD_IDS]);

    // Legacy unprefixed Classic IDs normalize cleanly to prefixed canonical IDs
    expect(normalizeCardId('00-fool')).toBe('classic-00-fool');
    expect(normalizeCardId('classic-09-hermit')).toBe('classic-09-hermit');
    expect(normalizeCardId('writers-00-cervantes')).toBe('writers-00-cervantes');
    expect(normalizeCardId('writers-22-tolkien')).toBe('writers-22-tolkien');
    expect(normalizeCardId('99-unknown')).toBeNull();

    expect(getAlbumCardsForFilter('classic')).toHaveLength(22);
    expect(getAlbumCardsForFilter('writers')).toHaveLength(23);
    expect(getAlbumCardsForFilter('all')).toHaveLength(45);
  });

  it('supports combined reading deck helpers for ALL_DECKS_ID ("Tutti" / "All") while keeping isDeckId concrete', () => {
    expect(ALL_DECKS_ID).toBe('all');
    expect(isDeckId('classic')).toBe(true);
    expect(isDeckId('writers')).toBe(true);
    expect(isDeckId('all')).toBe(false);
    expect(isDeckId('unknown')).toBe(false);

    expect(isReadingDeckId('classic')).toBe(true);
    expect(isReadingDeckId('writers')).toBe(true);
    expect(isReadingDeckId('all')).toBe(true);
    expect(isReadingDeckId('unknown')).toBe(false);
    expect(isReadingDeckId(null)).toBe(false);

    expect(getReadingDeckCardIds('classic')).toEqual([...CLASSIC_CARD_IDS]);
    expect(getReadingDeckCardIds('writers')).toEqual([...WRITER_CARD_IDS]);
    expect(getReadingDeckCardIds('all')).toEqual([...ALL_CARD_IDS]);

    expect(getReadingDeckCards('classic')).toBe(TAROT_DECK);
    expect(getReadingDeckCards('writers')).toBe(WRITERS_DECK);
    expect(getReadingDeckCards('all')).toBe(ALL_CARDS);

    expect(getReadingDeckDisplayName('classic', 'it')).toBe('Classico');
    expect(getReadingDeckDisplayName('classic', 'en')).toBe('Classic');
    expect(getReadingDeckDisplayName('writers', 'it')).toBe('Scrittori famosi');
    expect(getReadingDeckDisplayName('writers', 'en')).toBe('Famous Writers');
    expect(getReadingDeckDisplayName('all', 'it')).toBe('Tutti');
    expect(getReadingDeckDisplayName('all', 'en')).toBe('All');

    const allVisual = getReadingDeckStackVisual('all');
    expect(allVisual.id).toBe('all');
    expect(allVisual.cardBackImagePath).toBe(CARD_BACK_IMAGE_PATH);
    expect(allVisual.deckBackAlt.it.trim().length).toBeGreaterThan(10);
    expect(allVisual.deckBackAlt.en.trim().length).toBeGreaterThan(10);
    expect(getReadingDeckStackVisual('writers').id).toBe('writers');
  });

  it('provides rich bilingual Italian & English copy with >=3 unique book discussion hints for every card in every deck', () => {
    for (const deck of DECK_CATALOG) {
      expect(getDeckById(deck.id)).toBe(deck);
      const expectedCount = deck.id === 'writers' ? 23 : 22;
      expect(deck.cards).toHaveLength(expectedCount);
      expect(deck.name.it.trim().length).toBeGreaterThan(2);
      expect(deck.name.en.trim().length).toBeGreaterThan(2);
      expect(deck.deckBackAlt.it.trim().length).toBeGreaterThan(10);
      expect(deck.deckBackAlt.en.trim().length).toBeGreaterThan(10);

      const numbers = deck.cards.map((card) => card.arcanaNumber);
      expect(numbers).toEqual(Array.from({ length: expectedCount }, (_, index) => index));

      const numerals = deck.cards.map((card) => card.numeral);
      expect(numerals[0]).toBe('0');
      expect(numerals[expectedCount - 1]).toBe(deck.id === 'writers' ? 'XXII' : 'XXI');
      expect(new Set(numerals).size).toBe(expectedCount);

      const itDescriptions = new Set<string>();
      const enDescriptions = new Set<string>();

      for (const card of deck.cards) {
        expect(card.deckId).toBe(deck.id);
        expect(card.id.startsWith(`${deck.id}-`)).toBe(true);
        expect(getCardById(card.id)).toBe(card);

        expect(card.title.it.trim().length).toBeGreaterThan(2);
        expect(card.title.en.trim().length).toBeGreaterThan(2);
        expect(card.visualDescription.it.trim().length).toBeGreaterThan(15);
        expect(card.visualDescription.en.trim().length).toBeGreaterThan(15);

        expect(card.keywords.it.length).toBeGreaterThanOrEqual(3);
        expect(card.keywords.it.length).toBeLessThanOrEqual(4);
        expect(card.keywords.en.length).toBeGreaterThanOrEqual(3);
        expect(card.keywords.en.length).toBeLessThanOrEqual(4);

        expect(card.literaryDescription.it.trim().length).toBeGreaterThan(40);
        expect(card.literaryDescription.en.trim().length).toBeGreaterThan(40);
        itDescriptions.add(card.literaryDescription.it);
        enDescriptions.add(card.literaryDescription.en);

        expect(card.discussionHints.it.length).toBeGreaterThanOrEqual(3);
        expect(card.discussionHints.it.length).toBeLessThanOrEqual(5);
        expect(card.discussionHints.en.length).toBeGreaterThanOrEqual(3);
        expect(card.discussionHints.en.length).toBeLessThanOrEqual(5);

        expect(new Set(card.discussionHints.it).size).toBe(
          card.discussionHints.it.length,
        );
        expect(new Set(card.discussionHints.en).size).toBe(
          card.discussionHints.en.length,
        );
      }

      expect(itDescriptions.size).toBe(expectedCount);
      expect(enDescriptions.size).toBe(expectedCount);
    }
  });

  it('defines 5 localized optional book-club narrative modifiers', () => {
    expect(NARRATIVE_MODIFIERS).toHaveLength(5);
    expect(NARRATIVE_MODIFIERS.map((m) => m.id)).toEqual([...MODIFIER_IDS]);
    for (const modifier of NARRATIVE_MODIFIERS) {
      expect(getModifierById(modifier.id)).toBe(modifier);
      expect(modifier.label.it.trim().length).toBeGreaterThan(3);
      expect(modifier.label.en.trim().length).toBeGreaterThan(3);
      expect(modifier.cue.it.trim().length).toBeGreaterThan(10);
      expect(modifier.cue.en.trim().length).toBeGreaterThan(10);
    }
  });

  it('stores artwork in dedicated per-deck folders with valid WebP files for Classic and every generated Writers asset', () => {
    expect(CARD_BACK_IMAGE_PATH).toBe('./cards/classic/card-back.webp');

    const classicDeck = getDeckById('classic');
    const classicBackFile = resolvePublicAsset(classicDeck.cardBackImagePath);
    expect(existsSync(classicBackFile)).toBe(true);
    expect(statSync(classicBackFile).size).toBeGreaterThan(1000);
    expect(isWebpFile(classicBackFile)).toBe(true);

    const allImagePaths = new Set<string>();
    for (const deck of DECK_CATALOG) {
      expect(deck.cardBackImagePath).toBe(`./cards/${deck.assetFolder}/card-back.webp`);
      const backFile = resolvePublicAsset(deck.cardBackImagePath);
      if (existsSync(backFile)) {
        expect(statSync(backFile).size).toBeGreaterThan(1000);
        expect(isWebpFile(backFile)).toBe(true);
      }

      for (const card of deck.cards) {
        const expectedSlug = card.id.replace(`${deck.id}-`, '');
        expect(card.imagePath).toBe(`./cards/${deck.assetFolder}/${expectedSlug}.webp`);
        allImagePaths.add(card.imagePath);

        const assetFile = resolvePublicAsset(card.imagePath);
        if (deck.id === 'classic') {
          expect(
            existsSync(assetFile),
            `Missing Classic artwork for ${card.id}: ${assetFile}`,
          ).toBe(true);
        }
        if (existsSync(assetFile)) {
          expect(statSync(assetFile).size).toBeGreaterThan(1000);
          expect(isWebpFile(assetFile), `Invalid WebP header for ${card.id}`).toBe(true);
        }
      }
    }
    expect(allImagePaths.size).toBe(45);
  });
});
