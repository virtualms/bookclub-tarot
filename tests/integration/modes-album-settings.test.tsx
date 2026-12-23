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
    expect(cards[0]?.dataset.cardId).toBe('classic-00-fool');
    expect(cards[21]?.dataset.cardId).toBe('classic-21-world');
    expect(container.querySelector('[data-testid="album-count"]')?.textContent).toBe(
      '22 carte',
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
      container.querySelector(
        '[data-action="open-album-card"][data-card-id="classic-00-fool"]',
      )!,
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
        '[data-action="open-album-card"][data-card-id="classic-01-magician"]',
      ),
    );
  });

  it('filters Album by deck (Classic default 22, Writers 22, All 44) composing with search without affecting active Reading deck (011 US2)', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    // Draw 2 Classic cards on Reading table
    const deckBtn = container.querySelector<HTMLButtonElement>(
      '.deck-stack-btn[data-action="draw-one"]',
    )!;
    fireEvent.click(deckBtn);
    fireEvent.click(deckBtn);
    const readingIdsBefore = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));

    // Open Album -> defaults to Classic (22 cards)
    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    const deckFilter = container.querySelector<HTMLSelectElement>(
      '[data-testid="album-deck-filter"]',
    )!;
    expect(deckFilter.value).toBe('classic');
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(
      22,
    );

    // Switch Album filter to Famous Writers -> 23 writer cards in 0..XXII order (including Tolkien)
    fireEvent.change(deckFilter, { target: { value: 'writers' } });
    const writerButtons = container.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-album-card"]',
    );
    expect(writerButtons).toHaveLength(23);
    expect(writerButtons[0]?.dataset.cardId).toBe('writers-00-cervantes');
    expect(writerButtons[22]?.dataset.cardId).toBe('writers-22-tolkien');

    // Combine deck filter + text search
    const searchInput = container.querySelector<HTMLInputElement>(
      '[data-testid="album-search"]',
    )!;
    fireEvent.change(searchInput, { target: { value: 'Calvino' } });
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(1);
    expect(
      container
        .querySelector('[data-action="open-album-card"]')
        ?.getAttribute('data-card-id'),
    ).toBe('writers-14-calvino');

    // Switch filter to Classic with same 'Calvino' query -> empty state -> reset restores Classic 22 cards
    fireEvent.change(deckFilter, { target: { value: 'classic' } });
    expect(container.querySelector('[data-testid="album-empty"]')).not.toBeNull();
    fireEvent.click(container.querySelector('[data-action="reset-album-filter"]')!);
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(
      22,
    );

    // Switch filter to All decks -> 45 cards
    fireEvent.change(deckFilter, { target: { value: 'all' } });
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(
      45,
    );
    expect(container.querySelector('[data-testid="album-count"]')?.textContent).toBe(
      '45 carte',
    );

    // Return to Reading -> active deck is still Classic with the exact 2 drawn cards untouched
    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    expect(
      container.querySelector<HTMLSelectElement>('[data-testid="reading-deck-select"]')
        ?.value,
    ).toBe('classic');
    expect(
      Array.from(container.querySelectorAll('[data-action="open-card"]')).map((el) =>
        el.getAttribute('data-card-id'),
      ),
    ).toEqual(readingIdsBefore);

    // Switch Reading to "all", draw 3 mixed-deck cards, change Album filter, and verify Reading "all" stays intact (013 US3)
    fireEvent.change(
      container.querySelector<HTMLSelectElement>('[data-testid="reading-deck-select"]')!,
      { target: { value: 'all' } },
    );
    const allDeckBtn = container.querySelector<HTMLButtonElement>(
      '.deck-stack-btn[data-action="draw-one"]',
    )!;
    fireEvent.click(allDeckBtn);
    fireEvent.click(allDeckBtn);
    fireEvent.click(allDeckBtn);
    const allReadingIds = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(allReadingIds).toHaveLength(3);

    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    const albumFilterAgain = container.querySelector<HTMLSelectElement>(
      '[data-testid="album-deck-filter"]',
    )!;
    fireEvent.change(albumFilterAgain, { target: { value: 'writers' } });
    fireEvent.change(albumFilterAgain, { target: { value: 'classic' } });

    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    expect(
      container.querySelector<HTMLSelectElement>('[data-testid="reading-deck-select"]')
        ?.value,
    ).toBe('all');
    expect(
      Array.from(container.querySelectorAll('[data-action="open-card"]')).map((el) =>
        el.getAttribute('data-card-id'),
      ),
    ).toEqual(allReadingIds);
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
    expect(container.querySelectorAll('.settings-card')).toHaveLength(4);
    expect(container.textContent).not.toContain('Il mazzo del Book Club');

    // Switch language to English from Settings
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    expect(container.textContent).not.toContain('About the Deck');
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

  it('hides redundant visible page titles while displaying the decorative celestial divider and subtitle across Reading, Album, and Settings pages', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const assertDividerAndSubtitleWithoutVisibleTitle = (
      expectedHeadingId: string,
      expectedSubtitleSubstring: string,
    ) => {
      // No redundant visible page title or mode emblem heading row
      expect(container.querySelector('.tarot-title')).toBeNull();
      expect(container.querySelector('.mode-section-title')).toBeNull();
      expect(container.querySelector('.mode-section-emblem')).toBeNull();

      const dividers = container.querySelectorAll('svg.celestial-divider');
      expect(dividers).toHaveLength(1);

      const masthead = container.querySelector('.tarot-brand');
      expect(masthead).not.toBeNull();

      const directChildren = Array.from(masthead!.children);
      expect(directChildren).toHaveLength(3);
      expect(directChildren[0]?.matches('h1.sr-only')).toBe(true);
      expect(directChildren[0]?.id).toBe(expectedHeadingId);
      expect(directChildren[1]?.matches('svg.celestial-divider')).toBe(true);
      expect(directChildren[2]?.matches('p.tarot-subtitle')).toBe(true);
      expect(directChildren[2]?.textContent).toContain(expectedSubtitleSubstring);

      const divider = directChildren[1]!;
      expect(divider.getAttribute('aria-hidden')).toBe('true');
      expect(divider.getAttribute('focusable')).toBe('false');
      expect(divider.hasAttribute('tabindex')).toBe(false);
    };

    // Tarot Reading page
    assertDividerAndSubtitleWithoutVisibleTitle(
      'reading-heading',
      'Pesca fino a cinque Arcani Maggiori',
    );

    // Album page
    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    assertDividerAndSubtitleWithoutVisibleTitle(
      'album-heading',
      'Esplora le carte e gli spunti narrativi',
    );

    // Settings page
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    assertDividerAndSubtitleWithoutVisibleTitle(
      'settings-heading',
      'Personalizza lingua',
    );
  });

  it('preserves celestial text separator invariants across IT/EN switching, Album search & empty states, reduced motion, rapid page switching, and Presentation Mode (010 US2)', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const expectDividerMatchesReference = () => {
      const dividers = container.querySelectorAll('svg.celestial-divider');
      expect(dividers).toHaveLength(1);
      expect(dividers[0]?.getAttribute('viewBox')).toBe('0 0 220 18');
      expect(dividers[0]?.getAttribute('aria-hidden')).toBe('true');
      expect(dividers[0]?.getAttribute('focusable')).toBe('false');
    };

    const referenceSignature = container.querySelector(
      'svg.celestial-divider',
    )?.innerHTML;
    expect(referenceSignature).toBeTruthy();

    // Draw a card so Presentation Mode can be toggled, then verify hide/restore
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    expect(container.querySelectorAll('svg.celestial-divider')).toHaveLength(0);
    fireEvent.click(container.querySelector('[data-action="exit-presentation"]')!);
    expectDividerMatchesReference();

    // Switch to Settings -> switch to EN & toggle reduced motion -> divider stays identical
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    expectDividerMatchesReference();
    expect(container.querySelector('svg.celestial-divider')?.innerHTML).toBe(
      referenceSignature,
    );

    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    fireEvent.click(
      container.querySelector('[data-action="settings-toggle-reduce-motion"]')!,
    );
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dataset.reducedMotion).toBe('true');
    expectDividerMatchesReference();

    // Switch to Album in EN -> filter down to 1 card and to 0 matches (empty state) -> divider stays intact
    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    expectDividerMatchesReference();
    expect(container.querySelector('svg.celestial-divider')?.innerHTML).toBe(
      referenceSignature,
    );

    const searchInput = container.querySelector<HTMLInputElement>(
      '[data-testid="album-search"]',
    )!;
    fireEvent.change(searchInput, { target: { value: 'Fool' } });
    expect(container.querySelectorAll('[data-action="open-album-card"]')).toHaveLength(1);
    expectDividerMatchesReference();

    fireEvent.change(searchInput, { target: { value: 'no-matching-arcana-xyz' } });
    expect(container.querySelector('[data-testid="album-empty"]')).not.toBeNull();
    expectDividerMatchesReference();

    // Rapid page transitions back and forth in EN never duplicate or drop the divider
    for (const mode of ['reading', 'settings', 'album', 'reading'] as const) {
      fireEvent.click(container.querySelector(`[data-mode="${mode}"]`)!);
      expectDividerMatchesReference();
      expect(container.querySelector('svg.celestial-divider')?.innerHTML).toBe(
        referenceSignature,
      );
    }
  });
});
