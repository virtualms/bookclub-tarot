import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TarotHeader } from '../../src/components/TarotHeader';
import { getUiCopy } from '../../src/data/i18n';
import type { AppMode } from '../../src/domain/types';

afterEach(() => {
  cleanup();
});

describe('TarotHeader', () => {
  it.each<[AppMode, string]>([
    ['reading', 'reading-heading'],
    ['album', 'album-heading'],
    ['settings', 'settings-heading'],
  ])(
    'omits visible page title in %s mode while keeping sr-only heading, decorative celestial divider, and localized subtitle',
    (mode, expectedHeadingId) => {
      const { container } = render(
        <TarotHeader locale="it" activeMode={mode} onChangeMode={vi.fn()} />,
      );

      expect(container.querySelector('.tarot-title')).toBeNull();
      expect(container.querySelector('.mode-section-title')).toBeNull();
      expect(container.querySelector('.mode-section-emblem')).toBeNull();

      const brand = container.querySelector('.tarot-brand');
      expect(brand).not.toBeNull();

      const children = Array.from(brand!.children);
      expect(children).toHaveLength(3);
      expect(children[0]?.tagName.toLowerCase()).toBe('h1');
      expect(children[0]?.classList.contains('sr-only')).toBe(true);
      expect(children[0]?.id).toBe(expectedHeadingId);
      expect(children[1]?.matches('svg.celestial-divider')).toBe(true);
      expect(children[2]?.matches('p.tarot-subtitle')).toBe(true);

      const copy = getUiCopy('it');
      const expectedSubtitle =
        mode === 'album'
          ? copy.albumSubtitle
          : mode === 'settings'
            ? copy.settingsSubtitle
            : copy.appSubtitle;
      expect(children[2]?.textContent).toBe(expectedSubtitle);

      const divider = children[1]!;
      expect(divider.getAttribute('aria-hidden')).toBe('true');
      expect(divider.getAttribute('focusable')).toBe('false');
      expect(divider.hasAttribute('tabindex')).toBe(false);
      expect(
        divider.querySelectorAll('a, button, input, select, textarea, [tabindex]'),
      ).toHaveLength(0);
    },
  );
});
