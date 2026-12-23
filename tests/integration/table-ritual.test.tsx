import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BookclubTarotApp } from '../../src/App';
import { getCardById } from '../../src/data/deck';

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
    return ((step * 31) % 97) / 97;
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

describe('Integration — Tactile Table Ritual (US2–US6)', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('US2: clicking any empty spread slot draws the next sequential card up to 5', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    expect(container.querySelectorAll('[data-action="draw-from-slot"]')).toHaveLength(5);

    // Click slot 4 directly -> fills slot 01 sequentially
    fireEvent.click(
      container.querySelector('[data-action="draw-from-slot"][data-slot-position="4"]')!,
    );
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-action="draw-from-slot"]')).toHaveLength(4);

    // Fill remaining 4 slots by clicking empty slots
    for (let remaining = 4; remaining >= 1; remaining -= 1) {
      fireEvent.click(container.querySelector('[data-action="draw-from-slot"]')!);
    }

    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(5);
    expect(container.querySelectorAll('[data-action="draw-from-slot"]')).toHaveLength(0);
  });

  it('US3: deals face-down when toggled, prevents spoilers in ARIA/guide/detail, reveals one-by-one and via Reveal All', async () => {
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        copyFn={copyFn}
      />,
    );

    const toggle = container.querySelector<HTMLButtonElement>(
      '[data-action="toggle-face-down"]',
    )!;
    expect(toggle.getAttribute('aria-checked')).toBe('false');
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('true');

    drawCards(container, 3);

    // All 3 cards are concealed: clean card backs (no "Rivela" pill), no open-card triggers, no modifier selects, no redraw buttons, Copy Guide disabled
    const concealed = container.querySelectorAll<HTMLButtonElement>(
      '[data-action="reveal-card"]',
    );
    expect(concealed).toHaveLength(3);
    expect(container.querySelector('.tarot-back-cue')).toBeNull();
    expect(
      concealed[0]?.querySelector('.tarot-card-face--back')?.textContent?.trim(),
    ).toBe('');
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-action="select-modifier"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-action="redraw-card"]')).toHaveLength(0);
    expect(concealed[0]?.getAttribute('data-card-id')).toBeNull();
    expect(concealed[0]?.getAttribute('aria-label')).toContain('coperta');

    const copyBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="copy-guide"]',
    )!;
    expect(copyBtn.disabled).toBe(true);

    // Reveal middle card (index 1)
    fireEvent.click(concealed[1]!);
    expect(container.querySelectorAll('[data-action="reveal-card"]')).toHaveLength(2);
    const revealedBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="open-card"][data-card-index="1"]',
    )!;
    expect(revealedBtn).not.toBeNull();
    const revealedId = revealedBtn.getAttribute('data-card-id')!;
    const revealedTitle = getCardById(revealedId as never).title.it;

    // Copy Guide now enabled and exports ONLY the single revealed card
    expect(copyBtn.disabled).toBe(false);
    fireEvent.click(copyBtn);
    await waitFor(() => expect(copyFn).toHaveBeenCalledTimes(1));
    const guideText = copyFn.mock.calls[0]![0] as string;
    expect(guideText).toContain('(1/5 carte)');
    expect(guideText).toContain(revealedTitle);

    // Opening the single revealed card shows no Prev/Next buttons
    fireEvent.click(revealedBtn);
    expect(container.querySelector('[data-action="prev-card"]')).toBeNull();
    expect(container.querySelector('[data-action="next-card"]')).toBeNull();
    fireEvent.click(container.querySelector('[data-action="close-dialog"]')!);

    // Reveal All flips the remaining 2 cards
    fireEvent.click(container.querySelector('[data-action="reveal-all"]')!);
    expect(container.querySelectorAll('[data-action="reveal-card"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(3);
    expect(container.querySelector('[data-action="reveal-all"]')).toBeNull();

    // Clicking "Pesca Tutte" while face-down mode is still ON keeps slots 0..2 revealed and deals slots 3..4 face-down
    fireEvent.click(container.querySelector('[data-action="draw-all"]')!);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(3);
    expect(container.querySelectorAll('[data-action="reveal-card"]')).toHaveLength(2);
    expect(container.querySelector('[data-action="reveal-all"]')).not.toBeNull();
  });

  it('US4: redraws a single revealed card from slot and from inside CardDetailDialog keeping modifier and focus intact', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    drawCards(container, 3);
    fireEvent.change(
      container.querySelector('[data-action="select-modifier"][data-card-index="0"]')!,
      { target: { value: 'character' } },
    );

    const card0Before = container
      .querySelector('[data-action="open-card"][data-card-index="0"]')!
      .getAttribute('data-card-id');
    const card1Before = container
      .querySelector('[data-action="open-card"][data-card-index="1"]')!
      .getAttribute('data-card-id');

    // Tabletop slot action buttons (move left, redraw, move right) are symmetrical icon-only SVG controls
    const slotRedrawBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="redraw-card"][data-card-index="0"]',
    )!;
    const slotLeftBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="move-card-left"][data-card-index="0"]',
    )!;
    const slotRightBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="move-card-right"][data-card-index="0"]',
    )!;
    for (const btn of [slotLeftBtn, slotRedrawBtn, slotRightBtn]) {
      expect(btn.textContent?.trim()).toBe('');
      expect(btn.querySelector('svg')).not.toBeNull();
      expect(btn.getAttribute('aria-label')?.length).toBeGreaterThan(0);
      expect(btn.getAttribute('title')?.length).toBeGreaterThan(0);
    }
    expect(slotRedrawBtn.getAttribute('title')).toBe('Ripesca');

    // Redraw slot 0 from table slot button
    fireEvent.click(slotRedrawBtn);
    const card0AfterSlotRedraw = container
      .querySelector('[data-action="open-card"][data-card-index="0"]')!
      .getAttribute('data-card-id');

    expect(card0AfterSlotRedraw).not.toBe(card0Before);
    expect(
      container
        .querySelector('[data-action="open-card"][data-card-index="1"]')!
        .getAttribute('data-card-id'),
    ).toBe(card1Before);
    expect(
      (
        container.querySelector(
          '[data-action="select-modifier"][data-card-index="0"]',
        ) as HTMLSelectElement
      ).value,
    ).toBe('character');

    // Open CardDetailDialog for slot 0 and redraw from inside the dialog
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    const detailDialog = container.querySelector(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(detailDialog.hasAttribute('open')).toBe(true);
    const titleBefore = detailDialog.querySelector('#card-detail-title')!.textContent;

    const redrawDetailBtn = detailDialog.querySelector<HTMLButtonElement>(
      '[data-action="redraw-detail-card"]',
    )!;
    fireEvent.click(redrawDetailBtn);

    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(detailDialog.querySelector('#card-detail-title')!.textContent).not.toBe(
      titleBefore,
    );
    expect(document.activeElement).toBe(
      detailDialog.querySelector('[data-action="redraw-detail-card"]'),
    );
  });

  it('US5: reorders drawn cards via move controls and HTML5 drag-and-drop, hiding controls for 1 card and keeping modifiers/order synced', async () => {
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={deterministicRng()}
        copyFn={copyFn}
        baseHref="https://bookclub.example/"
      />,
    );

    // 1 card -> no move controls
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    expect(container.querySelector('[data-action="move-card-left"]')).toBeNull();
    expect(container.querySelector('[data-action="move-card-right"]')).toBeNull();

    // Draw 2 more (3 total)
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);

    // Edge buttons disabled appropriately
    expect(
      (
        container.querySelector(
          '[data-action="move-card-left"][data-card-index="0"]',
        ) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(
      (
        container.querySelector(
          '[data-action="move-card-right"][data-card-index="2"]',
        ) as HTMLButtonElement
      ).disabled,
    ).toBe(true);

    // Assign modifier to slot 0, then move slot 0 -> right (to index 1)
    fireEvent.change(
      container.querySelector('[data-action="select-modifier"][data-card-index="0"]')!,
      { target: { value: 'resonance' } },
    );
    const idsInitial = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));

    fireEvent.click(
      container.querySelector('[data-action="move-card-right"][data-card-index="0"]')!,
    );

    const idsAfterMove = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(idsAfterMove).toEqual([idsInitial[1], idsInitial[0], idsInitial[2]]);
    expect(
      (
        container.querySelector(
          '[data-action="select-modifier"][data-card-index="1"]',
        ) as HTMLSelectElement
      ).value,
    ).toBe('resonance');

    // Focus stays on the moved card's move-right button at index 1
    expect(document.activeElement).toBe(
      container.querySelector('[data-action="move-card-right"][data-card-index="1"]'),
    );

    // HTML5 drag-and-drop slot 2 onto slot 0
    const slots = container.querySelectorAll<HTMLLIElement>('li.spread-slot');
    const dataTransfer = {
      data: {} as Record<string, string>,
      effectAllowed: 'move',
      dropEffect: 'move',
      setData(type: string, val: string) {
        this.data[type] = val;
      },
      getData(type: string) {
        return this.data[type] ?? '';
      },
    };
    fireEvent.dragStart(slots[2]!, { dataTransfer });
    fireEvent.dragOver(slots[0]!, { dataTransfer });
    fireEvent.drop(slots[0]!, { dataTransfer });
    fireEvent.dragEnd(slots[2]!);

    const idsAfterDrop = Array.from(
      container.querySelectorAll('[data-action="open-card"]'),
    ).map((el) => el.getAttribute('data-card-id'));
    expect(idsAfterDrop).toEqual([idsInitial[2], idsInitial[1], idsInitial[0]]);

    // Share URL reflects the reordered sequence with Classic prefix
    fireEvent.click(container.querySelector('[data-action="share-spread"]')!);
    await waitFor(() => expect(copyFn).toHaveBeenCalledTimes(1));
    const expectedTokens = idsAfterDrop.map(
      (id) => `c${id!.replace(/^classic-/, '').slice(0, 2)}`,
    );
    expect(copyFn.mock.calls[0]![0]).toBe(
      `https://bookclub.example/#r=1.it.${expectedTokens[0]},${expectedTokens[1]},${expectedTokens[2]}:r`,
    );
  });

  it('US6: increments deck shuffle version on New Reading and never blocks an immediate draw', () => {
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={deterministicRng()} />,
    );

    const deckBtn = container.querySelector<HTMLButtonElement>('.deck-stack-btn')!;
    expect(deckBtn.getAttribute('data-shuffle-version')).toBe('0');

    drawCards(container, 2);
    fireEvent.click(container.querySelector('[data-action="reset-reading"]')!);

    expect(deckBtn.getAttribute('data-shuffle-version')).toBe('1');
    expect(deckBtn.disabled).toBe(false);

    // Immediately click deck pile mid-shuffle -> draws right away
    fireEvent.click(deckBtn);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(1);
  });

  it('US6 (reduced motion): suppresses lateral deck shuffle animation while preserving reset announcement and immediate draw', () => {
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion'),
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

      drawCards(container, 2);
      fireEvent.click(container.querySelector('[data-action="reset-reading"]')!);

      const deckBtn = container.querySelector<HTMLButtonElement>('.deck-stack-btn')!;
      expect(deckBtn.getAttribute('data-shuffle-version')).toBe('1');
      expect(deckBtn.disabled).toBe(false);

      // Lateral shuffle keyframes are suppressed under prefers-reduced-motion
      const leftLayer = container.querySelector<HTMLElement>('.deck-stack-layer--left')!;
      expect(leftLayer.style.transform).toBe('');

      // Live region announces reset cleanly and immediate draw works
      const liveRegion = container.querySelector('[aria-live="polite"]')!;
      expect(liveRegion.textContent).toContain('Tavolo azzerato');

      fireEvent.click(deckBtn);
      expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(1);
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        writable: true,
        value: originalMatchMedia,
      });
    }
  });
});
