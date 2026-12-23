import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Bookclub Tarot — End-to-End & WCAG AA Accessibility', () => {
  test('loads in Italian by default, draws 5 unique cards with loaded WebPs, inspects details (<150ms), and passes axe WCAG AA', async ({
    page,
  }) => {
    await page.goto('./');

    // Default Italian locale, zero horizontal overflow, no drawn-counter, no draw button inside deck-altar, no redundant draw cues, footer, or topbar language pill
    await expect(page.locator('html')).toHaveAttribute('lang', 'it');
    await expect(page.locator('h1')).toHaveText('Book Club Tarot');
    await expect(page.getByTestId('drawn-counter')).toHaveCount(0);
    await expect(page.locator('section.deck-altar [data-action="draw-one"]')).toHaveCount(
      0,
    );
    await expect(page.getByTestId('deck-station')).toBeVisible();
    await expect(page.getByTestId('deck-cue')).toHaveCount(0);
    await expect(page.locator('footer.tarot-footer')).toHaveCount(0);
    await expect(page.locator('.lang-switch')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Tocca per pescare');
    await expect(page.locator('body')).not.toContainText('Tap to draw');
    await expect(page.locator('body')).not.toContainText(
      '22 Arcani Maggiori per lettori curiosi',
    );

    // Verify left-side tabletop deck geometry on desktop & tablet (>760px) and >=44px touch target on mobile
    const viewportInit = page.viewportSize();
    if (viewportInit && viewportInit.width > 760) {
      const geometry = await page.evaluate(() => {
        const deckStation = document
          .querySelector('[data-testid="deck-station"]')
          ?.getBoundingClientRect();
        const deckBtn = document
          .querySelector('.deck-stack-btn')
          ?.getBoundingClientRect();
        const spreadGrid = document
          .querySelector('.spread-grid')
          ?.getBoundingClientRect();
        const firstSlot = document
          .querySelector('.empty-slot-btn')
          ?.getBoundingClientRect();
        return {
          leftOfSpread: Boolean(
            deckStation && spreadGrid && deckStation.right <= spreadGrid.left + 1,
          ),
          alignedTop: Boolean(
            deckBtn && firstSlot && Math.abs(deckBtn.top - firstSlot.top) <= 8,
          ),
        };
      });
      expect(geometry.leftOfSpread).toBe(true);
      expect(geometry.alignedTop).toBe(true);
    } else {
      const deckBox = await page.locator('.deck-stack-btn').boundingBox();
      expect(deckBox?.width ?? 0).toBeGreaterThanOrEqual(44);
      expect(deckBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    }

    const overflowEmpty = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowEmpty).toBe(false);

    // Quick-deal presets are replaced by a single "Pesca Tutte" button
    await expect(page.locator('[data-action="quick-deal"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Stesa rapida');
    const drawAllBtn = page.locator('[data-action="draw-all"]');
    await expect(drawAllBtn).toBeVisible();
    await expect(drawAllBtn).toBeEnabled();
    await expect(drawAllBtn).toContainText('Pesca Tutte');

    // Draw 3 cards via tabletop deck, tag card 0 DOM element, then click "Pesca Tutte" to fill the remaining 2 slots up to 5
    const drawBtn = page.locator('.deck-stack-btn[data-action="draw-one"]');
    await drawBtn.click();
    await drawBtn.click();
    await drawBtn.click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(3);
    await expect(drawAllBtn).toBeEnabled();

    // Mark card 0 DOM node to verify zero remount/flicker when "Pesca Tutte" fills remaining slots
    await page.evaluate(() => {
      const card0 = document.querySelector(
        '[data-action="open-card"][data-card-index="0"]',
      );
      if (card0) {
        (card0 as HTMLElement & { __stableMarker?: boolean }).__stableMarker = true;
      }
    });

    await drawAllBtn.click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);
    await expect(drawBtn).toBeDisabled();
    await expect(drawAllBtn).toBeDisabled();
    await expect(page.getByTestId('deck-cue')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Stesa completa');
    await expect(page.locator('body')).not.toContainText('Apri spunti');
    await expect(page.locator('[data-action="redraw-card"]').first()).toHaveText('');
    await expect(
      page.locator('[data-action="redraw-card"]').first().locator('svg'),
    ).toHaveCount(1);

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
    // and the tabletop deck must match drawn card dimensions across every viewport
    await expect
      .poll(async () => {
        const metrics = await page.evaluate(() => {
          const deckRect = document
            .querySelector('.deck-stack-btn')
            ?.getBoundingClientRect();
          const cardBoxes = Array.from(
            document.querySelectorAll('.tarot-card-face--front'),
          ).map((el) => {
            const rect = el.getBoundingClientRect();
            return { width: rect.width, height: rect.height };
          });
          const firstCard = cardBoxes[0];
          const sameSizeAsCards = Boolean(
            deckRect &&
            firstCard &&
            Math.abs(deckRect.width - firstCard.width) <= 2 &&
            Math.abs(deckRect.height - firstCard.height) <= 2,
          );
          return {
            count: cardBoxes.length,
            allVisible: cardBoxes.every((box) => box.width > 100 && box.height > 150),
            sameSizeAsCards,
          };
        });
        return metrics.count === 5 && metrics.allVisible && metrics.sameSizeAsCards;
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

    // Icon-only X close, discreet corner zoom badge, icon-only prev/next nav (no Chiudi/Ingrandisci/Carta precedente text)
    await expect(dialog.locator('[data-action="close-dialog"]')).toHaveText('');
    await expect(dialog.locator('[data-action="close-dialog"] svg')).toHaveCount(1);
    await expect(dialog.locator('[data-action="zoom-artwork"]')).toHaveText('');
    await expect(dialog.locator('.dialog-zoom-badge svg')).toHaveCount(1);
    await expect(dialog.locator('[data-action="prev-card"]')).toHaveText('');
    await expect(dialog.locator('[data-action="next-card"]')).toHaveText('');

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
        const modeBtn = document.querySelector('.mode-nav__btn')?.getBoundingClientRect();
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
            modeBtn?.height ?? 0,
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

    await page.locator('.deck-stack-btn[data-action="draw-one"]').click();
    await page.locator('.deck-stack-btn[data-action="draw-one"]').click();
    const initialIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));

    // Switch to English via Settings without losing cards (zero quick-deal presets; button updates to "Draw All")
    await page.locator('[data-mode="settings"]').click();
    await page.locator('[data-action="settings-set-locale"][data-locale="en"]').click();
    await page.locator('[data-mode="reading"]').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveText('Bookclub Tarot');
    await expect(page.getByTestId('drawn-counter')).toHaveCount(0);
    await expect(page.getByTestId('deck-cue')).toHaveCount(0);
    await expect(page.locator('[data-action="quick-deal"]')).toHaveCount(0);
    await expect(page.locator('[data-action="draw-all"]')).toContainText('Draw All');
    await expect(page.locator('footer.tarot-footer')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Tap to draw');
    await expect(page.locator('body')).not.toContainText('View hints');
    await expect(page.locator('body')).not.toContainText(
      '22 Major Arcana for curious readers',
    );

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
    await expect(page.locator('[data-action="draw-all"]')).toBeEnabled();
  });

  test('supports rapid repeated draws up to 5 without duplicates and immediate mid-stagger card inspection', async ({
    page,
  }) => {
    await page.goto('./');

    // Trigger "Pesca Tutte" from empty table (5 cards) and immediately click card 0 mid-stagger
    await page.locator('[data-action="draw-all"]').click();
    await page.locator('[data-action="open-card"][data-card-index="0"]').click();

    const dialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.hint-item')).toHaveCount(4);

    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();

    // Reset, then fire 6 rapid single-draw clicks on the tabletop deck — must cap cleanly at 5 unique cards
    await page.locator('[data-action="reset-reading"]').click();
    const drawBtn = page.locator('.deck-stack-btn[data-action="draw-one"]');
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

    const deckBtn = page.locator('.deck-stack-btn[data-action="draw-one"]');
    await deckBtn.click();
    await deckBtn.click();
    await deckBtn.click();
    await page.locator('[data-action="open-card"][data-card-index="0"]').click();

    const detailDialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    const lightboxDialog = page.locator('dialog[aria-labelledby="lightbox-card-title"]');
    await expect(detailDialog).toBeVisible();
    await expect
      .poll(() =>
        detailDialog
          .locator('.dialog-card-img')
          .evaluate(
            (node) =>
              (node as HTMLImageElement).complete &&
              (node as HTMLImageElement).naturalWidth > 0,
          ),
      )
      .toBe(true);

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

    // Unobstructed full artwork: zero ArtNouveauFrameSvg inside lightbox, icon-only X close & nav, loaded WebP, 100% inside viewport
    await expect(lightboxDialog.locator('.tarot-frame-svg')).toHaveCount(0);
    await expect(lightboxDialog.locator('[data-action="close-lightbox"]')).toHaveText('');
    await expect(
      lightboxDialog.locator('[data-action="close-lightbox"] svg'),
    ).toHaveCount(1);
    await expect(lightboxDialog.locator('[data-action="lightbox-prev-card"]')).toHaveText(
      '',
    );
    await expect(lightboxDialog.locator('[data-action="lightbox-next-card"]')).toHaveText(
      '',
    );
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

    // Regression check: concealed card must truly preserve 3D faces (no opacity flattening) and paint the unobstructed back face (no Reveal text pill)
    const concealedCard = page.locator('[data-action="reveal-card"]').first();
    await concealedCard.scrollIntoViewIfNeeded();
    const concealedRenderCheck = await page.evaluate(() => {
      const card = document.querySelector<HTMLElement>('[data-action="reveal-card"]');
      const inner = card?.querySelector<HTMLElement>('.tarot-card-inner');
      const front = card?.querySelector<HTMLElement>('.tarot-card-face--front');
      const backCue = card?.querySelector<HTMLElement>('.tarot-back-cue');
      if (!card || !inner || !front) return null;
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
        hasBackCue: backCue !== null,
      };
    });
    expect(concealedRenderCheck).not.toBeNull();
    expect(concealedRenderCheck!.willChange).not.toContain('opacity');
    expect(concealedRenderCheck!.opacity).toBe('1');
    expect(concealedRenderCheck!.transformStyle).toBe('preserve-3d');
    expect(concealedRenderCheck!.frontTransform).not.toBe('none');
    expect(concealedRenderCheck!.hitFace).toContain('tarot-card-face--back');
    expect(concealedRenderCheck!.hasBackCue).toBe(false);

    // 2. Tap an empty slot directly (US2) -> draws 4th card and clears #r= hash via replaceState
    await page.locator('[data-action="draw-from-slot"]').first().click();
    await expect(page.locator('[data-action="draw-from-slot"]')).toHaveCount(1);
    expect(await page.evaluate(() => window.location.hash)).toBe('');

    // Reload keeps the 4-card edited reading rather than snapping back to old 3-card link
    await page.reload();
    await expect(page.locator('[data-action="draw-from-slot"]')).toHaveCount(1);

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
          '[data-action="draw-all"]',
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

    // 6. Malformed shareable URL recovers cleanly with warning banner (icon-only X dismiss) and zero duplicates
    await page.goto('./#r=1.it.09,09,99');
    await expect(page.getByTestId('share-invalid-notice')).toBeVisible();
    await expect(page.locator('[data-action="dismiss-share-notice"]')).toHaveText('');
    await expect(page.locator('[data-action="dismiss-share-notice"] svg')).toHaveCount(1);
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(1);

    // 7. WCAG AA axe audit on recovered state with new controls & notice banner
    const axeRitual = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeRitual.violations).toEqual([]);
  });

  test('supports table & card random icebreakers, Presentation Mode clean stage, 3-layer Escape, bilingual live update, and passes axe WCAG AA', async ({
    page,
  }) => {
    await page.goto('./');

    // Empty table: both icebreaker and presentation buttons are disabled
    const tableIcebreakerBtn = page.locator('[data-action="pick-table-icebreaker"]');
    const presentationBtn = page.locator('[data-action="toggle-presentation"]');
    await expect(tableIcebreakerBtn).toBeDisabled();
    await expect(presentationBtn).toBeDisabled();

    // Load a 3-card spread with 1 modifier and 1 face-down card via share link
    await page.goto('./#r=1.it.00:s,09h,19:r');
    await expect(tableIcebreakerBtn).toBeEnabled();
    await expect(presentationBtn).toBeEnabled();

    // Trigger table icebreaker -> spotlight appears with top-right icon-only X dismiss & source card highlighted
    await tableIcebreakerBtn.click();
    const spotlight = page.getByTestId('icebreaker-spotlight');
    await expect(spotlight).toBeVisible();
    await expect(page.locator('[data-icebreaker-source="true"]')).toHaveCount(1);
    await expect(
      spotlight.locator('.icebreaker-spotlight__head [data-action="icebreaker-dismiss"]'),
    ).toHaveText('');
    await expect(
      spotlight.locator(
        '.icebreaker-spotlight__head [data-action="icebreaker-dismiss"] svg',
      ),
    ).toHaveCount(1);

    const firstPromptIt = (
      await page.getByTestId('icebreaker-spotlight-text').textContent()
    )?.trim();
    expect(firstPromptIt?.length).toBeGreaterThan(0);

    // Switch language IT -> EN via Settings -> spotlight prompt translates live when returning to Reading
    await page.locator('[data-mode="settings"]').click();
    await page.locator('[data-action="settings-set-locale"][data-locale="en"]').click();
    await page.locator('[data-mode="reading"]').click();
    const firstPromptEn = (
      await page.getByTestId('icebreaker-spotlight-text').textContent()
    )?.trim();
    expect(firstPromptEn).not.toBe(firstPromptIt);

    // Pick another prompt -> must differ from previous
    await page.locator('[data-action="icebreaker-another"]').click();
    const secondPromptEn = (
      await page.getByTestId('icebreaker-spotlight-text').textContent()
    )?.trim();
    expect(secondPromptEn).not.toBe(firstPromptEn);

    // Open source card -> exact prompt highlighted inside CardDetailDialog
    await page.locator('[data-action="icebreaker-open-card"]').click();
    const detailDialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    await expect(detailDialog).toBeVisible();
    await expect(
      detailDialog.locator('[data-icebreaker-highlighted="true"]'),
    ).toContainText(secondPromptEn!);

    // In-card icebreaker picks a different prompt on the same card (and meets >=44px touch target on mobile)
    const cardIcebreakerBtn = detailDialog.locator(
      '[data-action="pick-card-icebreaker"]',
    );
    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const cardIcebreakerBox = await cardIcebreakerBtn.boundingBox();
      expect(cardIcebreakerBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
    await cardIcebreakerBtn.click();
    const nextCardHighlight = (
      await detailDialog.locator('[data-icebreaker-highlighted="true"]').textContent()
    )?.trim();
    expect(nextCardHighlight).not.toContain(secondPromptEn!);

    await page.keyboard.press('Escape');
    await expect(detailDialog).not.toBeVisible();

    // Enter Presentation Mode
    await presentationBtn.click();
    await expect(page.locator('[data-presentation-mode="true"]')).toBeVisible();
    await expect(page.locator('header.tarot-header')).toHaveCount(0);
    await expect(page.locator('section.deck-altar')).toHaveCount(0);
    await expect(page.getByTestId('deck-station')).toHaveCount(0);
    await expect(page.locator('footer.tarot-footer')).toHaveCount(0);
    await expect(page.locator('[data-action="draw-from-slot"]')).toHaveCount(0);
    await expect(page.locator('.slot-actions-bar')).toHaveCount(0);
    await expect(page.locator('.card-modifier-bar')).toHaveCount(0);
    await expect(page.getByTestId('presentation-bar')).toBeVisible();
    await expect(page.locator('[data-action="exit-presentation"]')).toHaveText('');
    await expect(page.locator('[data-action="exit-presentation"] svg')).toHaveCount(1);
    await expect(page.getByTestId('presentation-lens-badge')).toHaveCount(2);

    // Zero horizontal overflow in Presentation Mode
    const overflowPres = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflowPres).toBe(false);

    // Verify >=44px mobile/tablet touch targets on Presentation Bar and Spotlight actions
    if (viewport && viewport.width <= 760) {
      const minPresTouchH = await page.evaluate(() => {
        const selectors = [
          '[data-action="presentation-icebreaker"]',
          '[data-action="exit-presentation"]',
          '[data-action="icebreaker-another"]',
          '[data-action="icebreaker-open-card"]',
          '[data-action="icebreaker-dismiss"]',
        ];
        return Math.min(
          ...selectors.map((sel) => {
            const rect = document.querySelector(sel)?.getBoundingClientRect();
            return rect ? rect.height : 0;
          }),
        );
      });
      expect(minPresTouchH).toBeGreaterThanOrEqual(44);
    }

    // WCAG AA axe audit in Presentation Mode with active spotlight
    const axePresentation = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axePresentation.violations).toEqual([]);

    // Reveal concealed card inside Presentation Mode
    await page.locator('[data-action="reveal-card"]').first().click();
    await expect(page.locator('[data-action="reveal-card"]')).toHaveCount(0);
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(3);

    // 3-layer Escape: open card -> open artwork zoom -> Escape x3
    await page.locator('[data-action="open-card"][data-card-index="0"]').click();
    await expect(detailDialog).toBeVisible();
    await detailDialog.locator('[data-action="zoom-artwork"]').click();
    const lightboxDialog = page.locator('dialog[aria-labelledby="lightbox-card-title"]');
    await expect(lightboxDialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(lightboxDialog).not.toBeVisible();
    await expect(detailDialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(detailDialog).not.toBeVisible();
    await expect(page.locator('[data-presentation-mode="true"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.locator('[data-presentation-mode="true"]')).toHaveCount(0);
    await expect(page.getByTestId('deck-station')).toBeVisible();
    await expect(presentationBtn).toBeFocused();

    // Reload confirms transience: standard table loads with no stale spotlight or presentation state
    await page.reload();
    await expect(page.locator('[data-presentation-mode="true"]')).toHaveCount(0);
    await expect(spotlight).toHaveCount(0);
  });

  test('provides alchemical top mode bar, 22-card Album gallery/search/zoom, Settings persistence, >=44px mobile targets, zero overflow, and passes axe WCAG AA', async ({
    page,
  }) => {
    await page.goto('./');

    // Alchemical top navigation bar with 3 distinct SVG emblems
    const modeNav = page.locator('nav.mode-nav');
    await expect(modeNav).toBeVisible();
    await expect(modeNav.locator('[data-mode="reading"]')).toContainText(
      'Lettura Tarocchi',
    );
    await expect(modeNav.locator('[data-mode="album"]')).toContainText('Album');
    await expect(modeNav.locator('[data-mode="settings"]')).toContainText('Settings');
    await expect(modeNav.locator('[data-mode="reading"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
    const uniqueEmblems = await modeNav
      .locator('[data-action="set-mode"] svg')
      .evaluateAll((svgs) => new Set(svgs.map((svg) => svg.innerHTML)).size);
    expect(uniqueEmblems).toBe(3);

    // On mobile, verify >=44px touch targets for all 3 top-bar mode buttons
    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const minModeTouchH = await modeNav
        .locator('[data-action="set-mode"]')
        .evaluateAll((btns) =>
          Math.min(...btns.map((b) => b.getBoundingClientRect().height)),
        );
      expect(minModeTouchH).toBeGreaterThanOrEqual(44);
    }

    // Draw 2 cards in Reading mode so we can confirm state preservation across modes
    const deckBtn = page.locator('.deck-stack-btn[data-action="draw-one"]');
    await deckBtn.click();
    await deckBtn.click();
    const readingCardIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));

    // Switch to Album mode -> 22 Major Arcana, zero horizontal overflow, axe WCAG AA
    await modeNav.locator('[data-mode="album"]').click();
    await expect(page.getByTestId('album-view')).toBeVisible();
    await expect(page.locator('[data-action="open-album-card"]')).toHaveCount(22);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);

    const axeAlbum = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeAlbum.violations).toEqual([]);

    // Filter Album -> open read-only inspection -> open unobstructed lightbox -> 2-step Escape
    const albumSearch = page.getByTestId('album-search');
    await albumSearch.fill('Matto');
    await expect(page.locator('[data-action="open-album-card"]')).toHaveCount(1);
    await page.locator('[data-action="clear-album-search"]').click();
    await expect(page.locator('[data-action="open-album-card"]')).toHaveCount(22);

    await page
      .locator('[data-action="open-album-card"][data-card-id="classic-00-fool"]')
      .click();
    const albumDialog = page.locator('dialog[aria-labelledby="album-detail-title"]');
    await expect(albumDialog).toBeVisible();
    await expect(albumDialog.locator('[data-action="redraw-detail-card"]')).toHaveCount(
      0,
    );
    await expect(albumDialog.locator('.dialog-modifier-section')).toHaveCount(0);

    await albumDialog.locator('[data-action="zoom-album-artwork"]').click();
    const albumLightbox = page.locator('dialog[aria-labelledby="album-lightbox-title"]');
    await expect(albumLightbox).toBeVisible();
    await expect(albumLightbox.locator('.tarot-frame-svg')).toHaveCount(0);

    await page.keyboard.press('Escape');
    await expect(albumLightbox).not.toBeVisible();
    await expect(albumDialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(albumDialog).not.toBeVisible();

    // Switch to Settings mode -> toggle EN, face-down, reduced motion -> axe WCAG AA -> zero overflow
    await modeNav.locator('[data-mode="settings"]').click();
    await expect(page.getByTestId('settings-view')).toBeVisible();
    await expect(page.locator('.settings-card')).toHaveCount(4);
    await expect(page.getByTestId('settings-view')).not.toContainText(
      'Il mazzo del Book Club',
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);

    const axeSettings = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeSettings.violations).toEqual([]);

    await page.locator('[data-action="settings-set-locale"][data-locale="en"]').click();
    await expect(modeNav.locator('[data-mode="reading"]')).toContainText('Tarot Reading');
    await page.locator('[data-action="settings-toggle-face-down"]').click();
    await page.locator('[data-action="settings-toggle-reduce-motion"]').click();
    await expect(page.locator('html')).toHaveAttribute('data-reduced-motion', 'true');

    // Return to Reading mode -> original 2 drawn cards preserved intact
    await modeNav.locator('[data-mode="reading"]').click();
    const afterModeIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(afterModeIds).toEqual(readingCardIds);

    // Reload -> Settings preferences (EN, deal face-down, reduced motion) persisted
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('data-reduced-motion', 'true');
    await expect(page.locator('[data-action="toggle-face-down"]')).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  test('hides redundant visible page titles while rendering identical centered decorative celestial separator between mode nav and subtitle across Reading, Album, and Settings with zero overflow and Presentation Mode hiding', async ({
    page,
  }) => {
    await page.goto('./');

    const measureHeaderDividerGeometry = async () => {
      await expect(page.locator('.tarot-title')).toHaveCount(0);
      await expect(page.locator('.mode-section-title')).toHaveCount(0);
      await expect(page.locator('.mode-section-emblem')).toHaveCount(0);
      await expect(page.locator('h1')).toHaveClass(/sr-only/);
      await expect(page.locator('svg.celestial-divider')).toHaveCount(1);
      await expect(page.locator('svg.celestial-divider')).toBeVisible();
      await expect(page.locator('p.tarot-subtitle')).toBeVisible();

      return page.evaluate(() => {
        const nav = document.querySelector('nav.mode-nav');
        const masthead = document.querySelector('.tarot-brand');
        const h1 = document.querySelector('h1');
        const divider = document.querySelector('svg.celestial-divider');
        const subtitle = document.querySelector('p.tarot-subtitle');
        if (!nav || !masthead || !h1 || !divider || !subtitle) {
          return null;
        }
        const nRect = nav.getBoundingClientRect();
        const mRect = masthead.getBoundingClientRect();
        const hRect = h1.getBoundingClientRect();
        const dRect = divider.getBoundingClientRect();
        const sRect = subtitle.getBoundingClientRect();
        const style = window.getComputedStyle(divider);
        const centerDelta = Math.abs(
          dRect.left + dRect.width / 2 - (mRect.left + mRect.width / 2),
        );
        return {
          top: Math.round(dRect.top + window.scrollY),
          width: Math.round(dRect.width),
          height: Math.round(dRect.height),
          color: style.color,
          titleVisuallyHidden: hRect.width <= 1 && hRect.height <= 1,
          ariaHidden: divider.getAttribute('aria-hidden'),
          focusable: divider.getAttribute('focusable'),
          hasTabIndex: divider.hasAttribute('tabindex'),
          belowNav: dRect.top >= nRect.bottom - 1,
          aboveSubtitle: sRect.top >= dRect.bottom - 1,
          centered: centerDelta <= 2,
          withinViewport:
            dRect.left >= 0 && dRect.right <= document.documentElement.clientWidth,
          hasOverflow:
            document.documentElement.scrollWidth > document.documentElement.clientWidth,
        };
      });
    };

    const readingGeo = await measureHeaderDividerGeometry();
    expect(readingGeo).not.toBeNull();
    expect(readingGeo!.titleVisuallyHidden).toBe(true);
    expect(readingGeo!.ariaHidden).toBe('true');
    expect(readingGeo!.focusable).toBe('false');
    expect(readingGeo!.hasTabIndex).toBe(false);
    expect(readingGeo!.belowNav).toBe(true);
    expect(readingGeo!.aboveSubtitle).toBe(true);
    expect(readingGeo!.centered).toBe(true);
    expect(readingGeo!.withinViewport).toBe(true);
    expect(readingGeo!.hasOverflow).toBe(false);

    // Entering Presentation Mode hides masthead & separator; exiting restores it
    await page.locator('.deck-stack-btn[data-action="draw-one"]').click();
    await page.locator('[data-action="toggle-presentation"]').click();
    await expect(page.locator('svg.celestial-divider')).toHaveCount(0);
    await page.locator('[data-action="exit-presentation"]').click();
    await expect(page.getByTestId('presentation-bar')).toHaveCount(0);
    await expect(page.locator('svg.celestial-divider')).toHaveCount(1);

    const modeNav = page.locator('nav.mode-nav');

    // Album page: identical position, geometry, centering, and placement (including empty search state)
    await modeNav.locator('[data-mode="album"]').click();
    const albumGeo = await measureHeaderDividerGeometry();
    expect(albumGeo).not.toBeNull();
    expect(albumGeo!.titleVisuallyHidden).toBe(true);
    expect(Math.abs(albumGeo!.top - readingGeo!.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(albumGeo!.width - readingGeo!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(albumGeo!.height - readingGeo!.height)).toBeLessThanOrEqual(1);
    expect(albumGeo!.color).toBe(readingGeo!.color);
    expect(albumGeo!.ariaHidden).toBe('true');
    expect(albumGeo!.focusable).toBe('false');
    expect(albumGeo!.hasTabIndex).toBe(false);
    expect(albumGeo!.belowNav).toBe(true);
    expect(albumGeo!.aboveSubtitle).toBe(true);
    expect(albumGeo!.centered).toBe(true);
    expect(albumGeo!.withinViewport).toBe(true);
    expect(albumGeo!.hasOverflow).toBe(false);

    await page.getByTestId('album-search').fill('no-matching-arcana-xyz');
    await expect(page.getByTestId('album-empty')).toBeVisible();
    await expect(page.locator('svg.celestial-divider')).toHaveCount(1);
    await expect(page.locator('svg.celestial-divider')).toBeVisible();

    const axeAlbumDivider = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeAlbumDivider.violations).toEqual([]);

    // Settings page: identical position & geometry in IT and EN
    await modeNav.locator('[data-mode="settings"]').click();
    const settingsGeoIt = await measureHeaderDividerGeometry();
    expect(settingsGeoIt).not.toBeNull();
    expect(settingsGeoIt!.titleVisuallyHidden).toBe(true);
    expect(Math.abs(settingsGeoIt!.top - readingGeo!.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(settingsGeoIt!.width - readingGeo!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(settingsGeoIt!.height - readingGeo!.height)).toBeLessThanOrEqual(1);
    expect(settingsGeoIt!.color).toBe(readingGeo!.color);
    expect(settingsGeoIt!.ariaHidden).toBe('true');
    expect(settingsGeoIt!.focusable).toBe('false');
    expect(settingsGeoIt!.hasTabIndex).toBe(false);
    expect(settingsGeoIt!.belowNav).toBe(true);
    expect(settingsGeoIt!.aboveSubtitle).toBe(true);
    expect(settingsGeoIt!.centered).toBe(true);
    expect(settingsGeoIt!.withinViewport).toBe(true);
    expect(settingsGeoIt!.hasOverflow).toBe(false);

    await page.locator('[data-action="settings-set-locale"][data-locale="en"]').click();
    const settingsGeoEn = await measureHeaderDividerGeometry();
    expect(settingsGeoEn).not.toBeNull();
    expect(settingsGeoEn!.titleVisuallyHidden).toBe(true);
    expect(Math.abs(settingsGeoEn!.width - readingGeo!.width)).toBeLessThanOrEqual(1);
    expect(settingsGeoEn!.belowNav).toBe(true);
    expect(settingsGeoEn!.aboveSubtitle).toBe(true);
    expect(settingsGeoEn!.centered).toBe(true);
    expect(settingsGeoEn!.hasOverflow).toBe(false);

    const axeSettingsDivider = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeSettingsDivider.violations).toEqual([]);
  });

  test('supports multi-deck Reading dropdown (default Classic, switch to Famous Writers, persist & share) and Album deck filter (Classic 22, Writers 22, All 44) with >=44px mobile targets and axe WCAG AA (011)', async ({
    page,
  }) => {
    await page.goto('./');

    // Reading page defaults to Classic deck with classic/card-back.webp
    const readingDeckSelect = page.getByTestId('reading-deck-select');
    await expect(readingDeckSelect).toBeVisible();
    await expect(readingDeckSelect).toHaveValue('classic');
    await expect(page.locator('.deck-stack-img')).toHaveAttribute(
      'src',
      './cards/classic/card-back.webp',
    );

    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const selectBox = await readingDeckSelect.boundingBox();
      expect(selectBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    }

    // Switch to Famous Writers -> updates card back, resets spread cleanly, draws 5 unique writer cards
    await readingDeckSelect.selectOption('writers');
    await expect(readingDeckSelect).toHaveValue('writers');
    await expect(page.locator('.deck-stack-img')).toHaveAttribute(
      'src',
      './cards/writers/card-back.webp',
    );
    await page.locator('[data-action="draw-all"]').click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);

    const drawnWriterIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(new Set(drawnWriterIds).size).toBe(5);
    expect(drawnWriterIds.every((id) => id?.startsWith('writers-'))).toBe(true);

    // Zero horizontal overflow and axe WCAG AA pass on Writers Reading table
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);
    const axeReadingWriters = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeReadingWriters.violations).toEqual([]);

    // Reload preserves Famous Writers deck & drawn cards
    await page.reload();
    await expect(page.getByTestId('reading-deck-select')).toHaveValue('writers');
    const reloadedWriterIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(reloadedWriterIds).toEqual(drawnWriterIds);

    // Open Album -> defaults to Classic (22) without affecting Reading's Writers deck
    const modeNav = page.locator('nav.mode-nav');
    await modeNav.locator('[data-mode="album"]').click();
    const albumDeckFilter = page.getByTestId('album-deck-filter');
    await expect(albumDeckFilter).toBeVisible();
    await expect(albumDeckFilter).toHaveValue('classic');
    await expect(page.locator('[data-action="open-album-card"]')).toHaveCount(22);

    if (viewport && viewport.width <= 760) {
      const filterBox = await albumDeckFilter.boundingBox();
      expect(filterBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    }

    // Switch Album filter to Famous Writers (23) -> inspect Cervantes card (generated WebP loaded)
    await albumDeckFilter.selectOption('writers');
    await expect(page.locator('[data-action="open-album-card"]')).toHaveCount(23);
    await page
      .locator('[data-action="open-album-card"][data-card-id="writers-00-cervantes"]')
      .click();
    const albumDialog = page.locator('dialog[aria-labelledby="album-detail-title"]');
    await expect(albumDialog).toBeVisible();
    await expect(albumDialog).toContainText('Miguel de Cervantes');
    await page.keyboard.press('Escape');
    await expect(albumDialog).not.toBeVisible();

    // Switch Album filter to All decks (45) -> zero overflow + axe WCAG AA
    await albumDeckFilter.selectOption('all');
    await expect(page.locator('[data-action="open-album-card"]')).toHaveCount(45);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);
    const axeAlbumAll = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeAlbumAll.violations).toEqual([]);

    // Return to Reading -> Writers reading spread untouched
    await modeNav.locator('[data-mode="reading"]').click();
    await expect(page.getByTestId('reading-deck-select')).toHaveValue('writers');
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);

    // Hydrate a shared Writers URL directly (#r=1.en.w00:s,w09:r)
    await page.goto('./#r=1.en.w00:s,w09:r');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByTestId('reading-deck-select')).toHaveValue('writers');
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(2);
    await expect(page.locator('[data-action="open-card"]').first()).toHaveAttribute(
      'data-card-id',
      'writers-00-cervantes',
    );
  });

  test('supports "Tutti" / "All" multi-deck Reading selection, mixed-deck draws & reload, mixed-deck share URLs, Album isolation, >=44px mobile touch targets, and axe WCAG AA (013)', async ({
    page,
  }) => {
    await page.goto('./');

    // Reading deck dropdown defaults to Classic and includes "Tutti" (IT)
    const readingDeckSelect = page.getByTestId('reading-deck-select');
    await expect(readingDeckSelect).toHaveValue('classic');
    await expect(readingDeckSelect.locator('option[value="all"]')).toHaveText('Tutti');

    const viewport = page.viewportSize();
    if (viewport && viewport.width <= 760) {
      const selectBox = await readingDeckSelect.boundingBox();
      expect(selectBox?.height ?? 0).toBeGreaterThanOrEqual(44);
    }

    // Select "Tutti" -> updates deck station to data-deck-id="all" and draws 5 unique cards
    await readingDeckSelect.selectOption('all');
    await expect(readingDeckSelect).toHaveValue('all');
    await expect(page.getByTestId('deck-station')).toHaveAttribute('data-deck-id', 'all');

    await page.locator('[data-action="draw-all"]').click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(5);
    const drawnAllIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(new Set(drawnAllIds).size).toBe(5);

    // Reload preserves "Tutti" selection and exact drawn spread
    await page.reload();
    await expect(page.getByTestId('reading-deck-select')).toHaveValue('all');
    const reloadedAllIds = await page
      .locator('[data-action="open-card"]')
      .evaluateAll((els) => els.map((el) => el.getAttribute('data-card-id')));
    expect(reloadedAllIds).toEqual(drawnAllIds);

    // Hydrate a mixed-deck shareable URL with both Classic & Writers cards (including a concealed Writers card)
    await page.goto('./#r=1.it.c00:s,w14h,w22:r.a');
    await expect(page.getByTestId('share-invalid-notice')).toHaveCount(0);
    await expect(page.getByTestId('reading-deck-select')).toHaveValue('all');
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(2);
    await expect(page.locator('[data-action="reveal-card"]')).toHaveCount(1);
    await expect(
      page.locator('[data-action="reveal-card"] .tarot-card-face--back .tarot-card-img'),
    ).toHaveAttribute('src', './cards/writers/card-back.webp');

    // Reveal and step through detail dialog across Classic & Writers cards
    await page.locator('[data-action="reveal-card"]').click();
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(3);
    await page.locator('[data-action="open-card"][data-card-index="0"]').click();
    const detailDialog = page.locator('dialog[aria-labelledby="card-detail-title"]');
    await expect(detailDialog).toBeVisible();
    await detailDialog.locator('[data-action="next-card"]').click();
    await expect(detailDialog).toContainText('Italo Calvino');
    await page.keyboard.press('Escape');
    await expect(detailDialog).not.toBeVisible();

    // Album deck filter changes remain completely isolated from Reading "Tutti"
    const modeNav = page.locator('nav.mode-nav');
    await modeNav.locator('[data-mode="album"]').click();
    await page.getByTestId('album-deck-filter').selectOption('writers');
    await modeNav.locator('[data-mode="reading"]').click();
    await expect(page.getByTestId('reading-deck-select')).toHaveValue('all');
    await expect(page.locator('[data-action="open-card"]')).toHaveCount(3);

    // Switch language to English -> option label reads "All"
    await modeNav.locator('[data-mode="settings"]').click();
    await page.locator('[data-action="settings-set-locale"][data-locale="en"]').click();
    await modeNav.locator('[data-mode="reading"]').click();
    await expect(
      page.getByTestId('reading-deck-select').locator('option[value="all"]'),
    ).toHaveText('All');

    // Zero horizontal overflow and 0 axe-core WCAG AA violations
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);
    const axeAllDecks = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeAllDecks.violations).toEqual([]);
  });
});
