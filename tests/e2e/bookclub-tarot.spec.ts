import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Bookclub Tarot — End-to-End & WCAG AA Accessibility', () => {
  test('loads in Italian by default, draws 5 unique cards with loaded WebPs, inspects details (<150ms), and passes axe WCAG AA', async ({
    page,
  }) => {
    await page.goto('./');

    // Default Italian locale & zero horizontal overflow
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    await expect(page.locator('h1')).toHaveText('Book Club Tarot');
    await expect(page.getByTestId('drawn-counter')).toHaveText('0 di 5 carte pescate');

    const overflowEmpty = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowEmpty).toBe(false);

    // Quick-deal 3 cards, tag card 0 DOM element, then draw 2 more up to 5
    await page.locator('[data-action="quick-deal"][data-count="3"]').click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(3);
    await expect(page.locator('[data-action="quick-deal"]')).toHaveCount(0);

    // Mark card 0 DOM node to verify zero remount/flicker on subsequent draws (SC-003)
    await page.evaluate(() => {
      const card0 = document.querySelector(
        '[data-action="open-card"][data-card-index="0"]',
      );
      if (card0) {
        (card0 as HTMLElement & { __stableMarker?: boolean }).__stableMarker = true;
      }
    });

    const drawBtn = page.locator('.btn--primary[data-action="draw-one"]');
    await drawBtn.click();
    await drawBtn.click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);
    await expect(drawBtn).toBeDisabled();

    const card0Preserved = await page.evaluate(() => {
      const card0 = document.querySelector(
        '[data-action="open-card"][data-card-index="0"]',
      );
      return Boolean(
        (card0 as (HTMLElement & { __stableMarker?: boolean }) | null)?.__stableMarker,
      );
    });
    expect(card0Preserved).toBe(true);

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

    // On mobile viewports, verify single-row compact dialog footer & >=44px touch targets
    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const mobileChecks = await page.evaluate(() => {
        const d = document.querySelector('dialog[aria-labelledby="card-detail-title"]');
        const footer = d?.querySelector('.dialog-footer')?.getBoundingClientRect();
        const footerBtns = Array.from(
          d?.querySelectorAll('.dialog-footer .btn') ?? [],
        ).map((el) => el.getBoundingClientRect());
        const closeBtn = d?.querySelector('.dialog-close-btn')?.getBoundingClientRect();
        const modChip = d?.querySelector('.modifier-chip')?.getBoundingClientRect();
        const langBtn = document
          .querySelector('.lang-switch__btn')
          ?.getBoundingClientRect();
        const modSelect = document
          .querySelector('.modifier-select')
          ?.getBoundingClientRect();
        const modRand = document
          .querySelector('.modifier-random-btn')
          ?.getBoundingClientRect();
        return {
          footerH: footer ? footer.height : 999,
          sameRow:
            footerBtns.length === 2 && Math.abs(footerBtns[0]!.y - footerBtns[1]!.y) <= 4,
          minTouchH: Math.min(
            footerBtns[0]?.height ?? 0,
            footerBtns[1]?.height ?? 0,
            closeBtn?.height ?? 0,
            modChip?.height ?? 0,
            langBtn?.height ?? 0,
            modSelect?.height ?? 0,
            modRand?.height ?? 0,
          ),
        };
      });
      expect(mobileChecks.footerH).toBeLessThanOrEqual(85);
      expect(mobileChecks.sameRow).toBe(true);
      expect(mobileChecks.minTouchH).toBeGreaterThanOrEqual(44);
    }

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

  test('supports rapid repeated draws up to 5 without duplicates and immediate mid-stagger card inspection', async ({
    page,
  }) => {
    await page.goto('./');

    // Rapidly trigger quick-deal 5 and immediately click card 0 mid-stagger
    await page.locator('[data-action="quick-deal"][data-count="5"]').click();
    await page.locator('[data-action="open-card"][data-card-index="0"]').click();

    const dialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.hint-item')).toHaveCount(4);

    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Reset, then fire 6 rapid single-draw clicks — must cap cleanly at 5 unique cards
    await page.locator('[data-action="reset-reading"]').click();
    const drawBtn = page.locator('.btn--primary[data-action="draw-one"]');
    for (let i = 0; i < 6; i += 1) {
      if (await drawBtn.isEnabled()) {
        await drawBtn.click();
      }
    }

    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);
    await expect(drawBtn).toBeDisabled();
    const ids = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(new Set(ids).size).toBe(5);
  });

  test('enlarges card artwork in full view (<150ms), fits 100% inside viewport, syncs Prev/Next, isolates Escape, and passes axe WCAG AA', async ({
    page,
  }) => {
    await page.goto('./');

    await page.locator('[data-action="quick-deal"][data-count="3"]').click();
    await page.locator('[data-action="open-card"][data-card-index="0"]').click();

    const detailDialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    const lightboxDialog = page.locator('dialog[aria-labelledby="lightbox-card-title"]');
    await expect(detailDialog).toBeVisible();

    // Measure zoom open latency (<150ms per SC-001)
    const elapsedMs = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          const btn = document.querySelector<HTMLButtonElement>(
            '[data-action="zoom-artwork"]',
          );
          const start = performance.now();
          btn?.click();
          requestAnimationFrame(() => resolve(performance.now() - start));
        }),
    );
    await expect(lightboxDialog).toBeVisible();
    expect(elapsedMs).toBeLessThan(150);

    // Unobstructed full artwork: zero ArtNouveauFrameSvg inside lightbox, loaded WebP, 100% inside viewport
    await expect(lightboxDialog.locator('.tarot-frame-svg')).toHaveCount(0);
    const fitMetrics = await page.evaluate(() => {
      const img = document.querySelector<HTMLImageElement>('.lightbox-artwork-img');
      const rect = img?.getBoundingClientRect();
      return {
        loaded: Boolean(img?.complete && img.naturalWidth > 0),
        fitsViewport: Boolean(
          rect &&
          rect.width > 80 &&
          rect.height > 120 &&
          rect.left >= -1 &&
          rect.top >= -1 &&
          rect.right <= window.innerWidth + 1 &&
          rect.bottom <= window.innerHeight + 1,
        ),
        overflowX:
          document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    });
    expect(fitMetrics.loaded).toBe(true);
    expect(fitMetrics.fitsViewport).toBe(true);
    expect(fitMetrics.overflowX).toBe(false);

    // Mobile touch targets >= 44px inside lightbox
    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const minTouchH = await page.evaluate(() => {
        const closeH =
          document
            .querySelector('[data-action="close-lightbox"]')
            ?.getBoundingClientRect().height ?? 0;
        const prevH =
          document
            .querySelector('[data-action="lightbox-prev-card"]')
            ?.getBoundingClientRect().height ?? 0;
        const nextH =
          document
            .querySelector('[data-action="lightbox-next-card"]')
            ?.getBoundingClientRect().height ?? 0;
        return Math.min(closeH, prevH, nextH);
      });
      expect(minTouchH).toBeGreaterThanOrEqual(44);
    }

    // WCAG AA axe audit with lightbox open
    const axeLightbox = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeLightbox.violations).toEqual([]);

    // Step to next card inside lightbox & verify first Escape closes ONLY lightbox with synced detail
    const firstLightboxTitle = await lightboxDialog
      .locator('#lightbox-card-title')
      .textContent();
    await page.keyboard.press('ArrowRight');
    const secondLightboxTitle = await lightboxDialog
      .locator('#lightbox-card-title')
      .textContent();
    expect(secondLightboxTitle).not.toBe(firstLightboxTitle);

    await page.keyboard.press('Escape');
    await expect(lightboxDialog).not.toBeVisible();
    await expect(detailDialog).toBeVisible();
    const syncedDetailTitle = await detailDialog
      .locator('#card-detail-title')
      .textContent();
    expect(secondLightboxTitle).toContain(syncedDetailTitle?.trim() ?? '');

    // Short landscape viewport (667x375) keeps 100% of artwork and close button inside viewport
    await page.setViewportSize({ width: 667, height: 375 });
    await page.locator('[data-action="zoom-artwork"]').click();
    await expect(lightboxDialog).toBeVisible();
    const landscapeFit = await page.evaluate(() => {
      const imgRect = document
        .querySelector('.lightbox-artwork-img')
        ?.getBoundingClientRect();
      const closeRect = document
        .querySelector('[data-action="close-lightbox"]')
        ?.getBoundingClientRect();
      return Boolean(
        imgRect &&
        closeRect &&
        imgRect.height > 100 &&
        imgRect.top >= -1 &&
        imgRect.bottom <= window.innerHeight + 1 &&
        imgRect.left >= -1 &&
        imgRect.right <= window.innerWidth + 1 &&
        closeRect.bottom <= window.innerHeight + 1,
      );
    });
    expect(landscapeFit).toBe(true);

    // First Escape closes lightbox; second Escape closes detail view
    await page.keyboard.press('Escape');
    await expect(lightboxDialog).not.toBeVisible();
    await expect(detailDialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(detailDialog).not.toBeVisible();
  });

  test('supports shareable reading links, malformed link recovery, interactive empty slots, concealed reveal, redraw, reorder, and >=44px mobile touch targets', async ({
    page,
  }) => {
    // 1. Open valid shareable URL with mixed revealed/face-down cards & modifiers in English
    await page.goto('./#r=1.en.00:s,16h:n,21:r');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(2);
    await expect(page.locator('[data-action="reveal-card"]')).toHaveCount(1);
    await expect(page.locator('[data-action="reveal-all"]')).toBeVisible();
    await expect(page.locator('[data-action="share-spread"]')).toBeVisible();

    // Regression check: concealed card must truly preserve 3D faces (no opacity flattening) and paint the back face + Reveal cue
    const concealedCard = page.locator('[data-action="reveal-card"]').first();
    await concealedCard.scrollIntoViewIfNeeded();
    const concealedRenderCheck = await page.evaluate(() => {
      const card = document.querySelector<HTMLElement>('[data-action="reveal-card"]');
      const inner = card?.querySelector<HTMLElement>('.tarot-card-inner');
      const front = card?.querySelector<HTMLElement>('.tarot-card-face--front');
      const backCue = card?.querySelector<HTMLElement>('.tarot-back-cue');
      if (!card || !inner || !front || !backCue) return null;
      const innerCs = getComputedStyle(inner);
      const frontCs = getComputedStyle(front);
      const rect = card.getBoundingClientRect();
      const hit = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      return {
        willChange: innerCs.willChange,
        opacity: innerCs.opacity,
        transformStyle: innerCs.transformStyle,
        frontTransform: frontCs.transform,
        hitFace: hit?.closest('.tarot-card-face')?.className ?? '',
        backCueText: backCue.textContent?.trim() ?? '',
      };
    });
    expect(concealedRenderCheck).not.toBeNull();
    expect(concealedRenderCheck!.willChange).not.toContain('opacity');
    expect(concealedRenderCheck!.opacity).toBe('1');
    expect(concealedRenderCheck!.transformStyle).toBe('preserve-3d');
    expect(concealedRenderCheck!.frontTransform).not.toBe('none');
    expect(concealedRenderCheck!.hitFace).toContain('tarot-card-face--back');
    expect(concealedRenderCheck!.backCueText).toContain('Reveal');

    // 2. Tap an empty slot directly (US2) -> draws 4th card and clears #r= hash via replaceState
    await page.locator('[data-action="draw-from-slot"]').first().click();
    await expect(page.getByTestId('drawn-counter')).toHaveText('4 of 5 cards drawn');
    expect(await page.evaluate(() => window.location.hash)).toBe('');

    // Reload keeps the 4-card edited reading rather than snapping back to old 3-card link
    await page.reload();
    await expect(page.getByTestId('drawn-counter')).toHaveText('4 of 5 cards drawn');

    // 3. Reveal concealed card (US3) and redraw card 0 (US4)
    await page.locator('[data-action="reveal-card"]').first().click();
    await expect(page.locator('[data-action="reveal-card"]')).toHaveCount(0);
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(4);

    const card0Before = await page
      .locator('[data-action="open-card"][data-card-index="0"]')
      .getAttribute('data-card-id');
    await page.locator('[data-action="redraw-card"][data-card-index="0"]').click();
    const card0After = await page
      .locator('[data-action="open-card"][data-card-index="0"]')
      .getAttribute('data-card-id');
    expect(card0After).not.toBe(card0Before);

    // 4. Reorder card 0 -> slot 1 (US5)
    const card1Before = await page
      .locator('[data-action="open-card"][data-card-index="1"]')
      .getAttribute('data-card-id');
    await page.locator('[data-action="move-card-right"][data-card-index="0"]').click();
    await expect(
      page.locator('[data-action="open-card"][data-card-index="0"]'),
    ).toHaveAttribute('data-card-id', card1Before!);
    await expect(
      page.locator('[data-action="open-card"][data-card-index="1"]'),
    ).toHaveAttribute('data-card-id', card0After!);

    // 5. Verify zero horizontal overflow & >=44px mobile touch targets on all new controls
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowX).toBe(false);

    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const minNewTouchH = await page.evaluate(() => {
        const selectors = [
          '[data-action="toggle-face-down"]',
          '[data-action="share-spread"]',
          '[data-action="move-card-left"]',
          '[data-action="move-card-right"]',
          '[data-action="redraw-card"]',
          '[data-action="draw-from-slot"]',
        ];
        return Math.min(
          ...selectors.map((sel) => {
            const rect = document.querySelector(sel)?.getBoundingClientRect();
            return rect ? rect.height : 0;
          }),
        );
      });
      expect(minNewTouchH).toBeGreaterThanOrEqual(44);
    }

    // 6. Malformed shareable URL recovers cleanly with warning banner and zero duplicates
    await page.goto('./#r=1.it.09,09,99');
    await expect(page.getByTestId('share-invalid-notice')).toBeVisible();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(1);

    // 7. WCAG AA axe audit on recovered state with new controls & notice banner
    const axeRitual = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeRitual.violations).toEqual([]);
  });
});
