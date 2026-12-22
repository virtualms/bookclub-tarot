import { cleanup, fireEvent, render, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { getCardById } from '../../src/data/deck';
import type { CardId } from '../../src/domain/types';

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

afterEach(() => {
  cleanup();
});

describe('Integration — Drawing Flow & Card Detail Inspection (US1, US2, US3)', () => {
  it('draws 1 to 5 unique cards incrementally and blocks a 6th draw', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const getDrawButton = () =>
      container.querySelector<HTMLButtonElement>(
        '.deck-stack-btn[data-action="draw-one"]',
      )!;

    // Drawn-counter text, redundant upper draw CTA, and deck/empty-slot draw prompts are removed
    expect(container.querySelector('[data-testid="drawn-counter"]')).toBeNull();
    expect(
      container.querySelector('section.deck-altar [data-action="draw-one"]'),
    ).toBeNull();
    expect(container.querySelector('[data-testid="deck-station"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="deck-cue"]')).toBeNull();
    expect(container.textContent).not.toContain('Tocca per pescare');
    expect(container.textContent).not.toContain('Tap to draw');
    expect(getDrawButton().getAttribute('aria-label')).toContain('Pesca la prossima');
    expect(getDrawButton().getAttribute('title')).toContain('Pesca la prossima');

    // Empty slots display only the subtle celestial emblem (no instructional cue text)
    const emptySlots = container.querySelectorAll<HTMLButtonElement>(
      '[data-action="draw-from-slot"]',
    );
    expect(emptySlots).toHaveLength(5);
    emptySlots.forEach((slotBtn) => {
      expect(slotBtn.querySelector('.empty-slot-cue')).toBeNull();
      expect(slotBtn.getAttribute('aria-label')).toContain('Slot');
    });

    for (let i = 1; i <= 5; i += 1) {
      fireEvent.click(getDrawButton());
      const cards = container.querySelectorAll<HTMLButtonElement>(
        '[data-action="open-card"]',
      );
      expect(cards).toHaveLength(i);
    }

    const drawnIds = Array.from(
      container.querySelectorAll<HTMLButtonElement>('[data-action="open-card"]'),
    ).map((btn) => btn.dataset.cardId);
    expect(new Set(drawnIds).size).toBe(5);
    expect(getDrawButton().disabled).toBe(true);
    expect(container.querySelector('[data-testid="deck-cue"]')).toBeNull();
    expect(container.textContent).not.toContain('Stesa completa');
    expect(container.textContent).not.toContain('Apri spunti');
    expect(getDrawButton().getAttribute('aria-label')).toContain('Stesa completa');
    expect(getDrawButton().getAttribute('title')).toContain('Stesa completa');

    // Extra click cannot exceed 5 cards
    fireEvent.click(getDrawButton());
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(5);
  });

  it('opens card detail dialog with unique literary hints, navigates Prev/Next, and restores focus on close', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    // Quick-deal 3 cards
    const quickThree = container.querySelector<HTMLButtonElement>(
      '[data-action="quick-deal"][data-count="3"]',
    )!;
    fireEvent.click(quickThree);

    // Quick-deal presets disappear once cards are drawn
    expect(container.querySelector('[data-action="quick-deal"]')).toBeNull();

    const cardButtons = container.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-card"]',
    );
    expect(cardButtons).toHaveLength(3);

    const firstCardId = cardButtons[0]!.dataset.cardId as CardId;
    const secondCardId = cardButtons[1]!.dataset.cardId as CardId;
    const firstCard = getCardById(firstCardId);
    const secondCard = getCardById(secondCardId);

    // Click first card
    fireEvent.click(cardButtons[0]!);
    const dialog = container.querySelector<HTMLDialogElement>('dialog.tarot-dialog')!;
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(within(dialog).getByRole('heading', { level: 2 }).textContent?.trim()).toBe(
      firstCard.title.it,
    );
    expect(dialog.textContent).toContain(firstCard.literaryDescription.it);
    expect(dialog.querySelectorAll('.hint-item').length).toBeGreaterThanOrEqual(3);
    expect(dialog.querySelector('.modifier-section-hint')).toBeNull();

    // Header close button and footer Prev/Next controls are crisp icon-only buttons with tooltips
    const closeBtn = dialog.querySelector<HTMLButtonElement>(
      '[data-action="close-dialog"]',
    )!;
    expect(closeBtn.textContent?.trim()).toBe('');
    expect(closeBtn.querySelector('svg')).not.toBeNull();
    expect(closeBtn.getAttribute('aria-label')).toBe('Chiudi');
    expect(closeBtn.getAttribute('title')).toBe('Chiudi');

    const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-action="prev-card"]')!;
    const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-action="next-card"]')!;
    expect(prevBtn.textContent?.trim()).toBe('');
    expect(prevBtn.querySelector('svg')).not.toBeNull();
    expect(prevBtn.getAttribute('aria-label')).toBe('Carta precedente');
    expect(prevBtn.getAttribute('title')).toBe('Carta precedente');
    expect(nextBtn.textContent?.trim()).toBe('');
    expect(nextBtn.querySelector('svg')).not.toBeNull();
    expect(nextBtn.getAttribute('aria-label')).toBe('Carta successiva');
    expect(nextBtn.getAttribute('title')).toBe('Carta successiva');

    // Navigate to next card via button
    fireEvent.click(nextBtn);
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
      container.querySelector('[data-action="open-card"][data-card-index="0"]'),
    );

    // Can still continue drawing card 4 directly from the tabletop deck after inspecting mid-reading
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(4);
  });

  it('resets the spread and reshuffles when clicking New Reading', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="5"]')!,
    );
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(5);

    // Reset button is an icon-only circular refresh trigger with accessible label
    const resetBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="reset-reading"]',
    )!;
    expect(resetBtn.getAttribute('aria-label')).toBe('Nuova Lettura');
    expect(resetBtn.textContent?.trim()).toBe('');
    expect(resetBtn.querySelector('svg')).not.toBeNull();

    // Reset reading clears cards and restores quick-deal presets and enabled deck
    fireEvent.click(resetBtn);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(container.querySelector('[data-testid="drawn-counter"]')).toBeNull();
    expect(container.querySelector('[data-testid="deck-cue"]')).toBeNull();
    expect(
      container.querySelector<HTMLButtonElement>(
        '.deck-stack-btn[data-action="draw-one"]',
      )?.disabled,
    ).toBe(false);
    expect(container.querySelectorAll('[data-action="quick-deal"]')).toHaveLength(5);
  });

  it('starts drawn cards with no modifier by default and lets users pick, randomize, or toggle off per-card modifiers', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
    );

    const select0 = container.querySelector<HTMLSelectElement>(
      '[data-action="select-modifier"][data-card-index="0"]',
    )!;
    const select1 = container.querySelector<HTMLSelectElement>(
      '[data-action="select-modifier"][data-card-index="1"]',
    )!;
    expect(select0.value).toBe('');
    expect(select1.value).toBe('');

    // Select a modifier directly from the card's table selector
    fireEvent.change(select0, { target: { value: 'character' } });
    expect(select0.value).toBe('character');

    // Open detail dialog and verify the modifier badge & cue appear
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    const dialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(dialog.querySelector('.dialog-modifier-tag')?.textContent).toContain(
      'Personaggio e Motivazione',
    );

    // Clicking the active modifier chip toggles it OFF
    fireEvent.click(
      dialog.querySelector(
        '[data-action="toggle-modifier"][data-modifier-id="character"]',
      )!,
    );
    expect(select0.value).toBe('');
    expect(dialog.querySelector('.dialog-modifier-tag')).toBeNull();

    // Clicking random modifier inside dialog assigns a modifier immediately
    fireEvent.click(dialog.querySelector('[data-action="random-modifier"]')!);
    expect(select0.value).not.toBe('');
    expect(dialog.querySelector('.dialog-modifier-tag')).not.toBeNull();
  });

  it('re-mounts the live-region announcement node on consecutive identical polite announcements', async () => {
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        copyFn={copyFn}
      />,
    );

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
    );
    const liveRegion = container.querySelector('[aria-live="polite"]')!;

    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);
    await waitFor(() => {
      expect(liveRegion.textContent).toContain('Guida copiata negli appunti');
    });
    const firstAnnouncementSpan = liveRegion.querySelector('span');
    expect(firstAnnouncementSpan).not.toBeNull();

    // Triggering the exact same copy announcement a second time replaces the span node
    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);
    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(2);
      expect(liveRegion.querySelector('span')).not.toBe(firstAnnouncementSpan);
    });
    expect(liveRegion.textContent).toContain('Guida copiata negli appunti');
  });
});
