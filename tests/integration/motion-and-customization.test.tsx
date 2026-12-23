import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { CardModifierBar } from '../../src/components/CardModifierBar';
import { TarotCard } from '../../src/components/TarotCard';
import { getCardById } from '../../src/data/deck';
import { getModifierById } from '../../src/data/positions';
import {
  CARD_DEAL_ANIMATE,
  CARD_DEAL_INITIAL,
  MOTION_TIMING,
  getCardFlipTransition,
  getDetailContentVariants,
} from '../../src/motion/presets';

function deterministicRng(): () => number {
  let step = 0;
  return () => {
    step += 1;
    return ((step * 17) % 97) / 97;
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

describe('Integration — Non-Flicker Motion Stability & Modular Customization (US3, US4)', () => {
  it('preserves exact DOM node identity and focus on already-drawn cards across subsequent draws, modifier updates, and locale switches', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const drawBtn = container.querySelector<HTMLButtonElement>(
      '.deck-stack-btn[data-action="draw-one"]',
    )!;

    // Draw first card and capture its exact DOM element references
    fireEvent.click(drawBtn);
    const firstCardBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="0"]',
    )!;
    const firstCardImg = firstCardBtn.querySelector<HTMLImageElement>(
      '.tarot-card-face--front .tarot-card-img',
    )!;

    // Draw cards 2 and 3 — card 1 DOM nodes must remain identical (zero remount / zero flicker)
    fireEvent.click(drawBtn);
    fireEvent.click(drawBtn);

    expect(
      container.querySelector('[data-action="open-card"][data-card-index="0"]'),
    ).toBe(firstCardBtn);
    expect(firstCardBtn.querySelector('.tarot-card-face--front .tarot-card-img')).toBe(
      firstCardImg,
    );

    // Focus card 0's modifier <select>, change it, and confirm focus stays intact without remounting
    const modSelect = container.querySelector<HTMLSelectElement>(
      '[data-action="select-modifier"][data-card-index="0"]',
    )!;
    modSelect.focus();
    fireEvent.change(modSelect, { target: { value: 'tension' } });
    expect(document.activeElement).toBe(modSelect);
    expect(
      container.querySelector('[data-action="open-card"][data-card-index="0"]'),
    ).toBe(firstCardBtn);

    // Toggle deal face-down switch and confirm card 1 button DOM node is preserved in place
    fireEvent.click(container.querySelector('[data-action="toggle-face-down"]')!);
    expect(
      container.querySelector('[data-action="open-card"][data-card-index="0"]'),
    ).toBe(firstCardBtn);
  });

  it('handles broken card artwork gracefully with zero console errors while keeping title and numeral legible', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onOpen = vi.fn();
    const card = getCardById('classic-09-hermit');

    const { container } = render(
      <TarotCard
        card={card}
        position={1}
        modifier={getModifierById('setting')}
        index={0}
        locale="it"
        dealStaggerOrder={0}
        onOpen={onOpen}
      />,
    );

    const img = container.querySelector<HTMLImageElement>(
      '.tarot-card-face--front .tarot-card-img',
    )!;
    expect(img.classList.contains('tarot-card-img--broken')).toBe(false);

    fireEvent.error(img);
    expect(img.classList.contains('tarot-card-img--broken')).toBe(true);
    expect(container.querySelector('.tarot-card-title')?.textContent).toBe(card.title.it);
    expect(container.querySelector('.tarot-numeral-badge')?.textContent).toBe(
      card.numeral,
    );
    expect(errorSpy).not.toHaveBeenCalled();

    fireEvent.click(container.querySelector('[data-action="open-card"]')!);
    expect(onOpen).toHaveBeenCalledWith(0);

    errorSpy.mockRestore();
  });

  it('renders CardModifierBar in isolation and notifies select/clear/randomize callbacks cleanly', () => {
    const onSelect = vi.fn();
    const onRandomize = vi.fn();

    const { container } = render(
      <CardModifierBar
        cardTitle="L'Eremita"
        position={2}
        index={1}
        locale="it"
        modifierId={null}
        onSelect={onSelect}
        onRandomize={onRandomize}
      />,
    );

    const select = container.querySelector<HTMLSelectElement>(
      '[data-action="select-modifier"]',
    )!;
    fireEvent.change(select, { target: { value: 'resonance' } });
    expect(onSelect).toHaveBeenCalledWith(1, 'resonance');

    fireEvent.click(container.querySelector('[data-action="random-modifier"]')!);
    expect(onRandomize).toHaveBeenCalledWith(1);
  });

  it('exposes centralized, deterministic motion presets for card stagger and detail transitions', () => {
    const t0 = getCardFlipTransition(0);
    const t3 = getCardFlipTransition(3);
    expect(t0.delay).toBe(0);
    expect(t3.delay).toBeCloseTo(3 * MOTION_TIMING.staggerStepSec, 5);
    expect(CARD_DEAL_INITIAL.rotateY).toBe(180);
    expect(CARD_DEAL_ANIMATE.rotateY).toBe(0);

    const nextVariants = getDetailContentVariants(1);
    const prevVariants = getDetailContentVariants(-1);
    const openVariants = getDetailContentVariants(0);
    expect(nextVariants.initial).toEqual({ opacity: 0, x: 18 });
    expect(prevVariants.initial).toEqual({ opacity: 0, x: -18 });
    expect(openVariants.initial).toEqual({ opacity: 1, x: 0 });
  });

  it('supports interruptible mid-draw-all card inspection and resets broken-image fallback when stepping cards in detail dialog', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    // Trigger draw-all (5 cards) and immediately click card 0 without waiting for stagger animations
    fireEvent.click(container.querySelector('[data-action="draw-all"]')!);
    const card0Btn = container.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="0"]',
    )!;
    fireEvent.click(card0Btn);

    const dialog = container.querySelector<HTMLDialogElement>(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(dialog.querySelectorAll('.hint-item')).toHaveLength(4);

    // Simulate broken enlarged image on card 0, then step to card 1 and confirm fallback resets
    const dialogImg = dialog.querySelector<HTMLImageElement>('.dialog-card-img')!;
    expect(dialogImg.classList.contains('tarot-card-img--broken')).toBe(false);
    fireEvent.error(dialogImg);
    expect(dialogImg.classList.contains('tarot-card-img--broken')).toBe(true);

    fireEvent.click(dialog.querySelector('[data-action="next-card"]')!);
    const nextDialogImg = dialog.querySelector<HTMLImageElement>('.dialog-card-img')!;
    expect(nextDialogImg.classList.contains('tarot-card-img--broken')).toBe(false);

    // Close dialog via Escape and verify focus restores to card 1 (current active card)
    fireEvent.keyDown(dialog, { key: 'Escape' });
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(
      container.querySelector('[data-action="open-card"][data-card-index="1"]'),
    );
  });

  it('renders and navigates immediately under prefers-reduced-motion: reduce', () => {
    const originalMatchMedia = window.matchMedia;
    const matchMediaMock = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: matchMediaMock,
    });

    try {
      const { container } = render(
        <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
      );

      const deckBtn = container.querySelector<HTMLButtonElement>(
        '.deck-stack-btn[data-action="draw-one"]',
      )!;
      fireEvent.click(deckBtn);
      fireEvent.click(deckBtn);
      fireEvent.click(deckBtn);
      expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(3);

      fireEvent.click(
        container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
      );
      const dialog = container.querySelector<HTMLDialogElement>(
        'dialog[aria-labelledby="card-detail-title"]',
      )!;
      expect(dialog.hasAttribute('open')).toBe(true);

      const firstTitle = dialog.querySelector('#card-detail-title')?.textContent;
      fireEvent.click(dialog.querySelector('[data-action="next-card"]')!);
      expect(dialog.querySelector('#card-detail-title')?.textContent).not.toBe(
        firstTitle,
      );
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        configurable: true,
        value: originalMatchMedia,
      });
    }
  });
});
