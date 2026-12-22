import { cleanup, fireEvent, render, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { getCardById } from '../../src/data/deck';
import type { CardId } from '../../src/domain/types';

function deterministicRng(): () => number {
  let step = 0;
  return () => {
    step += 1;
    return ((step * 31) % 83) / 83;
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

describe('Integration — Full-Artwork Card Zoom Lightbox (003-card-image-zoom)', () => {
  it('opens unobstructed full-artwork lightbox on click, handles all 4 dismissal paths isolating detail view, and restores focus', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
    );
    const firstCardBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="0"]',
    )!;
    const firstCard = getCardById(firstCardBtn.dataset.cardId as CardId);
    fireEvent.click(firstCardBtn);

    const detailDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    const lightboxDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="lightbox-card-title"]',
    )!;
    const zoomTrigger = detailDialog.querySelector<HTMLButtonElement>(
      '[data-action="zoom-artwork"]',
    )!;
    expect(zoomTrigger.textContent?.trim()).toBe('');
    expect(zoomTrigger.querySelector('.dialog-zoom-badge svg')).not.toBeNull();
    expect(zoomTrigger.getAttribute('aria-label')).toContain(firstCard.title.it);
    expect(zoomTrigger.getAttribute('title')).toContain(firstCard.title.it);

    // 1. Open via click & verify unobstructed image (zero ArtNouveauFrameSvg inside lightbox)
    fireEvent.click(zoomTrigger);
    expect(lightboxDialog.hasAttribute('open')).toBe(true);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(lightboxDialog.querySelector('.tarot-frame-svg')).toBeNull();
    const lightboxClose = lightboxDialog.querySelector<HTMLButtonElement>(
      '[data-action="close-lightbox"]',
    )!;
    expect(lightboxClose.textContent?.trim()).toBe('');
    expect(lightboxClose.querySelector('svg')).not.toBeNull();
    expect(lightboxClose.getAttribute('aria-label')).toBe('Chiudi vista ingrandita');
    expect(lightboxClose.getAttribute('title')).toBe('Chiudi');
    expect(
      lightboxDialog.querySelector('.lightbox-artwork-img')?.getAttribute('src'),
    ).toBe(firstCard.imagePath);
    expect(
      within(lightboxDialog).getByRole('heading', { level: 2 }).textContent,
    ).toContain(firstCard.title.it);
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toContain(
      firstCard.title.it,
    );

    // Dismiss path A: close button
    fireEvent.click(lightboxDialog.querySelector('[data-action="close-lightbox"]')!);
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(document.activeElement).toBe(zoomTrigger);

    // Dismiss path B: clicking outside the image (backdrop / stage)
    fireEvent.click(zoomTrigger);
    expect(lightboxDialog.hasAttribute('open')).toBe(true);
    fireEvent.click(lightboxDialog.querySelector('.lightbox-stage')!);
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(document.activeElement).toBe(zoomTrigger);

    // Dismiss path C: clicking the enlarged artwork itself
    fireEvent.click(zoomTrigger);
    fireEvent.click(
      lightboxDialog.querySelector('[data-action="close-lightbox-artwork"]')!,
    );
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(document.activeElement).toBe(zoomTrigger);

    // Dismiss path D: Escape closes ONLY lightbox; second Escape closes detail view
    fireEvent.click(zoomTrigger);
    expect(lightboxDialog.hasAttribute('open')).toBe(true);
    fireEvent.keyDown(lightboxDialog, { key: 'Escape' });
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(document.activeElement).toBe(zoomTrigger);

    fireEvent.keyDown(detailDialog, { key: 'Escape' });
    expect(detailDialog.hasAttribute('open')).toBe(false);

    // Reopening card starts in standard detail view (not zoomed)
    fireEvent.click(firstCardBtn);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
  });

  it('handles rapid open/close toggles cleanly and clears zoom state on reading reset', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
    );
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );

    const detailDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    const lightboxDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="lightbox-card-title"]',
    )!;
    const zoomTrigger = detailDialog.querySelector<HTMLButtonElement>(
      '[data-action="zoom-artwork"]',
    )!;

    // Rapid repeated clicks remain idempotent and never duplicate overlays
    fireEvent.click(zoomTrigger);
    fireEvent.click(zoomTrigger);
    expect(lightboxDialog.hasAttribute('open')).toBe(true);
    fireEvent.click(lightboxDialog.querySelector('[data-action="close-lightbox"]')!);
    expect(lightboxDialog.hasAttribute('open')).toBe(false);

    // Close detail, reset reading, re-deal and confirm fresh detail opens unzoomed
    fireEvent.click(detailDialog.querySelector('[data-action="close-dialog"]')!);
    fireEvent.click(container.querySelector('[data-action="reset-reading"]')!);
    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="1"]')!,
    );
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
  });

  it('steps Prev/Next across multi-card spreads syncing detail view, omits nav on 1-card spreads, and localizes IT/EN copy', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    // Single-card spread omits Prev/Next navigation buttons inside lightbox
    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="1"]')!,
    );
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    fireEvent.click(container.querySelector('[data-action="zoom-artwork"]')!);

    const lightboxDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="lightbox-card-title"]',
    )!;
    expect(lightboxDialog.querySelector('[data-action="lightbox-prev-card"]')).toBeNull();
    expect(lightboxDialog.querySelector('[data-action="lightbox-next-card"]')).toBeNull();

    // Reset and deal 3 cards, switch to English via Settings
    fireEvent.keyDown(lightboxDialog, { key: 'Escape' });
    fireEvent.click(container.querySelector('[data-action="close-dialog"]')!);
    fireEvent.click(container.querySelector('[data-action="reset-reading"]')!);
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    fireEvent.click(
      container.querySelector('[data-action="quick-deal"][data-count="3"]')!,
    );

    const cardButtons = container.querySelectorAll<HTMLButtonElement>(
      '[data-action="open-card"]',
    );
    const card0 = getCardById(cardButtons[0]!.dataset.cardId as CardId);
    const card1 = getCardById(cardButtons[1]!.dataset.cardId as CardId);
    const card2 = getCardById(cardButtons[2]!.dataset.cardId as CardId);

    fireEvent.click(cardButtons[0]!);
    const zoomTrigger = container.querySelector<HTMLButtonElement>(
      '[data-action="zoom-artwork"]',
    )!;
    expect(zoomTrigger.textContent?.trim()).toBe('');
    expect(zoomTrigger.querySelector('.dialog-zoom-badge svg')).not.toBeNull();
    expect(zoomTrigger.getAttribute('aria-label')).toContain('Enlarge full artwork');
    expect(zoomTrigger.getAttribute('title')).toContain('Enlarge full artwork');
    fireEvent.click(zoomTrigger);

    expect(lightboxDialog.textContent).toContain('Card 1 of 3');
    expect(lightboxDialog.textContent).toContain(card0.title.en);

    // Lightbox Prev/Next controls are crisp icon-only buttons with localized tooltips
    const lbPrev = lightboxDialog.querySelector<HTMLButtonElement>(
      '[data-action="lightbox-prev-card"]',
    )!;
    const lbNext = lightboxDialog.querySelector<HTMLButtonElement>(
      '[data-action="lightbox-next-card"]',
    )!;
    expect(lbPrev.textContent?.trim()).toBe('');
    expect(lbPrev.querySelector('svg')).not.toBeNull();
    expect(lbPrev.getAttribute('aria-label')).toBe('Previous card');
    expect(lbPrev.getAttribute('title')).toBe('Previous card');
    expect(lbNext.textContent?.trim()).toBe('');
    expect(lbNext.querySelector('svg')).not.toBeNull();
    expect(lbNext.getAttribute('aria-label')).toBe('Next card');
    expect(lbNext.getAttribute('title')).toBe('Next card');

    // Step Next via button → card 2
    fireEvent.click(lbNext);
    expect(lightboxDialog.textContent).toContain('Card 2 of 3');
    expect(lightboxDialog.textContent).toContain(card1.title.en);

    // Step Next via ArrowRight → card 3
    fireEvent.keyDown(lightboxDialog, { key: 'ArrowRight' });
    expect(lightboxDialog.textContent).toContain('Card 3 of 3');
    expect(lightboxDialog.textContent).toContain(card2.title.en);

    // Step Prev via ArrowLeft → card 2
    fireEvent.keyDown(lightboxDialog, { key: 'ArrowLeft' });
    expect(lightboxDialog.textContent).toContain('Card 2 of 3');
    expect(lightboxDialog.textContent).toContain(card1.title.en);

    // Close lightbox and confirm underlying detail dialog is synced to card 2
    fireEvent.keyDown(lightboxDialog, { key: 'Escape' });
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
    const detailDialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(
      within(detailDialog).getByRole('heading', { level: 2 }).textContent?.trim(),
    ).toBe(card1.title.en);
  });

  it('displays accessible fallback without console errors when enlarged artwork fails to load, and works under reduced motion', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    try {
      const { container } = render(
        <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
      );

      fireEvent.click(
        container.querySelector('[data-action="quick-deal"][data-count="2"]')!,
      );
      const card0Btn = container.querySelector<HTMLButtonElement>(
        '[data-action="open-card"][data-card-index="0"]',
      )!;
      const card0 = getCardById(card0Btn.dataset.cardId as CardId);

      fireEvent.click(card0Btn);
      fireEvent.click(container.querySelector('[data-action="zoom-artwork"]')!);

      const lightboxDialog = container.querySelector<HTMLDialogElement>(
        'dialog[aria-labelledby="lightbox-card-title"]',
      )!;
      const img = lightboxDialog.querySelector<HTMLImageElement>(
        '.lightbox-artwork-img',
      )!;
      fireEvent.error(img);

      const fallback = lightboxDialog.querySelector('.lightbox-broken-fallback');
      expect(fallback).not.toBeNull();
      expect(fallback?.textContent).toContain(card0.title.it);
      expect(fallback?.textContent).toContain(card0.visualDescription.it);
      expect(errorSpy).not.toHaveBeenCalled();

      // Stepping to next card recovers image rendering cleanly
      fireEvent.click(
        lightboxDialog.querySelector('[data-action="lightbox-next-card"]')!,
      );
      expect(lightboxDialog.querySelector('.lightbox-broken-fallback')).toBeNull();
      expect(lightboxDialog.querySelector('.lightbox-artwork-img')).not.toBeNull();
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        configurable: true,
        value: originalMatchMedia,
      });
      errorSpy.mockRestore();
    }
  });
});
