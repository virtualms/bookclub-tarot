import { getUiCopy } from '../data/i18n';
import type { Locale } from '../domain/types';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof navigator.clipboard.writeText !== 'function'
  ) {
    return false;
  }

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function renderCopyFallbackContent(text: string, locale: Locale): string {
  const copy = getUiCopy(locale);
  return `
    <div class="dialog-header">
      <h2 id="copy-fallback-title" class="dialog-badge">
        ${escapeHtml(copy.copyFallbackTitle)}
      </h2>
      <button
        type="button"
        class="dialog-close-btn"
        data-action="close-fallback"
        aria-label="${escapeHtml(copy.closeLabel)}"
      >
        ✕ ${escapeHtml(copy.closeLabel)}
      </button>
    </div>
    <div class="fallback-body" tabindex="0">
      <p class="deck-hint-text">${escapeHtml(copy.copyFallbackHint)}</p>
      <textarea
        class="fallback-textarea"
        readonly
        aria-label="${escapeHtml(copy.copyFallbackTitle)}"
      >${escapeHtml(text)}</textarea>
      <div class="action-bar">
        <button
          type="button"
          class="btn btn--primary"
          data-action="select-fallback-text"
        >
          ${escapeHtml(copy.copyFallbackSelectAll)}
        </button>
      </div>
    </div>
  `;
}
