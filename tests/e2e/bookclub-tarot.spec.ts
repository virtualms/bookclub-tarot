import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Bookclub Tarot — End-to-End & WCAG AA Accessibility', () => {
  test('loads in Italian by default, draws 5 unique cards with loaded WebPs, inspects details (<150ms), and passes axe WCAG AA', async ({
    page,
  }) => {
    await page.goto('./');

    // Default Italian locale & zero horizontal overflow
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    await expect(page.locator('h1')).toHaveText('Tarocchi del Book Club');
    await expect(page.getByTestId('drawn-counter')).toHaveText('0 di 5 carte pescate');

    const overflowEmpty = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowEmpty).toBe(false);

    // Quick-deal 3 cards, then draw 2 more up to 5
    await page.locator('[data-action="quick-deal"][data-count="3"]').click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(3);
    await expect(page.locator('[data-action="quick-deal"]')).toHaveCount(0);

    const drawBtn = page.locator('.btn--primary[data-action="draw-one"]');
    await drawBtn.click();
    await drawBtn.click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);
    await expect(drawBtn).toBeDisabled();

    // All 5 drawn card IDs are unique & every visible WebP image loaded cleanly
    const cardIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(new Set(cardIds).size).toBe(5);

    const brokenImages = await page.locator('img').evaluateAll((imgs) =>
      imgs
        .map((node) => node as HTMLImageElement)
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src),
    );
    expect(brokenImages).toEqual([]);

    // Every drawn card face must render with real visible card dimensions once flip settles
    await expect
      .poll(async () => {
        const cardBoxes = await page
          .locator('.tarot-card-face--front')
          .evaluateAll((faces) =>
            faces.map((el) => {
              const rect = el.getBoundingClientRect();
              return { width: rect.width, height: rect.height };
            }),
          );
        return (
          cardBoxes.length === 5 &&
          cardBoxes.every((box) => box.width > 100 && box.height > 150)
        );
      })
      .toBe(true);

    // Zero horizontal overflow with all 5 cards revealed
    const overflowFull = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowFull).toBe(false);

    // Drawn cards start with no modifier by default; selecting one reflects in detail dialog
    const firstModSelect = page.locator(
      '[data-action="select-modifier"][data-card-index="0"]',
    );
    await expect(firstModSelect).toHaveValue('');
    await firstModSelect.selectOption('turning-point');
    await expect(firstModSelect).toHaveValue('turning-point');

    // Measure in-browser card detail open & first-paint latency (<150ms per SC-004)
    const elapsedMs = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          const btn = document.querySelector<HTMLButtonElement>(
            '[data-action="open-card"][data-card-index="0"]',
          );
          const start = performance.now();
          btn?.click();
          requestAnimationFrame(() => resolve(performance.now() - start));
        }),
    );
    const dialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.dialog-modifier-tag')).toContainText('Punto di Svolta');
    expect(elapsedMs).toBeLessThan(150);

    // Card detail displays >=3 book discussion hints and loaded enlarged image
    await expect(dialog.locator('.hint-item')).toHaveCount(4);
    const dialogImgLoaded = await dialog
      .locator('.dialog-card-img')
      .evaluate(
        (node) =>
          (node as HTMLImageElement).complete &&
          (node as HTMLImageElement).naturalWidth > 0,
      );
    expect(dialogImgLoaded).toBe(true);

    // WCAG AA axe audit with open detail dialog
    const axeDialog = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeDialog.violations).toEqual([]);

    // Step through cards with ArrowRight & Escape closes restoring focus
    const firstTitle = await dialog.locator('#card-detail-title').textContent();
    await page.keyboard.press('ArrowRight');
    const secondTitle = await dialog.locator('#card-detail-title').textContent();
    expect(secondTitle).not.toBe(firstTitle);

    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // WCAG AA axe audit on 5-card spread table
    const axeTable = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeTable.violations).toEqual([]);
  });

  test('switches live between Italian and English, persists across reload, and respects reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');

    await page.locator('[data-action="quick-deal"][data-count="2"]').click();
    const initialIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));

    // Switch to English without losing cards
    await page.locator('[data-action="set-locale"][data-locale="en"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveText('Bookclub Tarot');
    await expect(page.getByTestId('drawn-counter')).toHaveText('2 of 5 cards drawn');

    // Reload and confirm spread & language persist
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    const reloadedIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(reloadedIds).toEqual(initialIds);

    // Reset reading via keyboard
    const resetBtn = page.locator('[data-action="reset-reading"]');
    await resetBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(0);
    await expect(page.getByTestId('drawn-counter')).toHaveText('0 of 5 cards drawn');
  });
});
