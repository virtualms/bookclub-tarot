import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CARD_BACK_IMAGE_PATH, TAROT_DECK, getCardById } from '../../src/data/deck';
import { SPREAD_POSITIONS } from '../../src/data/positions';
import { CARD_IDS } from '../../src/domain/types';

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

describe('Curated 22 Major Arcana Deck & WebP Assets', () => {
  it('contains all 22 unique upright Major Arcana cards (0 through XXI)', () => {
    expect(TAROT_DECK).toHaveLength(22);

    const ids = TAROT_DECK.map((card) => card.id);
    expect(new Set(ids).size).toBe(22);
    expect(ids).toEqual([...CARD_IDS]);

    const numbers = TAROT_DECK.map((card) => card.arcanaNumber);
    expect(numbers).toEqual(Array.from({ length: 22 }, (_, index) => index));

    const numerals = TAROT_DECK.map((card) => card.numeral);
    expect(numerals[0]).toBe('0');
    expect(numerals[21]).toBe('XXI');
    expect(new Set(numerals).size).toBe(22);
  });

  it('provides rich bilingual Italian & English copy with >=3 unique book discussion hints per card', () => {
    const itDescriptions = new Set<string>();
    const enDescriptions = new Set<string>();

    for (const card of TAROT_DECK) {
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

      expect(new Set(card.discussionHints.it).size).toBe(card.discussionHints.it.length);
      expect(new Set(card.discussionHints.en).size).toBe(card.discussionHints.en.length);
    }

    expect(itDescriptions.size).toBe(22);
    expect(enDescriptions.size).toBe(22);
  });

  it('defines 5 localized book-club spread position lenses', () => {
    expect(SPREAD_POSITIONS).toHaveLength(5);
    expect(SPREAD_POSITIONS.map((p) => p.position)).toEqual([1, 2, 3, 4, 5]);
    for (const position of SPREAD_POSITIONS) {
      expect(position.label.it.trim().length).toBeGreaterThan(3);
      expect(position.label.en.trim().length).toBeGreaterThan(3);
      expect(position.cue.it.trim().length).toBeGreaterThan(10);
      expect(position.cue.en.trim().length).toBeGreaterThan(10);
    }
  });

  it('has valid, non-empty WebP illustrations on disk for card back and all 22 cards', () => {
    const backFile = resolvePublicAsset(CARD_BACK_IMAGE_PATH);
    expect(existsSync(backFile)).toBe(true);
    expect(statSync(backFile).size).toBeGreaterThan(1000);
    expect(isWebpFile(backFile)).toBe(true);

    const imagePaths = new Set<string>();
    for (const card of TAROT_DECK) {
      expect(card.imagePath).toBe(`./cards/${card.id}.webp`);
      imagePaths.add(card.imagePath);

      const assetFile = resolvePublicAsset(card.imagePath);
      expect(existsSync(assetFile), `Missing artwork for ${card.id}: ${assetFile}`).toBe(
        true,
      );
      expect(statSync(assetFile).size).toBeGreaterThan(1000);
      expect(isWebpFile(assetFile), `Invalid WebP header for ${card.id}`).toBe(true);
    }
    expect(imagePaths.size).toBe(22);
  });
});
