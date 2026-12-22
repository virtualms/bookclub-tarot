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

afterEach(() => {
  cleanup();
});

describe('Integration — Bilingual IT/EN Switching, Reload Persistence & Copy Guide (US1, US3)', () => {
  it('defaults to Italian, switches live to English preserving spread & dialog, and persists across reload', () => {
    const storage = createMemoryStorage();
    const { container, unmount } = render(<BookclubTarotApp storage={storage} />);

    expect(document.documentElement.lang).toBe('it');
    expect(container.querySelector('h1')?.textContent?.trim()).toBe('Book Club Tarot');

    // Deal 3 cards and open the first card
    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="3"]')!,
    );
    const firstBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="0"]',
    )!;
    const firstId = firstBtn.dataset.cardId as CardId;
    const firstCard = getCardById(firstId);
    fireEvent.click(firstBtn);

    const dialog = container.querySelector<HTMLDialogElement>('dialog.tarot-dialog')!;
    expect(dialog.querySelector('h2')?.textContent?.trim()).toBe(firstCard.title.it);

    // Switch language to English while spread and dialog are active
    fireEvent.click(
      container.querySelector('[data-action="set-locale"][data-locale="en"]')!,
    );
    expect(document.documentElement.lang).toBe('en');
    expect(container.querySelector('h1')?.textContent?.trim()).toBe('Bookclub Tarot');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(3);
    expect(dialog.querySelector('h2')?.textContent?.trim()).toBe(firstCard.title.en);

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

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
    );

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

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
    );
    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);

    await waitFor(() => {
      const fallbackDialog = container.querySelector<HTMLDialogElement>(
        'dialog.tarot-dialog--compact',
      );
      expect(fallbackDialog?.hasAttribute('open')).toBe(true);
      const textarea =
        fallbackDialog?.querySelector<HTMLTextAreaElement>('.fallback-textarea');
      expect(textarea?.value).toContain('Tarocchi del Book Club');
    });

    // Switch language while fallback dialog is open and verify content updates seamlessly
    fireEvent.click(
      container.querySelector('[data-action="set-locale"][data-locale="en"]')!,
    );
    const textarea = container.querySelector<HTMLTextAreaElement>('.fallback-textarea');
    expect(textarea?.value).toContain('Bookclub Tarot');
  });

  it('recovers silently to an empty Italian table when stored session JSON is corrupted', () => {
    const storage = createMemoryStorage();
    storage.setItem('bookclub-tarot:reading:v1', '{not-valid-json');

    const { container } = render(<BookclubTarotApp storage={storage} />);
    expect(document.documentElement.lang).toBe('it');
    expect(container.querySelector('[data-testid="drawn-counter"]')).toBeNull();
    expect(container.querySelector('[data-testid="deck-cue"]')?.textContent).toContain(
      'Tocca per pescare',
    );
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
  });
});
