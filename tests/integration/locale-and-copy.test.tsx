import { act, cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { getCardById } from '../../src/data/deck';
import type { CardId } from '../../src/domain/types';
import { COPY_TOAST_DURATION_MS } from '../../src/hooks/useReadingSession';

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

function switchLocaleViaSettings(container: HTMLElement, locale: 'it' | 'en') {
  fireEvent.click(container.querySelector('[data-mode="settings"]')!);
  fireEvent.click(
    container.querySelector(
      `[data-action="settings-set-locale"][data-locale="${locale}"]`,
    )!,
  );
  fireEvent.click(container.querySelector('[data-mode="reading"]')!);
}

afterEach(() => {
  cleanup();
});

describe('Integration — Bilingual IT/EN Switching, Reload Persistence & Copy Guide (US1, US3)', () => {
  it('defaults to Italian, switches live to English preserving spread & dialog, and persists across reload', () => {
    const storage = createMemoryStorage();
    const { container, unmount } = render(<BookclubTarotApp storage={storage} />);

    expect(document.documentElement.lang).toBe('it');
    expect(container.querySelector('h1')?.textContent?.trim()).toBe('Book Club Tarot');
    expect(container.querySelector('footer.tarot-footer')).toBeNull();
    expect(container.querySelector('.lang-switch')).toBeNull();
    expect(container.textContent).not.toContain('22 Arcani Maggiori per lettori curiosi');
    expect(container.textContent).not.toContain('Tocca per pescare');

    // Draw 3 cards and open the first card
    expect(container.querySelector('[data-action="quick-deal"]')).toBeNull();
    expect(container.querySelector('[data-action="draw-all"]')?.textContent).toContain(
      'Pesca Tutte',
    );
    drawCards(container, 3);

    // Retained domain-specific labels remain visible in Italian
    expect(
      container.querySelector('[data-action="toggle-face-down"]')?.textContent,
    ).toContain('Pesca coperte');
    expect(
      container.querySelector('[data-action="pick-table-icebreaker"]')?.textContent,
    ).toContain('Spunto casuale');

    const firstBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="0"]',
    )!;
    const firstId = firstBtn.dataset.cardId as CardId;
    const firstCard = getCardById(firstId);
    fireEvent.click(firstBtn);

    const dialog = container.querySelector<HTMLDialogElement>('dialog.tarot-dialog')!;
    expect(dialog.querySelector('h2')?.textContent?.trim()).toBe(firstCard.title.it);
    expect(dialog.querySelector('.modifier-section-hint')).toBeNull();
    expect(
      dialog.querySelector('[data-action="redraw-detail-card"]')?.textContent,
    ).toContain('Ripesca carta');
    expect(
      dialog.querySelector('[data-action="close-dialog"]')?.getAttribute('title'),
    ).toBe('Chiudi');

    // Switch language to English via Settings, return to Reading, and reopen card 0
    switchLocaleViaSettings(container, 'en');
    expect(document.documentElement.lang).toBe('en');
    expect(container.querySelector('h1')?.textContent?.trim()).toBe('Bookclub Tarot');
    expect(container.querySelector('footer.tarot-footer')).toBeNull();
    expect(container.textContent).not.toContain('Tap to draw');
    expect(container.textContent).not.toContain('View hints');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(3);

    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    expect(dialog.querySelector('h2')?.textContent?.trim()).toBe(firstCard.title.en);

    // Icon-only tooltips & aria-labels and retained domain labels update live to English
    expect(
      dialog.querySelector('[data-action="close-dialog"]')?.getAttribute('title'),
    ).toBe('Close');
    expect(dialog.querySelector('[data-action="prev-card"]')?.getAttribute('title')).toBe(
      'Previous card',
    );
    expect(dialog.querySelector('[data-action="next-card"]')?.getAttribute('title')).toBe(
      'Next card',
    );
    expect(
      dialog.querySelector('[data-action="redraw-detail-card"]')?.textContent,
    ).toContain('Redraw card');
    expect(container.querySelector('[data-action="draw-all"]')?.textContent).toContain(
      'Draw All',
    );
    expect(
      container.querySelector('[data-action="draw-all"]')?.getAttribute('aria-label'),
    ).toContain('2 remaining');
    expect(
      container.querySelector('[data-action="toggle-face-down"]')?.textContent,
    ).toContain('Deal face-down');
    expect(
      container.querySelector('[data-action="pick-table-icebreaker"]')?.textContent,
    ).toContain('Random Icebreaker');
    expect(
      container
        .querySelector('[data-action="redraw-card"][data-card-index="0"]')
        ?.getAttribute('title'),
    ).toBe('Redraw');

    // Simulate page reload into a fresh React mount with the same storage
    unmount();
    const secondRender = render(<BookclubTarotApp storage={storage} />);

    expect(document.documentElement.lang).toBe('en');
    const restoredCards = secondRender.container.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-card"]',
    );
    expect(restoredCards).toHaveLength(3);
    expect(restoredCards[0]?.dataset.cardId).toBe(firstId);
  });

  it('copies formatted discussion guide in active language, shows a brief auto-dismissing popup toast, and renders icon-only utility buttons', async () => {
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} copyFn={copyFn} />,
    );

    drawCards(container, 2);

    // Presentation, Share Link, Copy Guide, and Refresh buttons are accessible icon-only triggers
    for (const selector of [
      '[data-action="toggle-presentation"]',
      '[data-action="share-spread"]',
      '[data-action="copy-guide"]',
      '[data-action="reset-reading"]',
    ]) {
      const btn = container.querySelector<HTMLButtonElement>(selector)!;
      expect(btn.querySelector('svg')).not.toBeNull();
      expect(btn.textContent?.trim()).toBe('');
      expect(btn.getAttribute('aria-label')?.length).toBeGreaterThan(0);
      expect(btn.getAttribute('title')?.length).toBeGreaterThan(0);
    }

    vi.useFakeTimers();
    try {
      await act(async () => {
        fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);
        await Promise.resolve();
      });

      expect(copyFn).toHaveBeenCalledTimes(1);
      expect(copyFn.mock.calls[0]?.[0]).toContain('Tarocchi del Book Club');
      expect(
        container.querySelector('[data-testid="copy-status-banner"]')?.textContent,
      ).toContain('Guida copiata negli appunti');

      // Toast auto-dismisses after COPY_TOAST_DURATION_MS (and exit transition completes)
      await act(async () => {
        vi.advanceTimersByTime(COPY_TOAST_DURATION_MS);
      });
      await act(async () => {
        vi.advanceTimersByTime(500);
      });
      expect(container.querySelector('[data-testid="copy-status-banner"]')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('opens an accessible selectable-text fallback dialog when clipboard access is blocked and live-updates locale', async () => {
    const copyFn = vi.fn().mockResolvedValue(false);
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} copyFn={copyFn} />,
    );

    drawCards(container, 2);
    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);

    await waitFor(() => {
      const fallbackDialog = container.querySelector<HTMLDialogElement>(
        'dialog.tarot-dialog--compact',
      );
      expect(fallbackDialog?.hasAttribute('open')).toBe(true);
      const closeBtn = fallbackDialog?.querySelector<HTMLButtonElement>(
        '[data-action="close-fallback"]',
      );
      expect(closeBtn?.textContent?.trim()).toBe('');
      expect(closeBtn?.querySelector('svg')).not.toBeNull();
      expect(closeBtn?.getAttribute('aria-label')).toBe('Chiudi');
      expect(closeBtn?.getAttribute('title')).toBe('Chiudi');
      const textarea =
        fallbackDialog?.querySelector<HTMLTextAreaElement>('.fallback-textarea');
      expect(textarea?.value).toContain('Tarocchi del Book Club');
    });

    // Switch language to English via Settings and reopen copy fallback dialog to verify English copy & tooltip
    fireEvent.click(container.querySelector('[data-action="close-fallback"]')!);
    switchLocaleViaSettings(container, 'en');
    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);
    await waitFor(() => {
      const textarea = container.querySelector<HTMLTextAreaElement>('.fallback-textarea');
      expect(textarea?.value).toContain('Bookclub Tarot');
    });
    expect(
      container.querySelector('[data-action="close-fallback"]')?.getAttribute('title'),
    ).toBe('Close');
  });

  it('recovers silently to an empty Italian table when stored session JSON is corrupted', () => {
    const storage = createMemoryStorage();
    storage.setItem('bookclub-tarot:reading:v1', '{not-valid-json');

    const { container } = render(<BookclubTarotApp storage={storage} />);
    expect(document.documentElement.lang).toBe('it');
    expect(container.querySelector('[data-testid="drawn-counter"]')).toBeNull();
    expect(container.querySelector('[data-testid="deck-cue"]')).toBeNull();
    expect(
      container
        .querySelector('.deck-stack-btn[data-action="draw-one"]')
        ?.getAttribute('aria-label'),
    ).toContain('Pesca la prossima');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
  });

  it('copies a complete bilingual Discussion Guide for mixed-deck "Tutti" / "All" readings (013 US2)', async () => {
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        copyFn={copyFn}
        shareHash="#r=1.it.c00:s,w14,w09h.a"
      />,
    );

    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);
    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(1);
    });
    const itGuide = copyFn.mock.calls[0]?.[0] as string;
    expect(itGuide).toContain(
      '✦ Tarocchi del Book Club (Tutti) — Guida alla Discussione (2/5 carte) ✦',
    );
    expect(itGuide).toContain(getCardById('classic-00-fool').title.it);
    expect(itGuide).toContain(getCardById('writers-14-calvino').title.it);
    expect(itGuide).not.toContain(getCardById('writers-09-woolf').title.it);

    switchLocaleViaSettings(container, 'en');
    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);
    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(2);
    });
    const enGuide = copyFn.mock.calls[1]?.[0] as string;
    expect(enGuide).toContain('✦ Bookclub Tarot (All) — Discussion Guide (2/5 cards) ✦');
    expect(enGuide).toContain(getCardById('classic-00-fool').title.en);
    expect(enGuide).toContain(getCardById('writers-14-calvino').title.en);
  });
});
