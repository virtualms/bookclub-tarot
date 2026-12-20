import { fireEvent, waitFor } from '@testing-library/dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCardById } from '../../src/data/deck';
import type { CardId } from '../../src/domain/types';
import { mountBookclubTarotApp } from '../../src/ui/app-controller';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

describe('Integration — Bilingual IT/EN Switching, Reload Persistence & Copy Guide (US3, US4)', () => {
  let root: HTMLDivElement;

  beforeEach(() => {
    document.body.innerHTML = '';
    root = document.createElement('div');
    document.body.appendChild(root);
  });

  it('defaults to Italian, switches live to English preserving spread & dialog, and persists across reload', () => {
    const storage = createMemoryStorage();
    mountBookclubTarotApp({ root, storage });

    expect(document.documentElement.lang).toBe('it');
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Tarocchi del Book Club');

    // Deal 3 cards and open the first card
    fireEvent.click(root.querySelector('[data-action="quick-deal"][data-count="3"]')!);
    const firstBtn = root.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="0"]',
    )!;
    const firstId = firstBtn.dataset.cardId as CardId;
    const firstCard = getCardById(firstId);
    fireEvent.click(firstBtn);

    const dialog = root.querySelector<HTMLDialogElement>('dialog.tarot-dialog')!;
    expect(dialog.querySelector('h2')?.textContent?.trim()).toBe(firstCard.title.it);

    // Switch language to English while spread and dialog are active
    fireEvent.click(root.querySelector('[data-action="set-locale"][data-locale="en"]')!);
    expect(document.documentElement.lang).toBe('en');
    expect(root.querySelector('h1')?.textContent?.trim()).toBe('Bookclub Tarot');
    expect(root.querySelectorAll('[data-action="open-card"]')).toHaveLength(3);
    expect(dialog.querySelector('h2')?.textContent?.trim()).toBe(firstCard.title.en);

    // Simulate page reload into a fresh root with the same storage
    const secondRoot = document.createElement('div');
    document.body.appendChild(secondRoot);
    mountBookclubTarotApp({ root: secondRoot, storage });

    expect(document.documentElement.lang).toBe('en');
    const restoredCards = secondRoot.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-card"]',
    );
    expect(restoredCards).toHaveLength(3);
    expect(restoredCards[0]?.dataset.cardId).toBe(firstId);
  });

  it('copies formatted discussion guide in active language and shows confirmation', async () => {
    const copyFn = vi.fn().mockResolvedValue(true);
    mountBookclubTarotApp({
      root,
      storage: createMemoryStorage(),
      copyFn,
    });

    fireEvent.click(root.querySelector('[data-action="quick-deal"][data-count="2"]')!);
    fireEvent.click(root.querySelector('[data-action="copy-guide"]')!);

    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(1);
    });
    expect(copyFn.mock.calls[0]?.[0]).toContain('Tarocchi del Book Club');
    expect(root.querySelector('.status-banner')?.textContent).toContain(
      'Guida copiata negli appunti',
    );
  });

  it('opens an accessible selectable-text fallback dialog when clipboard access is blocked', async () => {
    const copyFn = vi.fn().mockResolvedValue(false);
    mountBookclubTarotApp({
      root,
      storage: createMemoryStorage(),
      copyFn,
    });

    fireEvent.click(root.querySelector('[data-action="quick-deal"][data-count="2"]')!);
    fireEvent.click(root.querySelector('[data-action="copy-guide"]')!);

    await waitFor(() => {
      const fallbackDialog = root.querySelector<HTMLDialogElement>(
        'dialog.tarot-dialog--compact',
      );
      expect(fallbackDialog?.hasAttribute('open')).toBe(true);
      const textarea =
        fallbackDialog?.querySelector<HTMLTextAreaElement>('.fallback-textarea');
      expect(textarea?.value).toContain('Tarocchi del Book Club');
    });
  });
});
