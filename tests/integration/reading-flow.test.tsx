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

function drawCards(container: HTMLElement, count: number) {
  const deckBtn = container.querySelector<HTMLButtonElement>(
    '.deck-stack-btn[data-action="draw-one"]',
  )!;
  for (let i = 0; i < count; i += 1) {
    fireEvent.click(deckBtn);
  }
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

    // Quick-spread preset buttons are completely replaced by a single "Pesca Tutte" button
    expect(container.querySelector('[data-action="quick-deal"]')).toBeNull();
    expect(container.textContent).not.toContain('Stesa rapida');
    const drawAllBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="draw-all"]',
    )!;
    expect(drawAllBtn).not.toBeNull();
    expect(drawAllBtn.textContent).toContain('Pesca Tutte');
    expect(drawAllBtn.disabled).toBe(false);

    // Draw 3 cards from the tabletop deck
    drawCards(container, 3);
    expect(drawAllBtn.disabled).toBe(false);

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

  it('fills all remaining slots via Pesca Tutte from both empty and partial spreads, disables at 5, and re-enables on New Reading', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const getDrawAllBtn = () =>
      container.querySelector<HTMLButtonElement>('[data-action="draw-all"]')!;

    // Draw all 5 from empty table
    fireEvent.click(getDrawAllBtn());
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(5);
    expect(getDrawAllBtn().disabled).toBe(true);

    // Reset button is an icon-only circular refresh trigger with accessible label
    const resetBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="reset-reading"]',
    )!;
    expect(resetBtn.getAttribute('aria-label')).toBe('Nuova Lettura');
    expect(resetBtn.textContent?.trim()).toBe('');
    expect(resetBtn.querySelector('svg')).not.toBeNull();

    // Reset reading clears cards and re-enables Pesca Tutte and tabletop deck
    fireEvent.click(resetBtn);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(container.querySelector('[data-testid="drawn-counter"]')).toBeNull();
    expect(container.querySelector('[data-testid="deck-cue"]')).toBeNull();
    expect(container.querySelector('[data-action="quick-deal"]')).toBeNull();
    expect(getDrawAllBtn().disabled).toBe(false);
    expect(
      container.querySelector<HTMLButtonElement>(
        '.deck-stack-btn[data-action="draw-one"]',
      )?.disabled,
    ).toBe(false);

    // Draw 2 cards manually, attach modifier to card 0, then click Pesca Tutte -> preserves cards 0..1 and fills slots 3..5
    drawCards(container, 2);
    fireEvent.change(
      container.querySelector('[data-action="select-modifier"][data-card-index="0"]')!,
      { target: { value: 'setting' } },
    );
    const firstTwoIds = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));

    fireEvent.click(getDrawAllBtn());
    const allFiveIds = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(allFiveIds).toHaveLength(5);
    expect(allFiveIds.slice(0, 2)).toEqual(firstTwoIds);
    expect(new Set(allFiveIds).size).toBe(5);
    expect(
      (
        container.querySelector(
          '[data-action="select-modifier"][data-card-index="0"]',
        ) as HTMLSelectElement
      ).value,
    ).toBe('setting');
    expect(getDrawAllBtn().disabled).toBe(true);
  });

  it('starts drawn cards with no modifier by default and lets users pick, randomize, or toggle off per-card modifiers', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    drawCards(container, 2);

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

    drawCards(container, 2);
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

  it('defaults to Classic deck, switches via dropdown to Famous Writers with clean table reset, preserves preferences, and persists across reload (011 US1)', async () => {
    const storage = createMemoryStorage();
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container, unmount } = render(
      <BookclubTarotApp
        storage={storage}
        rng={deterministicRng()}
        copyFn={copyFn}
        baseHref="https://bookclub.example/tarot/"
      />,
    );

    const deckSelect = container.querySelector<HTMLSelectElement>(
      '[data-testid="reading-deck-select"]',
    )!;
    expect(deckSelect).not.toBeNull();
    expect(deckSelect.value).toBe('classic');
    expect(
      container.querySelector<HTMLImageElement>('.deck-stack-img')?.getAttribute('src'),
    ).toBe('./cards/classic/card-back.webp');

    // Draw 2 Classic cards & toggle deal face-down ON
    drawCards(container, 2);
    expect(
      Array.from(container.querySelectorAll('[data-action="open-card"]')).every((el) =>
        el.getAttribute('data-card-id')?.startsWith('classic-'),
      ),
    ).toBe(true);
    fireEvent.click(container.querySelector('[data-action="toggle-face-down"]')!);

    // Re-selecting Classic is a no-op (keeps the 2 drawn cards untouched)
    fireEvent.change(deckSelect, { target: { value: 'classic' } });
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(2);

    // Switching to Famous Writers resets table cleanly, updates card back, preserves dealFaceDown
    fireEvent.change(deckSelect, { target: { value: 'writers' } });
    expect(deckSelect.value).toBe('writers');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(
      container.querySelector<HTMLImageElement>('.deck-stack-img')?.getAttribute('src'),
    ).toBe('./cards/writers/card-back.webp');
    expect(
      container
        .querySelector('[data-action="toggle-face-down"]')
        ?.getAttribute('aria-checked'),
    ).toBe('true');

    // Turn face-down off, draw all 5 Writers cards, share & copy guide
    fireEvent.click(container.querySelector('[data-action="toggle-face-down"]')!);
    fireEvent.click(container.querySelector('[data-action="draw-all"]')!);
    const writerCardIds = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(writerCardIds).toHaveLength(5);
    expect(new Set(writerCardIds).size).toBe(5);
    expect(writerCardIds.every((id) => id?.startsWith('writers-'))).toBe(true);

    fireEvent.click(container.querySelector('[data-action="share-spread"]')!);
    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(1);
    });
    expect(copyFn.mock.calls[0]?.[0]).toMatch(
      /^https:\/\/bookclub\.example\/tarot\/#r=1\.it\.w\d{2}(,w\d{2}){4}$/,
    );

    // Reload restores Famous Writers deck and the exact 5 writer cards
    unmount();
    const second = render(
      <BookclubTarotApp storage={storage} rng={deterministicRng()} />,
    );
    expect(
      second.container.querySelector<HTMLSelectElement>(
        '[data-testid="reading-deck-select"]',
      )?.value,
    ).toBe('writers');
    expect(
      Array.from(second.container.querySelectorAll('[data-action="open-card"]')).map(
        (el) => el.getAttribute('data-card-id'),
      ),
    ).toEqual(writerCardIds);
  });

  it('offers "Tutti" / "All" in the Reading dropdown, draws & redraws across all decks, persists across reload, and supports full mixed-deck table interactions (013 US1, US2, US3)', async () => {
    const storage = createMemoryStorage();
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container, unmount } = render(
      <BookclubTarotApp
        storage={storage}
        rng={deterministicRng()}
        copyFn={copyFn}
        baseHref="https://bookclub.example/tarot/"
      />,
    );

    const deckSelect = container.querySelector<HTMLSelectElement>(
      '[data-testid="reading-deck-select"]',
    )!;
    const optionValues = Array.from(deckSelect.options).map((o) => o.value);
    const optionLabelsIt = Array.from(deckSelect.options).map((o) => o.textContent);
    expect(deckSelect.value).toBe('classic');
    expect(optionValues).toEqual(['classic', 'writers', 'all']);
    expect(optionLabelsIt).toContain('Tutti');

    // Draw 1 Classic card & toggle face-down ON, then switch to "Tutti"
    drawCards(container, 1);
    fireEvent.click(container.querySelector('[data-action="toggle-face-down"]')!);
    fireEvent.change(deckSelect, { target: { value: 'all' } });

    expect(deckSelect.value).toBe('all');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(
      container
        .querySelector('[data-testid="deck-station"]')
        ?.getAttribute('data-deck-id'),
    ).toBe('all');
    expect(
      container
        .querySelector('[data-action="toggle-face-down"]')
        ?.getAttribute('aria-checked'),
    ).toBe('true');
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toContain(
      'Mazzo selezionato: Tutti.',
    );

    // Draw all 5 face-down cards -> verify each concealed card uses its own deck's card back artwork
    fireEvent.click(container.querySelector('[data-action="draw-all"]')!);
    const concealedButtons = container.querySelectorAll('[data-action="reveal-card"]');
    expect(concealedButtons).toHaveLength(5);

    // Re-selecting "all" is a no-op and preserves the 5 drawn cards
    fireEvent.change(deckSelect, { target: { value: 'all' } });
    expect(container.querySelectorAll('[data-action="reveal-card"]')).toHaveLength(5);

    const backSrcs = Array.from(
      container.querySelectorAll<HTMLImageElement>(
        '.tarot-card-face--back .tarot-card-img',
      ),
    ).map((img) => img.getAttribute('src'));
    expect(backSrcs).toHaveLength(5);
    expect(
      backSrcs.every(
        (src) =>
          src === './cards/classic/card-back.webp' ||
          src === './cards/writers/card-back.webp',
      ),
    ).toBe(true);

    // Reveal all 5 -> verify 5 unique cards, detail stepping, zoom, icebreaker, redraw & presentation mode
    fireEvent.click(container.querySelector('[data-action="reveal-all"]')!);
    const drawnIdsBeforeRedraw = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(drawnIdsBeforeRedraw).toHaveLength(5);
    expect(new Set(drawnIdsBeforeRedraw).size).toBe(5);

    // Redraw card 0 -> still 5 unique cards and 'all' remains selected
    fireEvent.click(
      container.querySelector('[data-action="redraw-card"][data-card-index="0"]')!,
    );
    const drawnIdsAfterRedraw = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(drawnIdsAfterRedraw[0]).not.toBe(drawnIdsBeforeRedraw[0]);
    expect(new Set(drawnIdsAfterRedraw).size).toBe(5);

    // Detail dialog Previous/Next stepping & full-artwork zoom
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    const detailDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(detailDialog.hasAttribute('open')).toBe(true);
    const firstTitle = detailDialog.querySelector('#card-detail-title')?.textContent;
    fireEvent.click(detailDialog.querySelector('[data-action="next-card"]')!);
    expect(detailDialog.querySelector('#card-detail-title')?.textContent).not.toBe(
      firstTitle,
    );
    fireEvent.click(detailDialog.querySelector('[data-action="zoom-artwork"]')!);
    expect(
      container
        .querySelector('dialog[aria-labelledby="lightbox-card-title"]')
        ?.hasAttribute('open'),
    ).toBe(true);
    fireEvent.click(container.querySelector('[data-action="close-lightbox"]')!);
    fireEvent.click(detailDialog.querySelector('[data-action="close-dialog"]')!);

    // Table icebreaker & Presentation Mode
    fireEvent.click(container.querySelector('[data-action="pick-table-icebreaker"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight"]'),
    ).not.toBeNull();
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    expect(container.querySelector('[data-testid="reading-deck-select"]')).toBeNull();
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(5);
    fireEvent.click(container.querySelector('[data-action="exit-presentation"]')!);

    // Switch locale to EN -> dropdown option label reads "All"
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    const deckSelectEn = container.querySelector<HTMLSelectElement>(
      '[data-testid="reading-deck-select"]',
    )!;
    expect(deckSelectEn.value).toBe('all');
    expect(
      Array.from(deckSelectEn.options).find((o) => o.value === 'all')?.textContent,
    ).toBe('All');

    // Reload restores 'all' deck selection and exact 5 drawn cards
    unmount();
    const reloaded = render(
      <BookclubTarotApp storage={storage} rng={deterministicRng()} />,
    );
    expect(
      reloaded.container.querySelector<HTMLSelectElement>(
        '[data-testid="reading-deck-select"]',
      )?.value,
    ).toBe('all');
    expect(
      Array.from(reloaded.container.querySelectorAll('[data-action="open-card"]')).map(
        (el) => el.getAttribute('data-card-id'),
      ),
    ).toEqual(drawnIdsAfterRedraw);
  });
});
