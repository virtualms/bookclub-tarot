import { renderArtNouveauFrameSvg } from '../artwork/frame';
import { getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS, getModifierById } from '../data/positions';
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
  const activeMod = slot.modifierId ? getModifierById(slot.modifierId) : null;
  const { locale } = state;
  const copy = getUiCopy(locale);
  const totalDrawn = state.drawn.length;
  const showNav = totalDrawn > 1;
  const cardIndex = state.activeCardIndex;

  const keywordsHtml = card.keywords[locale]
    .map((kw) => `<li class="keyword-chip">${escapeHtml(kw)}</li>`)
    .join('');

  const modifierChipsHtml = NARRATIVE_MODIFIERS.map((mod) => {
    const isActive = slot.modifierId === mod.id;
    return `
      <button
        type="button"
        class="modifier-chip ${isActive ? 'modifier-chip--active' : ''}"
        data-action="toggle-modifier"
        data-card-index="${cardIndex}"
        data-modifier-id="${mod.id}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        ${escapeHtml(mod.label[locale])}
      </button>
    `;
  }).join('');

  const activeModifierCalloutHtml = activeMod
    ? `
      <div class="modifier-active-callout">
        <span class="modifier-active-label">
          ✦ ${escapeHtml(copy.modifierActivePrefix)}: ${escapeHtml(activeMod.label[locale])}
        </span>
        <p class="modifier-active-cue">${escapeHtml(activeMod.cue[locale])}</p>
      </div>
    `
    : `<p class="modifier-section-hint">${escapeHtml(copy.modifierSectionHint)}</p>`;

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
          ${escapeHtml(copy.dialogPositionBadge(cardIndex + 1, totalDrawn))}
        </span>
        ${
          activeMod
            ? `<span class="dialog-modifier-tag">✦ ${escapeHtml(activeMod.label[locale])}</span>`
            : ''
        }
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
            loading="eager"
            decoding="sync"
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

        <section class="dialog-modifier-section" aria-labelledby="dialog-modifier-heading">
          <div class="dialog-modifier-head">
            <h3 id="dialog-modifier-heading" class="dialog-section-label">
              ${escapeHtml(copy.modifierSectionHeading)}
            </h3>
            <button
              type="button"
              class="modifier-chip modifier-chip--random"
              data-action="random-modifier"
              data-card-index="${cardIndex}"
              aria-label="${escapeHtml(copy.modifierRandomAria(card.title[locale]))}"
            >
              ✦ ${escapeHtml(copy.modifierRandomCta)}
            </button>
          </div>
          <div class="modifier-chip-group" role="group" aria-labelledby="dialog-modifier-heading">
            ${modifierChipsHtml}
          </div>
          ${activeModifierCalloutHtml}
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
