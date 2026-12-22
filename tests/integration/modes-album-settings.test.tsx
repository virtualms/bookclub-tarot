import { cleanup, fireEvent, render, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { TAROT_DECK } from '../../src/data/deck';

function createMemoryStorage() {
  const map = new Map<string, string>();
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
    return ((step * 37) % 89) / 89;
  };
}

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
  delete document.documentElement.dataset.reducedMotion;
});

describe('Integration — Alchemical Top Bar, Album Mode & Settings Mode (008)', () => {
  it('renders 3 alchemical mode tabs in the top bar, preserves active reading across mode switches, and hides top bar in Presentation Mode', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const nav = container.querySelector('nav.mode-nav')!;
    expect(nav).not.toBeNull();

    const readingBtn = nav.querySelector<HTMLButtonElement>('[data-mode="reading"]')!;
    const albumBtn = nav.querySelector<HTMLButtonElement>('[data-mode="album"]')!;
    const settingsBtn = nav.querySelector<HTMLButtonElement>('[data-mode="settings"]')!;

    // All three mode buttons have localized Italian labels and distinct alchemical SVG icons
    expect(readingBtn.textContent).toContain('Lettura Tarocchi');
    expect(albumBtn.textContent).toContain('Album');
    expect(settingsBtn.textContent).toContain('Settings');
    expect(readingBtn.getAttribute('aria-current')).toBe('page');
    expect(albumBtn.getAttribute('aria-current')).toBeNull();
    expect(settingsBtn.getAttribute('aria-current')).toBeNull();

    const svgSignatures = [readingBtn, albumBtn, settingsBtn].map((btn) => {
      const svg = btn.querySelector('svg');
      expect(svg).not.toBeNull();
      return svg!.innerHTML;
    });
    expect(new Set(svgSignatures).size).toBe(3);

    // Draw 3 cards and attach a modifier on card 0
    const deckBtn = container.querySelector<HTMLButtonElement>(
      '.deck-stack-btn[data-action="draw-one"]',
    )!;
    fireEvent.click(deckBtn);
    fireEvent.click(deckBtn);
    fireEvent.click(deckBtn);
    fireEvent.change(
      container.querySelector('[data-action="select-modifier"][data-card-index="0"]')!,
      { target: { value: 'character' } },
    );
    const initialIds = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));

    // Enter Presentation Mode -> hides top navigation bar; exit restores it
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    expect(container.querySelector('nav.mode-nav')).toBeNull();
    fireEvent.click(container.querySelector('[data-action="exit-presentation"]')!);
    expect(container.querySelector('nav.mode-nav')).not.toBeNull();

    // Switch to Album, then Settings, then back to Reading -> spread and modifier remain untouched
    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    expect(container.querySelector('[data-testid="album-view"]')).not.toBeNull();
    expect(
      container.querySelector('[data-mode="album"]')?.getAttribute('aria-current'),
    ).toBe('page');

    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    expect(container.querySelector('[data-testid="settings-view"]')).not.toBeNull();
    expect(
      container.querySelector('[data-mode="settings"]')?.getAttribute('aria-current'),
    ).toBe('page');

    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    const restoredIds = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(restoredIds).toEqual(initialIds);
    expect(
      (
        container.querySelector(
          '[data-action="select-modifier"][data-card-index="0"]',
        ) as HTMLSelectElement
      ).value,
    ).toBe('character');
  });

  it('displays all 22 Major Arcana in Album mode with live search, read-only inspection, stepping, lightbox zoom, and 2-level Escape focus restore', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    fireEvent.click(container.querySelector('[data-mode="album"]')!);

    const cards = container.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-album-card"]',
    );
    expect(cards).toHaveLength(22);
    expect(cards[0]?.dataset.cardId).toBe('00-fool');
    expect(cards[21]?.dataset.cardId).toBe('21-world');
    expect(container.querySelector('[data-testid="album-count"]')?.textContent).toBe(
      '22 Arcani Maggiori',
    );

    // Filter down to a single card ("Il Matto") -> inspection hides prev/next arrows
    const searchInput = container.querySelector<HTMLInputElement>(
      '[data-testid="album-search"]',
    )!;
    fireEvent.change(searchInput, { target: { value: 'Matto' } });
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(1);
    expect(container.querySelector('[data-testid="album-count"]')?.textContent).toBe(
      '1 di 22 carte',
    );

    const clearBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="clear-album-search"]',
    )!;
    expect(clearBtn.textContent?.trim()).toBe('');
    expect(clearBtn.querySelector('svg')).not.toBeNull();

    // Open single filtered card -> read-only detail (no redraw/modifier) and hidden prev/next nav
    fireEvent.click(container.querySelector('[data-action="open-album-card"]')!);
    const albumDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="album-detail-title"]',
    )!;
    expect(albumDialog.hasAttribute('open')).toBe(true);
    expect(albumDialog.querySelector('[data-action="redraw-detail-card"]')).toBeNull();
    expect(albumDialog.querySelector('.dialog-modifier-section')).toBeNull();
    expect(albumDialog.querySelector('[data-action="album-prev-card"]')).toBeNull();
    expect(albumDialog.querySelector('[data-action="album-next-card"]')).toBeNull();
    fireEvent.click(albumDialog.querySelector('[data-action="close-album-dialog"]')!);

    // Empty search result shows empty state & reset button restores all 22 cards
    fireEvent.change(searchInput, { target: { value: 'nonexistent-arcana' } });
    expect(container.querySelector('[data-testid="album-empty"]')).not.toBeNull();
    fireEvent.click(container.querySelector('[data-action="reset-album-filter"]')!);
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(
      22,
    );

    // Open first card with full 22-card list -> step Next, open Lightbox, 2-step Escape restores focus
    fireEvent.click(
      container.querySelector('[data-action="open-album-card"][data-card-id="00-fool"]')!,
    );
    expect(
      within(albumDialog).getByRole('heading', { level: 2 }).textContent?.trim(),
    ).toBe(TAROT_DECK[0]!.title.it);

    fireEvent.click(albumDialog.querySelector('[data-action="album-next-card"]')!);
    expect(
      within(albumDialog).getByRole('heading', { level: 2 }).textContent?.trim(),
    ).toBe(TAROT_DECK[1]!.title.it);

    const zoomTrigger = albumDialog.querySelector<HTMLButtonElement>(
      '[data-action="zoom-album-artwork"]',
    )!;
    fireEvent.click(zoomTrigger);
    const albumLightbox = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="album-lightbox-title"]',
    )!;
    expect(albumLightbox.hasAttribute('open')).toBe(true);
    expect(albumLightbox.querySelector('.tarot-frame-svg')).toBeNull();

    // 1st Escape closes only lightbox & restores focus to artwork zoom button
    fireEvent.keyDown(albumLightbox, { key: 'Escape' });
    expect(albumLightbox.hasAttribute('open')).toBe(false);
    expect(albumDialog.hasAttribute('open')).toBe(true);
    expect(document.activeElement).toBe(zoomTrigger);

    // 2nd Escape closes Album detail & restores focus to the card button in Album grid
    fireEvent.keyDown(albumDialog, { key: 'Escape' });
    expect(albumDialog.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(
      container.querySelector(
        '[data-action="open-album-card"][data-card-id="01-magician"]',
      ),
    );
  });

  it('configures language, deal face-down, reduced animations, and session reset from Settings and persists across reload', () => {
    const storage = createMemoryStorage();
    const { container, unmount } = render(
      <BookclubTarotApp storage={storage} rng={deterministicRng()} />,
    );

    // Draw 2 cards first so Settings reset button is enabled
    const deckBtn = container.querySelector<HTMLButtonElement>(
      '.deck-stack-btn[data-action="draw-one"]',
    )!;
    fireEvent.click(deckBtn);
    fireEvent.click(deckBtn);

    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    expect(
      container.querySelector('[data-testid="settings-session-status"]')?.textContent,
    ).toContain('2 di 5');

    // Switch language to English from Settings
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    expect(document.documentElement.lang).toBe('en');
    expect(container.querySelector('[data-mode="reading"]')?.textContent).toContain(
      'Tarot Reading',
    );

    // Toggle deal face-down & reduce animations from Settings
    fireEvent.click(
      container.querySelector('[data-action="settings-toggle-face-down"]')!,
    );
    fireEvent.click(
      container.querySelector('[data-action="settings-toggle-reduce-motion"]')!,
    );
    expect(document.documentElement.dataset.reducedMotion).toBe('true');
    expect(container.querySelector('[data-reduced-motion="true"]')).not.toBeNull();

    // Reset reading from Settings -> clears drawn cards and disables reset button
    const resetBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="settings-reset-reading"]',
    )!;
    expect(resetBtn.disabled).toBe(false);
    fireEvent.click(resetBtn);
    expect(resetBtn.disabled).toBe(true);
    expect(
      container.querySelector('[data-testid="settings-session-status"]')?.textContent,
    ).toContain('No cards');

    // Reload from same storage -> English, dealFaceDown, and reduceMotion all persisted
    unmount();
    const second = render(
      <BookclubTarotApp storage={storage} rng={deterministicRng()} />,
    );
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dataset.reducedMotion).toBe('true');
    expect(
      second.container
        .querySelector('[data-action="toggle-face-down"]')
        ?.getAttribute('aria-checked'),
    ).toBe('true');
    expect(second.container.querySelectorAll('[data-action="open-card"]')).toHaveLength(
      0,
    );
  });

  it('automatically switches back to Tarot Reading when navigating to a same-tab #r= share link from Album or Settings', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    // Move to Album mode
    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    expect(container.querySelector('[data-testid="album-view"]')).not.toBeNull();

    // Receive a same-tab shared spread hashchange -> switches immediately to Tarot Reading & hydrates spread
    window.history.replaceState(null, '', '/#r=1.en.00,19');
    fireEvent(window, new Event('hashchange'));

    expect(container.querySelector('[data-testid="album-view"]')).toBeNull();
    expect(
      container.querySelector('[data-mode="reading"]')?.getAttribute('aria-current'),
    ).toBe('page');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(2);
  });
});
