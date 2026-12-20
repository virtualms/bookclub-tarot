import { renderArtNouveauFrameSvg } from '../artwork/frame';
import { CARD_BACK_IMAGE_PATH } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import type { Locale, NarrativeModifier, SlotNumber, TarotCard } from '../domain/types';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export interface RenderCardOptions {
  readonly card: TarotCard;
  readonly position: SlotNumber;
  readonly modifier: NarrativeModifier | null;
  readonly index: number;
  readonly locale: Locale;
  readonly justDrawn: boolean;
  readonly dealDelayMs: number;
}

export function renderTarotCardButton(options: RenderCardOptions): string {
  const { card, position, modifier, index, locale, justDrawn, dealDelayMs } = options;
  const copy = getUiCopy(locale);
  const title = card.title[locale];
  const modifierLabel = modifier ? modifier.label[locale] : null;
  const ariaLabel = copy.cardAriaLabel(position, card.numeral, title, modifierLabel);
  const classes = justDrawn
    ? 'tarot-card-btn tarot-card-btn--just-drawn'
    : 'tarot-card-btn';
  const styleAttr = justDrawn ? ` style="--deal-delay: ${dealDelayMs}ms"` : '';

  return `
    <button
      type="button"
      class="${classes}"
      data-action="open-card"
      data-card-index="${index}"
      data-card-id="${card.id}"
      data-theme="${card.accentTheme}"
      aria-label="${escapeHtml(ariaLabel)}"
      ${styleAttr}
    >
      <span class="tarot-card-inner">
        <span class="tarot-card-face tarot-card-face--back" aria-hidden="true">
          <img
            class="tarot-card-img"
            src="${CARD_BACK_IMAGE_PATH}"
            alt=""
            width="600"
            height="960"
            loading="eager"
            decoding="sync"
          />
        </span>
        <span class="tarot-card-face tarot-card-face--front">
          <span class="tarot-card-art-wrap">
            <img
              class="tarot-card-img"
              src="${card.imagePath}"
              alt="${escapeHtml(card.visualDescription[locale])}"
              width="600"
              height="960"
              decoding="async"
            />
          </span>
          <span class="tarot-card-scrim" aria-hidden="true"></span>
          ${renderArtNouveauFrameSvg()}
          <span class="tarot-numeral-badge" aria-hidden="true">${escapeHtml(card.numeral)}</span>
          <span class="tarot-title-plate" aria-hidden="true">
            <span class="tarot-card-title">${escapeHtml(title)}</span>
            <span class="tarot-card-cue">${escapeHtml(copy.clickCardCue)}</span>
          </span>
        </span>
      </span>
    </button>
  `;
}
