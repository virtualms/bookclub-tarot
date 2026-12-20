import { fireEvent, waitFor } from '@testing-library/dom';
import axe from 'axe-core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountBookclubTarotApp } from '../../src/ui/app-controller';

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
}

describe('Integration — Automated Accessibility (axe-core, FR-012, SC-005)', () => {
  let root: HTMLDivElement;

  beforeEach(() => {
    document.body.innerHTML = '';
    root = document.createElement('div');
    document.body.appendChild(root);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  it('passes axe-core checks on empty reading table', async () => {
    mountBookclubTarotApp({ root, storage: createMemoryStorage() });
    await expectNoA11yViolations(root);
  });

  it('passes axe-core checks with a full 5-card spread and open card detail dialog', async () => {
    mountBookclubTarotApp({ root, storage: createMemoryStorage() });
    fireEvent.click(root.querySelector('[data-action="quick-deal"][data-count="5"]')!);
    await expectNoA11yViolations(root);

    fireEvent.click(
      root.querySelector('[data-action="open-card"][data-card-index="0"]')!,
    );
    await expectNoA11yViolations(root);
  });

  it('passes axe-core checks when the clipboard fallback dialog is open', async () => {
    mountBookclubTarotApp({
      root,
      storage: createMemoryStorage(),
      copyFn: vi.fn().mockResolvedValue(false),
    });

    fireEvent.click(root.querySelector('[data-action="quick-deal"][data-count="2"]')!);
    fireEvent.click(root.querySelector('[data-action="copy-guide"]')!);

    await waitFor(() => {
      expect(
        root.querySelector('dialog.tarot-dialog--compact')?.hasAttribute('open'),
      ).toBe(true);
    });
    await expectNoA11yViolations(root);
  });
});
