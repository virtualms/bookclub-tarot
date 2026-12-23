import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import axe from 'axe-core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

async function expectNoA11yViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: {
      // jsdom does not compute visual styles for color-contrast; Playwright verifies real contrast
      'color-contrast': { enabled: false },
    },
  });
  expect(results.violations).toEqual([]);

  // Every visible icon-only button must expose both a non-empty aria-label and a hover title tooltip
  const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('button'));
  for (const btn of buttons) {
    const isIconOnly =
      btn.textContent?.trim() === '' && btn.querySelector('svg') !== null;
    if (isIconOnly) {
      expect(btn.getAttribute('aria-label')?.trim().length ?? 0).toBeGreaterThan(0);
      expect(btn.getAttribute('title')?.trim().length ?? 0).toBeGreaterThan(0);
    }
  }
}

describe('Integration — Automated Accessibility (axe-core, FR-007, SC-002)', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  afterEach(() => {
    cleanup();
  });

  it('passes axe-core checks on empty reading table', async () => {
    const { container } = render(<BookclubTarotApp storage={createMemoryStorage()} />);
    await expectNoA11yViolations(container);
  });

  it('passes axe-core checks with a full 5-card spread and open card detail dialog', async () => {
    const { container } = render(<BookclubTarotApp storage={createMemoryStorage()} />);
    fireEvent.click(container.querySelector('[data-action="draw-all"]')!);
    await expectNoA11yViolations(container);

    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    await expectNoA11yViolations(container);

    // Open full-artwork zoom lightbox and verify WCAG AA compliance
    fireEvent.click(container.querySelector('[data-action="zoom-artwork"]')!);
    await expectNoA11yViolations(container);
  });

  it('passes axe-core checks when the clipboard fallback dialog is open', async () => {
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        copyFn={vi.fn().mockResolvedValue(false)}
      />,
    );

    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('[data-action="copy-guide"]')!);

    await waitFor(() => {
      expect(
        container.querySelector('dialog.tarot-dialog--compact')?.hasAttribute('open'),
      ).toBe(true);
    });
    await expectNoA11yViolations(container);
  });

  it('passes axe-core checks for concealed cards, slot controls, invalid-link banner, and share fallback dialog in IT and EN', async () => {
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        copyFn={vi.fn().mockResolvedValue(false)}
        shareHash="#r=1.it.00:s,09h,99"
      />,
    );

    // Table with mixed revealed + face-down cards, slot action bars, and invalid-link warning banner
    await expectNoA11yViolations(container);

    // Switch to English via Settings and open Share fallback modal
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    fireEvent.click(container.querySelector('[data-action="share-spread"]')!);
    await waitFor(() => {
      expect(
        container.querySelector('dialog.tarot-dialog--compact')?.hasAttribute('open'),
      ).toBe(true);
    });
    await expectNoA11yViolations(container);
  });

  it('passes axe-core checks for active table Icebreaker Spotlight, highlighted card prompt, and Presentation Mode', async () => {
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        shareHash="#r=1.it.00:s,09,19:r"
      />,
    );

    // Table Icebreaker Spotlight active
    fireEvent.click(container.querySelector('[data-action="pick-table-icebreaker"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight"]'),
    ).not.toBeNull();
    await expectNoA11yViolations(container);

    // Open source card with highlighted prompt inside CardDetailDialog
    fireEvent.click(container.querySelector('[data-action="icebreaker-open-card"]')!);
    await expectNoA11yViolations(container);

    // Close detail and enter Presentation Mode with floating bar & active spotlight
    fireEvent.click(container.querySelector('[data-action="close-dialog"]')!);
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    expect(container.querySelector('[data-testid="presentation-bar"]')).not.toBeNull();
    await expectNoA11yViolations(container);
  });

  it('passes axe-core checks in Album mode (gallery, inspection dialog, lightbox) and Settings mode', async () => {
    const { container } = render(<BookclubTarotApp storage={createMemoryStorage()} />);

    const expectDecorativeDividerOnly = () => {
      const dividers = container.querySelectorAll('svg.celestial-divider');
      expect(dividers).toHaveLength(1);
      const divider = dividers[0]!;
      expect(divider.getAttribute('aria-hidden')).toBe('true');
      expect(divider.getAttribute('focusable')).toBe('false');
      expect(divider.hasAttribute('tabindex')).toBe(false);
      expect(
        divider.querySelectorAll('a, button, input, select, textarea, [tabindex]'),
      ).toHaveLength(0);
    };

    // Reading page decorative divider
    expectDecorativeDividerOnly();

    // Album gallery (Classic default, Writers, and All decks)
    fireEvent.click(container.querySelector('[data-mode="album"]')!);
    expect(container.querySelector('[data-testid="album-view"]')).not.toBeNull();
    expectDecorativeDividerOnly();
    await expectNoA11yViolations(container);

    const albumDeckFilter = container.querySelector<HTMLSelectElement>(
      '[data-testid="album-deck-filter"]',
    )!;
    fireEvent.change(albumDeckFilter, { target: { value: 'writers' } });
    await expectNoA11yViolations(container);
    fireEvent.change(albumDeckFilter, { target: { value: 'all' } });
    await expectNoA11yViolations(container);
    fireEvent.change(albumDeckFilter, { target: { value: 'classic' } });

    // Album inspection dialog + artwork lightbox
    fireEvent.click(container.querySelector('[data-action="open-album-card"]')!);
    await expectNoA11yViolations(container);
    fireEvent.click(container.querySelector('[data-action="zoom-album-artwork"]')!);
    await expectNoA11yViolations(container);
    fireEvent.click(container.querySelector('[data-action="close-album-lightbox"]')!);
    fireEvent.click(container.querySelector('[data-action="close-album-dialog"]')!);

    // Settings mode
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    expect(container.querySelector('[data-testid="settings-view"]')).not.toBeNull();
    expectDecorativeDividerOnly();
    await expectNoA11yViolations(container);
  });

  it('passes axe-core checks when "Tutti" / "All" decks mode is active with a mixed-deck spread and open detail/lightbox overlays (013)', async () => {
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        shareHash="#r=1.it.c00:s,w14h,w22:r.a"
      />,
    );

    expect(
      container.querySelector<HTMLSelectElement>('[data-testid="reading-deck-select"]')
        ?.value,
    ).toBe('all');
    expect(
      container
        .querySelector('[data-testid="deck-station"]')
        ?.getAttribute('data-deck-id'),
    ).toBe('all');
    await expectNoA11yViolations(container);

    // Open mixed-deck detail dialog and full-artwork lightbox
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    await expectNoA11yViolations(container);
    fireEvent.click(container.querySelector('[data-action="zoom-artwork"]')!);
    await expectNoA11yViolations(container);
  });
});
