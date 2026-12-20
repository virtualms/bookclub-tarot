import { renderCelestialDividerSvg } from '../artwork/frame';
import { CARD_BACK_IMAGE_PATH, getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS, getModifierById } from '../data/positions';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { ReadingState, SlotNumber } from '../domain/types';
import { renderTarotCardButton } from './render-card';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export interface RenderTableOptions {
  readonly state: ReadingState;
  readonly newlyDrawnIndices: ReadonlySet<number>;
}

const SLOTS: readonly SlotNumber[] = [1, 2, 3, 4, 5];

export function renderReadingTable(options: RenderTableOptions): string {
  const { state, newlyDrawnIndices } = options;
  const { locale, drawn, copyStatus } = state;
  const copy = getUiCopy(locale);
  const drawnCount = drawn.length;
  const isFull = drawnCount >= MAX_SPREAD_CARDS;
  const isEmpty = drawnCount === 0;

  let staggerOrder = 0;

  const slotsHtml = SLOTS.map((position, index) => {
    const slot = drawn[index];

    if (slot) {
      const card = getCardById(slot.cardId);
      const activeMod = slot.modifierId ? getModifierById(slot.modifierId) : null;
      const justDrawn = newlyDrawnIndices.has(index);
      const dealDelayMs = justDrawn ? staggerOrder * 85 : 0;
      if (justDrawn) {
        staggerOrder += 1;
      }

      const modifierOptionsHtml = [
        `<option value="">${escapeHtml(
          activeMod ? `— ${copy.modifierClearCta}` : copy.modifierPlaceholder,
        )}</option>`,
        ...NARRATIVE_MODIFIERS.map(
          (mod) => `
            <option value="${mod.id}" ${slot.modifierId === mod.id ? 'selected' : ''}>
              ${escapeHtml(mod.label[locale])}
            </option>
          `,
        ),
      ].join('');

      return `
        <li class="spread-slot" data-slot="${position}">
          <div class="slot-header">
            <span class="slot-index">0${position}</span>
            <span class="slot-lens">${escapeHtml(copy.slotTitle(position))}</span>
          </div>
          ${renderTarotCardButton({
            card,
            position,
            modifier: activeMod,
            index,
            locale,
            justDrawn,
            dealDelayMs,
          })}
          <div class="card-modifier-bar">
            <select
              class="modifier-select ${activeMod ? 'modifier-select--active' : ''}"
              data-action="select-modifier"
              data-card-index="${index}"
              aria-label="${escapeHtml(copy.modifierSelectAria(position, card.title[locale]))}"
            >
              ${modifierOptionsHtml}
            </select>
            <button
              type="button"
              class="modifier-random-btn"
              data-action="random-modifier"
              data-card-index="${index}"
              aria-label="${escapeHtml(copy.modifierRandomAria(card.title[locale]))}"
              title="${escapeHtml(copy.modifierRandomCta)}"
            >
              <span aria-hidden="true">✦</span>
            </button>
          </div>
        </li>
      `;
    }

    return `
      <li class="spread-slot" data-slot="${position}">
        <div class="slot-header">
          <span class="slot-index">0${position}</span>
          <span class="slot-lens">${escapeHtml(copy.slotTitle(position))}</span>
        </div>
        <div
          class="empty-slot-placeholder"
          aria-label="${escapeHtml(copy.emptySlotLabel(position))}"
        >
          <span class="empty-slot-star" aria-hidden="true">✦</span>
          <p class="empty-slot-cue">${escapeHtml(copy.emptySlotCue)}</p>
        </div>
      </li>
    `;
  }).join('');

  const quickDealHtml = isEmpty
    ? `
      <div class="quick-deal-bar" role="group" aria-label="${escapeHtml(copy.quickDealLabel)}">
        <span class="quick-deal-label">${escapeHtml(copy.quickDealLabel)}</span>
        ${SLOTS.map(
          (count) => `
            <button
              type="button"
              class="quick-deal-btn"
              data-action="quick-deal"
              data-count="${count}"
              aria-label="${escapeHtml(copy.quickDealAria(count))}"
            >
              ${escapeHtml(copy.quickDealOption(count))}
            </button>
          `,
        ).join('')}
      </div>
    `
    : '';

  const copyFeedbackHtml =
    copyStatus === 'copied'
      ? `<p class="status-banner" role="status">${escapeHtml(copy.copySuccessToast)}</p>`
      : '';

  return `
    <div class="tarot-shell">
      <header class="tarot-header">
        <div class="tarot-topbar">
          <div
            class="lang-switch"
            role="group"
            aria-label="${escapeHtml(copy.languageLabel)}"
          >
            <button
              type="button"
              class="lang-switch__btn"
              data-action="set-locale"
              data-locale="it"
              aria-pressed="${locale === 'it' ? 'true' : 'false'}"
            >
              IT
            </button>
            <button
              type="button"
              class="lang-switch__btn"
              data-action="set-locale"
              data-locale="en"
              aria-pressed="${locale === 'en' ? 'true' : 'false'}"
            >
              EN
            </button>
          </div>
        </div>

        <div class="tarot-brand">
          <h1 class="tarot-title">${escapeHtml(copy.appTitle)}</h1>
          ${renderCelestialDividerSvg()}
          <p class="tarot-subtitle">${escapeHtml(copy.appSubtitle)}</p>
        </div>
      </header>

      <main class="tarot-main">
        <section class="deck-altar" aria-label="${escapeHtml(copy.deckRegionLabel)}">
          <button
            type="button"
            class="deck-stack-btn"
            data-action="draw-one"
            aria-label="${escapeHtml(copy.drawCardAria)}"
            ${isFull ? 'disabled' : ''}
          >
            <span class="deck-stack-visual">
              <img
                class="deck-stack-img"
                src="${CARD_BACK_IMAGE_PATH}"
                alt="${escapeHtml(copy.deckBackAlt)}"
                width="600"
                height="960"
                decoding="async"
              />
            </span>
          </button>

          <div class="deck-controls">
            <div class="deck-status-row">
              <p class="drawn-counter" data-testid="drawn-counter">
                ${escapeHtml(copy.drawnCounter(drawnCount, MAX_SPREAD_CARDS))}
              </p>
            </div>

            <p class="deck-hint-text ${isFull ? 'deck-hint-text--complete' : ''}">
              ${escapeHtml(isFull ? copy.deckLimitReached : copy.emptyTableHint)}
            </p>

            <div class="action-bar">
              <button
                type="button"
                class="btn btn--primary"
                data-action="draw-one"
                ${isFull ? 'disabled' : ''}
              >
                <span aria-hidden="true">✦</span>
                <span>${escapeHtml(copy.drawCardCta)}</span>
              </button>

              ${
                !isEmpty
                  ? `
                <button
                  type="button"
                  class="btn btn--secondary"
                  data-action="copy-guide"
                >
                  ${escapeHtml(copy.copyGuideCta)}
                </button>
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-action="reset-reading"
                >
                  ${escapeHtml(copy.newReadingCta)}
                </button>
              `
                  : ''
              }
            </div>

            ${quickDealHtml}
            ${copyFeedbackHtml}
          </div>
        </section>

        <section
          class="spread-section"
          aria-label="${escapeHtml(copy.spreadRegionLabel)}"
        >
          <ol class="spread-grid">
            ${slotsHtml}
          </ol>
        </section>
      </main>

      <footer class="tarot-footer">
        <p>${escapeHtml(copy.footerNote)}</p>
      </footer>
    </div>
  `;
}
