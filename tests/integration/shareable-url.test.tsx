import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { STORAGE_KEY, loadReadingSession } from '../../src/storage/session-storage';

function createMemoryStorage(initial: Record<string, string> = {}) {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

function deterministicRng() {
  let step = 0;
  return () => {
    step += 1;
    return ((step * 29) % 97) / 97;
  };
}

describe('Integration — Shareable Reading Link (US1)', () => {
  afterEach(() => {
    cleanup();
    window.history.replaceState(null, '', '/');
    vi.restoreAllMocks();
  });

  it('hides Share Spread on an empty table, copies a compact shareable URL with modifiers & concealed state, and opens fallback on clipboard failure', async () => {
    const storage = createMemoryStorage();
    const copyFn = vi.fn().mockResolvedValue(true);

    const { container, rerender } = render(
      <BookclubTarotApp
        storage={storage}
        rng={deterministicRng()}
        copyFn={copyFn}
        baseHref="https://bookclub.example/tarot/"
      />,
    );

    expect(container.querySelector('[data-action="share-spread"]')).toBeNull();

    // Draw 1 face-up card with modifier, then enable face-down and draw a 2nd concealed card
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.change(
      container.querySelector('[data-action="select-modifier"][data-card-index="0"]')!,
      { target: { value: 'turning-point' } },
    );
    fireEvent.click(container.querySelector('[data-action="toggle-face-down"]')!);
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    fireEvent.click(container.querySelector('[data-mode="reading"]')!);

    const shareBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="share-spread"]',
    )!;
    expect(shareBtn).not.toBeNull();
    fireEvent.click(shareBtn);

    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(1);
    });

    const copiedUrl = copyFn.mock.calls[0]![0] as string;
    expect(copiedUrl).toMatch(
      /^https:\/\/bookclub\.example\/tarot\/#r=1\.en\.c\d{2}:t,c\d{2}h$/,
    );
    expect(container.querySelector('[data-testid="share-status-banner"]')).not.toBeNull();

    // Blocked clipboard opens fallback dialog with share link and restores focus to Share button on close
    const blockedCopy = vi.fn().mockResolvedValue(false);
    rerender(
      <BookclubTarotApp
        storage={storage}
        rng={deterministicRng()}
        copyFn={blockedCopy}
        baseHref="https://bookclub.example/tarot/"
      />,
    );

    fireEvent.click(container.querySelector('[data-action="share-spread"]')!);
    await waitFor(() => {
      const dialog = container.querySelector('dialog.tarot-dialog--compact');
      expect(dialog?.hasAttribute('open')).toBe(true);
    });

    const textarea = container.querySelector<HTMLTextAreaElement>('.fallback-textarea')!;
    expect(textarea.value).toBe(copiedUrl);

    fireEvent.click(container.querySelector('[data-action="close-fallback"]')!);
    expect(document.activeElement).toBe(
      container.querySelector('[data-action="share-spread"]'),
    );
  });

  it('hydrates an incoming share hash over stale localStorage, persists it, and clears the hash via replaceState on edit without pushState', () => {
    const staleStorage = createMemoryStorage({
      [STORAGE_KEY]: JSON.stringify({
        version: 1,
        locale: 'it',
        drawnCardIds: ['00-fool'],
        modifiers: ['setting'],
      }),
    });

    window.history.replaceState(null, '', '/#r=1.en.09:c,16h:n,21');
    const replaceSpy = vi.spyOn(window.history, 'replaceState');
    const pushSpy = vi.spyOn(window.history, 'pushState');

    const { container } = render(
      <BookclubTarotApp storage={staleStorage} rng={deterministicRng()} />,
    );

    expect(document.documentElement.lang).toBe('en');
    const openCards = container.querySelectorAll('[data-action="open-card"]');
    const concealedCards = container.querySelectorAll('[data-action="reveal-card"]');
    expect(openCards).toHaveLength(2);
    expect(concealedCards).toHaveLength(1);
    expect(openCards[0]?.getAttribute('data-card-id')).toBe('classic-09-hermit');
    expect(openCards[1]?.getAttribute('data-card-id')).toBe('classic-21-world');

    // Hydrated shared spread was saved to storage immediately
    expect(loadReadingSession(staleStorage).deckId).toBe('classic');
    expect(loadReadingSession(staleStorage).drawnCardIds).toEqual([
      'classic-09-hermit',
      'classic-16-tower',
      'classic-21-world',
    ]);
    expect(loadReadingSession(staleStorage).revealed).toEqual([true, false, true]);

    // First user edit clears incoming #r= hash via replaceState (never pushState)
    fireEvent.click(concealedCards[0]!);
    expect(replaceSpy).toHaveBeenCalled();
    expect(pushSpy).not.toHaveBeenCalled();
    expect(window.location.hash).toBe('');
    expect(loadReadingSession(staleStorage).revealed).toEqual([true, true, true]);
  });

  it('recovers cleanly from invalid or partial share hashes and displays a dismissible warning notice', async () => {
    const storage = createMemoryStorage();
    const { container, unmount } = render(
      <BookclubTarotApp
        storage={storage}
        rng={deterministicRng()}
        shareHash="#r=1.it.00:s,00:t,99,16:n"
      />,
    );

    const notice = container.querySelector('[data-testid="share-invalid-notice"]');
    expect(notice).not.toBeNull();
    const dismissNoticeBtn = notice!.querySelector<HTMLButtonElement>(
      '[data-action="dismiss-share-notice"]',
    )!;
    expect(dismissNoticeBtn.textContent?.trim()).toBe('');
    expect(dismissNoticeBtn.querySelector('svg')).not.toBeNull();
    expect(dismissNoticeBtn.getAttribute('aria-label')).toBe('Chiudi avviso');
    expect(dismissNoticeBtn.getAttribute('title')).toBe('Chiudi avviso');
    const openCards = container.querySelectorAll('[data-action="open-card"]');
    expect(openCards).toHaveLength(2);
    expect(openCards[0]?.getAttribute('data-card-id')).toBe('classic-00-fool');
    expect(openCards[1]?.getAttribute('data-card-id')).toBe('classic-16-tower');

    fireEvent.click(dismissNoticeBtn);
    await waitFor(() => {
      expect(container.querySelector('[data-testid="share-invalid-notice"]')).toBeNull();
    });

    unmount();

    // Completely broken hash falls back to an empty valid table with notice
    const { container: brokenContainer } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        shareHash="#r=broken-payload"
      />,
    );
    expect(
      brokenContainer.querySelector('[data-testid="share-invalid-notice"]'),
    ).not.toBeNull();
    expect(brokenContainer.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(
      brokenContainer.querySelectorAll('[data-action="draw-from-slot"]'),
    ).toHaveLength(5);
  });

  it('hydrates valid and partial share hashes when navigating via same-tab hashchange', () => {
    const storage = createMemoryStorage();
    const { container } = render(
      <BookclubTarotApp storage={storage} rng={deterministicRng()} />,
    );

    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);

    // Same-tab navigation to valid English share hash
    window.history.replaceState(null, '', '/#r=1.en.01:c,19:r');
    fireEvent(window, new Event('hashchange'));

    expect(document.documentElement.lang).toBe('en');
    const cards = container.querySelectorAll('[data-action="open-card"]');
    expect(cards).toHaveLength(2);
    expect(cards[0]?.getAttribute('data-card-id')).toBe('classic-01-magician');
    expect(cards[1]?.getAttribute('data-card-id')).toBe('classic-19-sun');
    expect(container.querySelector('[data-testid="share-invalid-notice"]')).toBeNull();

    // Same-tab navigation to Famous Writers share hash switches deck & hydrates writers cards
    window.history.replaceState(null, '', '/#r=1.it.w00:s,w14:r');
    fireEvent(window, new Event('hashchange'));

    expect(
      (
        container.querySelector(
          '[data-testid="reading-deck-select"]',
        ) as HTMLSelectElement
      ).value,
    ).toBe('writers');
    const writerCards = container.querySelectorAll('[data-action="open-card"]');
    expect(writerCards).toHaveLength(2);
    expect(writerCards[0]?.getAttribute('data-card-id')).toBe('writers-00-cervantes');
    expect(writerCards[1]?.getAttribute('data-card-id')).toBe('writers-14-calvino');

    // Same-tab navigation to partial/malformed hash recovers cleanly with notice
    window.history.replaceState(null, '', '/#r=1.it.09,09,99');
    fireEvent(window, new Event('hashchange'));

    expect(
      container.querySelector('[data-testid="share-invalid-notice"]'),
    ).not.toBeNull();
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(1);
    expect(
      container.querySelector('[data-action="open-card"]')?.getAttribute('data-card-id'),
    ).toBe('classic-09-hermit');
  });

  it('creates and hydrates mixed-deck and single-deck-by-chance "all" shareable URLs cleanly with zero false warnings (013 US2)', async () => {
    const storage = createMemoryStorage();
    const copyFn = vi.fn().mockResolvedValue(true);

    const { container, unmount } = render(
      <BookclubTarotApp
        storage={storage}
        rng={deterministicRng()}
        copyFn={copyFn}
        baseHref="https://bookclub.example/tarot/"
        shareHash="#r=1.it.c00:s,w14h,w22:r.a"
      />,
    );

    // Mixed-deck .a link hydrates cleanly under 'all' with zero invalid-link warning
    expect(container.querySelector('[data-testid="share-invalid-notice"]')).toBeNull();
    expect(
      container.querySelector<HTMLSelectElement>('[data-testid="reading-deck-select"]')
        ?.value,
    ).toBe('all');
    const openCards = container.querySelectorAll('[data-action="open-card"]');
    const concealedCards = container.querySelectorAll('[data-action="reveal-card"]');
    expect(openCards).toHaveLength(2);
    expect(concealedCards).toHaveLength(1);
    expect(openCards[0]?.getAttribute('data-card-id')).toBe('classic-00-fool');
    expect(openCards[1]?.getAttribute('data-card-id')).toBe('writers-22-tolkien');
    expect(loadReadingSession(storage).deckId).toBe('all');

    // Re-sharing from 'all' mode emits the .a suffix
    fireEvent.click(container.querySelector('[data-action="share-spread"]')!);
    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(1);
    });
    expect(copyFn.mock.calls[0]?.[0]).toBe(
      'https://bookclub.example/tarot/#r=1.it.c00:s,w14h,w22:r.a',
    );

    unmount();

    // 3-part mixed-deck share URL (without .a) also restores 'all' cleanly
    const second = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        shareHash="#r=1.en.c09:c,w14:r"
      />,
    );
    expect(
      second.container.querySelector('[data-testid="share-invalid-notice"]'),
    ).toBeNull();
    expect(
      second.container.querySelector<HTMLSelectElement>(
        '[data-testid="reading-deck-select"]',
      )?.value,
    ).toBe('all');
    expect(
      Array.from(second.container.querySelectorAll('[data-action="open-card"]')).map(
        (el) => el.getAttribute('data-card-id'),
      ),
    ).toEqual(['classic-09-hermit', 'writers-14-calvino']);
    second.unmount();

    // Single-deck-by-chance .a share URL preserves 'all' mode
    const third = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        shareHash="#r=1.it.c09.a"
      />,
    );
    expect(
      third.container.querySelector('[data-testid="share-invalid-notice"]'),
    ).toBeNull();
    expect(
      third.container.querySelector<HTMLSelectElement>(
        '[data-testid="reading-deck-select"]',
      )?.value,
    ).toBe('all');
    third.unmount();

    // Partial mixed-deck share URL recovers valid mixed-deck cards under 'all' with notice
    const fourth = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        shareHash="#r=1.it.c00:s,w14,c99"
      />,
    );
    expect(
      fourth.container.querySelector('[data-testid="share-invalid-notice"]'),
    ).not.toBeNull();
    expect(
      fourth.container.querySelector<HTMLSelectElement>(
        '[data-testid="reading-deck-select"]',
      )?.value,
    ).toBe('all');
    expect(
      Array.from(fourth.container.querySelectorAll('[data-action="open-card"]')).map(
        (el) => el.getAttribute('data-card-id'),
      ),
    ).toEqual(['classic-00-fool', 'writers-14-calvino']);
  });
});
