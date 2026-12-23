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
    dump: () => Object.fromEntries(map.entries()),
  };
}

function createSequenceRng(values: readonly number[]) {
  let index = 0;
  return () => {
    const val = values[index % values.length] ?? 0;
    index += 1;
    return val;
  };
}

describe('Integration — Icebreaker Prompt Picker & Presentation Mode (US1–US4)', () => {
  afterEach(() => {
    cleanup();
  });

  it('disables table icebreaker and presentation toggle on empty table, and keeps icebreaker disabled when all cards are face-down', () => {
    const { container } = render(<BookclubTarotApp storage={createMemoryStorage()} />);

    const tableIcebreakerBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="pick-table-icebreaker"]',
    )!;
    const presentationBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="toggle-presentation"]',
    )!;

    expect(tableIcebreakerBtn.disabled).toBe(true);
    expect(presentationBtn.disabled).toBe(true);

    // Enable face-down dealing and draw 2 concealed cards
    fireEvent.click(container.querySelector('[data-action="toggle-face-down"]')!);
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);

    // Presentation mode is now enabled (cards exist), but table icebreaker remains disabled (zero revealed cards)
    expect(presentationBtn.disabled).toBe(false);
    expect(tableIcebreakerBtn.disabled).toBe(true);

    // Reveal first card -> table icebreaker becomes enabled and never exposes concealed card's prompts
    fireEvent.click(container.querySelector('[data-action="reveal-card"]')!);
    expect(tableIcebreakerBtn.disabled).toBe(false);

    const revealedCardId = container
      .querySelector('[data-action="open-card"]')!
      .getAttribute('data-card-id')!;
    const revealedPrompts = new Set(
      getCardById(revealedCardId as Parameters<typeof getCardById>[0]).discussionHints.it,
    );

    for (let i = 0; i < revealedPrompts.size + 2; i += 1) {
      fireEvent.click(tableIcebreakerBtn);
      const text =
        container.querySelector('[data-testid="icebreaker-spotlight-text"]')
          ?.textContent ?? '';
      expect(revealedPrompts.has(text)).toBe(true);
    }
  });

  it('cycles through all revealed table prompts without repeats, highlights source card, opens card with highlight continuity, and dismisses cleanly', async () => {
    const rng = createSequenceRng([0.1, 0.4, 0.7, 0.2, 0.5, 0.8]);
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={rng}
        shareHash="#r=1.it.00:s,09"
      />,
    );

    const expectedTotalPrompts =
      getCardById('classic-00-fool').discussionHints.it.length +
      getCardById('classic-09-hermit').discussionHints.it.length;

    const tableIcebreakerBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="pick-table-icebreaker"]',
    )!;
    fireEvent.click(tableIcebreakerBtn);

    const spotlight = container.querySelector('[data-testid="icebreaker-spotlight"]');
    expect(spotlight).not.toBeNull();
    expect(container.querySelectorAll('[data-icebreaker-source="true"]')).toHaveLength(1);

    // Spotlight dismiss is a top-right icon-only X button outside the action row
    const dismissBtn = spotlight!.querySelector<HTMLButtonElement>(
      '.icebreaker-spotlight__head [data-action="icebreaker-dismiss"]',
    )!;
    expect(dismissBtn).not.toBeNull();
    expect(dismissBtn.textContent?.trim()).toBe('');
    expect(dismissBtn.querySelector('svg')).not.toBeNull();
    expect(dismissBtn.getAttribute('aria-label')).toBe('Chiudi');
    expect(dismissBtn.getAttribute('title')).toBe('Chiudi');
    expect(
      spotlight!.querySelector(
        '.icebreaker-spotlight__actions [data-action="icebreaker-dismiss"]',
      ),
    ).toBeNull();

    const seen = new Set<string>();
    let lastPrompt = '';
    for (let i = 0; i < expectedTotalPrompts; i += 1) {
      if (i > 0) {
        fireEvent.click(container.querySelector('[data-action="icebreaker-another"]')!);
      }
      const promptText =
        container.querySelector('[data-testid="icebreaker-spotlight-text"]')
          ?.textContent ?? '';
      expect(promptText.length).toBeGreaterThan(0);
      expect(seen.has(promptText)).toBe(false);
      seen.add(promptText);
      lastPrompt = promptText;
    }
    expect(seen.size).toBe(expectedTotalPrompts);

    // Cycle rollover avoids immediate repeat
    fireEvent.click(container.querySelector('[data-action="icebreaker-another"]')!);
    const afterRollover =
      container.querySelector('[data-testid="icebreaker-spotlight-text"]')?.textContent ??
      '';
    expect(afterRollover).not.toBe(lastPrompt);

    // Clicking "Open card" opens CardDetailDialog on that exact source card with that exact prompt highlighted
    fireEvent.click(container.querySelector('[data-action="icebreaker-open-card"]')!);
    const detailDialog = container.querySelector(
      'dialog[aria-labelledby="card-detail-title"]',
    );
    expect(detailDialog?.hasAttribute('open')).toBe(true);
    const highlightedItem = detailDialog?.querySelector(
      '[data-icebreaker-highlighted="true"]',
    );
    expect(highlightedItem?.textContent).toContain(afterRollover);

    // Close detail, then dismiss spotlight -> restores focus to table icebreaker button
    fireEvent.click(detailDialog!.querySelector('[data-action="close-dialog"]')!);
    fireEvent.click(container.querySelector('[data-action="icebreaker-dismiss"]')!);
    await waitFor(() => {
      expect(container.querySelector('[data-testid="icebreaker-spotlight"]')).toBeNull();
    });
    expect(container.querySelector('[data-icebreaker-source="true"]')).toBeNull();
    expect(document.activeElement).toBe(tableIcebreakerBtn);
  });

  it('supports card-level icebreaker inside CardDetailDialog and clears highlight on step or redraw', () => {
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={() => 0}
        shareHash="#r=1.it.00,09"
      />,
    );

    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    const dialog = container.querySelector(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(dialog.querySelector('[data-icebreaker-highlighted="true"]')).toBeNull();

    const cardPromptsCount = getCardById('classic-00-fool').discussionHints.it.length;
    const pickedTexts = new Set<string>();
    const cardIcebreakerBtn = dialog.querySelector<HTMLButtonElement>(
      '[data-action="pick-card-icebreaker"]',
    )!;

    for (let i = 0; i < cardPromptsCount; i += 1) {
      fireEvent.click(cardIcebreakerBtn);
      const highlighted = dialog.querySelector('[data-icebreaker-highlighted="true"]');
      expect(highlighted).not.toBeNull();
      pickedTexts.add(highlighted!.textContent ?? '');
    }
    expect(pickedTexts.size).toBe(cardPromptsCount);

    // Stepping to next card clears the highlight
    fireEvent.click(dialog.querySelector('[data-action="next-card"]')!);
    expect(dialog.querySelector('[data-icebreaker-highlighted="true"]')).toBeNull();

    // Picking again then redrawing inside dialog clears the highlight
    fireEvent.click(dialog.querySelector('[data-action="pick-card-icebreaker"]')!);
    expect(dialog.querySelector('[data-icebreaker-highlighted="true"]')).not.toBeNull();
    fireEvent.click(dialog.querySelector('[data-action="redraw-detail-card"]')!);
    expect(dialog.querySelector('[data-icebreaker-highlighted="true"]')).toBeNull();
  });

  it('reconciles table icebreaker across reorder, redraw, reset, and live IT/EN locale switch', async () => {
    const { container } = render(
      <BookclubTarotApp
        storage={createMemoryStorage()}
        rng={() => 0}
        shareHash="#r=1.it.00:s,09"
      />,
    );

    // Pick first prompt of slot 1 (00-fool, modifier: setting / Ambientazione)
    fireEvent.click(container.querySelector('[data-action="pick-table-icebreaker"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight-source"]')?.textContent,
    ).toContain('01');
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight-lens"]')?.textContent,
    ).toContain('Ambientazione');

    // Switch locale to English via Settings -> same card & prompt index translate live
    fireEvent.click(container.querySelector('[data-mode="settings"]')!);
    fireEvent.click(
      container.querySelector('[data-action="settings-set-locale"][data-locale="en"]')!,
    );
    fireEvent.click(container.querySelector('[data-mode="reading"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight-text"]')?.textContent,
    ).toBe(getCardById('classic-00-fool').discussionHints.en[0]);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight-lens"]')?.textContent,
    ).toContain('Setting');

    // Reorder slot 0 -> slot 1 -> spotlight stays anchored to 00-fool and updates slot number to 02
    fireEvent.click(
      container.querySelector('[data-action="move-card-right"][data-card-index="0"]')!,
    );
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight-source"]')?.textContent,
    ).toContain('02');

    // Redraw slot 1 (now holding 00-fool) -> clears spotlight cleanly
    fireEvent.click(
      container.querySelector('[data-action="redraw-card"][data-card-index="1"]')!,
    );
    await waitFor(() => {
      expect(container.querySelector('[data-testid="icebreaker-spotlight"]')).toBeNull();
    });
  });

  it('toggles Presentation Mode cleanly, supports in-presentation icebreaker & face-down reveal, enforces 3-level Escape layering, and stays transient', async () => {
    const storage = createMemoryStorage();
    const copyFn = vi.fn().mockResolvedValue(true);
    const { container, unmount } = render(
      <BookclubTarotApp
        storage={storage}
        copyFn={copyFn}
        rng={() => 0}
        shareHash="#r=1.it.00:s,09h"
        baseHref="https://example.test/bookclub-tarot/"
      />,
    );

    // Enter Presentation Mode
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    expect(container.querySelector('[data-presentation-mode="true"]')).not.toBeNull();
    expect(container.querySelector('header.tarot-header')).toBeNull();
    expect(container.querySelector('section.deck-altar')).toBeNull();
    expect(container.querySelector('[data-testid="deck-station"]')).toBeNull();
    expect(container.querySelector('footer.tarot-footer')).toBeNull();
    expect(container.querySelector('[data-action="draw-from-slot"]')).toBeNull();
    expect(container.querySelector('.slot-actions-bar')).toBeNull();
    expect(container.querySelector('.card-modifier-bar')).toBeNull();
    expect(container.querySelector('[data-testid="presentation-bar"]')).not.toBeNull();

    // Read-only lens badge shown for card 1 with modifier
    expect(
      container.querySelector('[data-testid="presentation-lens-badge"]')?.textContent,
    ).toContain('Ambientazione');

    // Face-down card can be revealed directly inside Presentation Mode
    expect(container.querySelectorAll('[data-action="reveal-card"]')).toHaveLength(1);
    fireEvent.click(container.querySelector('[data-action="reveal-card"]')!);
    expect(container.querySelectorAll('[data-action="reveal-card"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-action="open-card"]')).toHaveLength(2);

    // Quick icebreaker works inside Presentation Mode without restoring chrome
    fireEvent.click(container.querySelector('[data-action="presentation-icebreaker"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight"]'),
    ).not.toBeNull();
    expect(container.querySelector('section.deck-altar')).toBeNull();

    // Open card detail -> open artwork zoom -> 3-level Escape layering:
    // 1st Escape: closes lightbox only
    // 2nd Escape: closes detail dialog only (still in Presentation Mode)
    // 3rd Escape: exits Presentation Mode and restores focus to toggle-presentation
    fireEvent.click(
      container.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    const detailDialog = container.querySelector(
      'dialog[aria-labelledby="card-detail-title"]',
    )!;
    expect(detailDialog.hasAttribute('open')).toBe(true);

    fireEvent.click(detailDialog.querySelector('[data-action="zoom-artwork"]')!);
    const lightboxDialog = container.querySelector(
      'dialog[aria-labelledby="lightbox-card-title"]',
    )!;
    expect(lightboxDialog.hasAttribute('open')).toBe(true);

    fireEvent.keyDown(lightboxDialog, { key: 'Escape' });
    expect(lightboxDialog.hasAttribute('open')).toBe(false);
    expect(detailDialog.hasAttribute('open')).toBe(true);
    expect(container.querySelector('[data-presentation-mode="true"]')).not.toBeNull();

    fireEvent.keyDown(detailDialog, { key: 'Escape' });
    expect(detailDialog.hasAttribute('open')).toBe(false);
    expect(container.querySelector('[data-presentation-mode="true"]')).not.toBeNull();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(container.querySelector('[data-presentation-mode="true"]')).toBeNull();
    expect(container.querySelector('[data-testid="deck-station"]')).not.toBeNull();
    const restoredPresentationToggle = container.querySelector<HTMLButtonElement>(
      '[data-action="toggle-presentation"]',
    )!;
    expect(document.activeElement).toBe(restoredPresentationToggle);

    // Verify Share URL and persisted storage contain ZERO icebreaker/presentation state
    fireEvent.click(container.querySelector('[data-action="share-spread"]')!);
    await waitFor(() => {
      expect(copyFn).toHaveBeenCalledTimes(1);
    });
    const sharedUrl = copyFn.mock.calls[0]?.[0] as string;
    expect(sharedUrl).toContain('#r=1.it.c00:s,c09');
    const persistedRaw = JSON.stringify(storage.dump());
    expect(persistedRaw).not.toContain('isPresentationMode');
    expect(persistedRaw).not.toContain('icebreaker');

    // Remounting from storage always opens in standard interactive mode with no stale spotlight
    unmount();
    const { container: remounted } = render(<BookclubTarotApp storage={storage} />);
    expect(remounted.querySelector('[data-presentation-mode="true"]')).toBeNull();
    expect(remounted.querySelector('[data-testid="icebreaker-spotlight"]')).toBeNull();
  });

  it('clears icebreaker on Reset, restores focus on Exit button click, and exits Presentation Mode on incoming invalid share hashchange', async () => {
    window.history.replaceState(null, '', '#r=1.it.00,09');
    const { container } = render(
      <BookclubTarotApp storage={createMemoryStorage()} rng={() => 0} />,
    );

    // Activate table icebreaker and verify Reset clears it cleanly
    fireEvent.click(container.querySelector('[data-action="pick-table-icebreaker"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight"]'),
    ).not.toBeNull();
    fireEvent.click(container.querySelector('[data-action="reset-reading"]')!);
    await waitFor(() => {
      expect(container.querySelector('[data-testid="icebreaker-spotlight"]')).toBeNull();
    });

    // Draw 2 cards, enter Presentation Mode, verify icon-only X exit button -> restores focus to toggle-presentation
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('.deck-stack-btn[data-action="draw-one"]')!);
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    expect(container.querySelector('[data-presentation-mode="true"]')).not.toBeNull();

    const exitBtn = container.querySelector<HTMLButtonElement>(
      '[data-action="exit-presentation"]',
    )!;
    expect(exitBtn.textContent?.trim()).toBe('');
    expect(exitBtn.querySelector('svg')).not.toBeNull();
    expect(exitBtn.getAttribute('aria-label')).toContain('Esci dalla modalità');
    expect(exitBtn.getAttribute('title')).toContain('Esci dalla modalità');

    fireEvent.click(exitBtn);
    expect(container.querySelector('[data-presentation-mode="true"]')).toBeNull();
    expect(document.activeElement).toBe(
      container.querySelector('[data-action="toggle-presentation"]'),
    );

    // Re-enter Presentation Mode with active spotlight, then receive an invalid #r= hashchange -> exits Presentation Mode & clears spotlight
    fireEvent.click(container.querySelector('[data-action="toggle-presentation"]')!);
    fireEvent.click(container.querySelector('[data-action="presentation-icebreaker"]')!);
    expect(
      container.querySelector('[data-testid="icebreaker-spotlight"]'),
    ).not.toBeNull();

    window.location.hash = '#r=1.it.99';
    fireEvent(window, new HashChangeEvent('hashchange'));

    await waitFor(() => {
      expect(container.querySelector('[data-presentation-mode="true"]')).toBeNull();
      expect(container.querySelector('[data-testid="icebreaker-spotlight"]')).toBeNull();
    });
    expect(
      container.querySelector('[data-testid="share-invalid-notice"]'),
    ).not.toBeNull();

    window.history.replaceState(null, '', window.location.pathname);
  });
});
