import { renderArtNouveauFrameSvg } from '../artwork/frame';
import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { SPREAD_POSITIONS } from '../data/positions';
import type { ReadingState } from '../domain/types';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderCardDetailContent(state: ReadingState): string {
  if (state.activeCardIndex === null) {
    return '';
  }

  const slot = state.drawn[state.activeCardIndex];
  if (!slot) {
    return '';
  }

  const card = getCardById(slot.cardId);
  const position = SPREAD_POSITIONS[slot.position - 1];
  const { locale } = state;
  const copy = getUiCopy(locale);
  const totalDrawn = state.drawn.length;
  const showNav = totalDrawn > 1;
  const lensLabel = position ? position.label[locale] : '';

  const keywordsHtml = card.keywords[locale]
    .map((kw) => `<li class="keyword-chip">${escapeHtml(kw)}</li>`)
    .join('');

  const hintsHtml = card.discussionHints[locale]
    .map(
      (hint, idx) => `
        <li class="hint-item">
          <span class="hint-number" aria-hidden="true">${idx + 1}.</span>
          <span>${escapeHtml(hint)}</span>
        </li>
      `,
    )
    .join('');

  return `
    <div class="dialog-header">
      <div class="dialog-meta">
        <span class="dialog-badge">
          ${escapeHtml(copy.dialogPositionBadge(state.activeCardIndex + 1, totalDrawn))}
        </span>
        <span class="dialog-lens-tag">${escapeHtml(lensLabel)}</span>
      </div>
      <button
        type="button"
        class="dialog-close-btn"
        data-action="close-dialog"
        aria-label="${escapeHtml(copy.closeLabel)}"
      >
        ✕ ${escapeHtml(copy.closeLabel)}
      </button>
    </div>

    <div class="dialog-body" tabindex="0">
      <div class="dialog-artwork-col">
        <div class="dialog-card-frame">
          <img
            class="dialog-card-img"
            src="${card.imagePath}"
            alt="${escapeHtml(card.visualDescription[locale])}"
            width="600"
            height="960"
            decoding="async"
          />
          ${renderArtNouveauFrameSvg()}
        </div>
      </div>

      <div class="dialog-copy-col">
        <div class="dialog-card-heading">
          <span class="dialog-numeral">${escapeHtml(card.numeral)}</span>
          <h2 id="card-detail-title" class="dialog-title">
            ${escapeHtml(card.title[locale])}
          </h2>
        </div>

        <section aria-labelledby="dialog-keywords-heading">
          <h3 id="dialog-keywords-heading" class="dialog-section-label">
            ${escapeHtml(copy.keywordsHeading)}
          </h3>
          <ul class="keyword-list">
            ${keywordsHtml}
          </ul>
        </section>

        <section aria-labelledby="dialog-meaning-heading">
          <h3 id="dialog-meaning-heading" class="dialog-section-label">
            ${escapeHtml(copy.literaryMeaningHeading)}
          </h3>
          <p class="literary-description">
            ${escapeHtml(card.literaryDescription[locale])}
          </p>
        </section>

        <section aria-labelledby="dialog-hints-heading">
          <h3 id="dialog-hints-heading" class="dialog-section-label">
            ${escapeHtml(copy.discussionHintsHeading)}
          </h3>
          <ol class="hints-list">
            ${hintsHtml}
          </ol>
        </section>
      </div>
    </div>

    ${
      showNav
        ? `
      <div class="dialog-footer">
        <button
          type="button"
          class="btn btn--secondary"
          data-action="prev-card"
        >
          ← ${escapeHtml(copy.prevCardLabel)}
        </button>
        <button
          type="button"
          class="btn btn--secondary"
          data-action="next-card"
        >
          ${escapeHtml(copy.nextCardLabel)} →
        </button>
      </div>
    `
        : ''
    }
  `;
}
