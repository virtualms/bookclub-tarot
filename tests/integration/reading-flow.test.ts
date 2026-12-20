import { fireEvent, within } from '@testing-library/dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { getCardById } from '../../src/data/deck';
import type { CardId } from '../../src/domain/types';
import { mountBookclubTarotApp } from '../../src/ui/app-controller';

function deterministicRng(): () => number {
  let step = 0;
  return () => {
    step += 1;
    return ((step * 29) % 89) / 89;
  };
}

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

describe('Integration — Drawing Flow & Card Detail Inspection (US1, US2, US3)', () => {
  let root: HTMLDivElement;

  beforeEach(() => {
    document.body.innerHTML = '';
    root = document.createElement('div');
    document.body.appendChild(root);
  });

  it('draws 1 to 5 unique cards incrementally and blocks a 6th draw', () => {
    const app = mountBookclubTarotApp({
      root,
      storage: createMemoryStorage(),
      rng: deterministicRng(),
    });

    const getDrawButton = () =>
      root.querySelector<HTMLButtonElement>('.btn--primary[data-action="draw-one"]')!;

    expect(root.querySelector('[data-testid="drawn-counter"]')?.textContent?.trim()).toBe(
      '0 di 5 carte pescate',
    );

    for (let i = 1; i <= 5; i += 1) {
      fireEvent.click(getDrawButton());
      const cards = root.querySelectorAll<HTMLButtonElement>('[data-action="open-card"]');
      expect(cards).toHaveLength(i);
    }

    const drawnIds = Array.from(
      root.querySelectorAll<HTMLButtonElement>('[data-action="open-card"]'),
    ).map((btn) => btn.dataset.cardId);
    expect(new Set(drawnIds).size).toBe(5);
    expect(getDrawButton().disabled).toBe(true);

    // Extra click cannot exceed 5 cards
    fireEvent.click(getDrawButton());
    expect(app.getState().drawn).toHaveLength(5);
  });

  it('opens card detail dialog with unique literary hints, navigates Prev/Next, and restores focus on close', () => {
    mountBookclubTarotApp({
      root,
      storage: createMemoryStorage(),
      rng: deterministicRng(),
    });

    // Quick-deal 3 cards
    const quickThree = root.querySelector<HTMLButtonElement>(
      '[data-action="quick-deal"][data-count="3"]',
    )!;
    fireEvent.click(quickThree);

    // Quick-deal presets disappear once cards are drawn
    expect(root.querySelector('[data-action="quick-deal"]')).toBeNull();

    const cardButtons = root.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-card"]',
    );
    expect(cardButtons).toHaveLength(3);

    const firstCardId = cardButtons[0]!.dataset.cardId as CardId;
    const secondCardId = cardButtons[1]!.dataset.cardId as CardId;
    const firstCard = getCardById(firstCardId);
    const secondCard = getCardById(secondCardId);

    // Click first card
    fireEvent.click(cardButtons[0]!);
    const dialog = root.querySelector<HTMLDialogElement>('dialog.tarot-dialog')!;
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(within(dialog).getByRole('heading', { level: 2 }).textContent?.trim()).toBe(
      firstCard.title.it,
    );
    expect(dialog.textContent).toContain(firstCard.literaryDescription.it);
    expect(dialog.querySelectorAll('.hint-item').length).toBeGreaterThanOrEqual(3);

    // Navigate to next card via button
    fireEvent.click(dialog.querySelector('[data-action="next-card"]')!);
    expect(within(dialog).getByRole('heading', { level: 2 }).textContent?.trim()).toBe(
      secondCard.title.it,
    );

    // Navigate back via ArrowLeft
    fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
    expect(within(dialog).getByRole('heading', { level: 2 }).textContent?.trim()).toBe(
      firstCard.title.it,
    );

    // Close via Escape and confirm focus returns to card 0
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(
      root.querySelector('[data-action="open-card"][data-card-index="0"]'),
    );

    // Can still continue drawing card 4 after inspecting mid-reading
    fireEvent.click(root.querySelector('.btn--primary[data-action="draw-one"]')!);
    expect(root.querySelectorAll('[data-action="open-card"]')).toHaveLength(4);
  });

  it('resets the spread and reshuffles when clicking New Reading', () => {
    mountBookclubTarotApp({
      root,
      storage: createMemoryStorage(),
      rng: deterministicRng(),
    });

    fireEvent.click(root.querySelector('[data-action="quick-deal"][data-count="5"]')!);
    expect(root.querySelectorAll('[data-action="open-card"]')).toHaveLength(5);

    fireEvent.click(root.querySelector('[data-action="reset-reading"]')!);
    expect(root.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(root.querySelector('[data-testid="drawn-counter"]')?.textContent?.trim()).toBe(
      '0 di 5 carte pescate',
    );
    expect(root.querySelectorAll('[data-action="quick-deal"]')).toHaveLength(5);
  });
});
