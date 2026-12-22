import { motion } from 'motion/react';
import { useState } from 'react';
import { CARD_BACK_IMAGE_PATH } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import type {
  Locale,
  NarrativeModifier,
  SlotNumber,
  TarotCard as TarotCardModel,
} from '../domain/types';
import {
  CARD_DEAL_ANIMATE,
  CARD_DEAL_INITIAL,
  CARD_HOVER_POSE,
  CARD_TAP_POSE,
  getCardFlipTransition,
} from '../motion/presets';
import { ArtNouveauFrameSvg } from './artwork/ArtNouveauFrameSvg';

export interface TarotCardProps {
  readonly card: TarotCardModel;
  readonly position: SlotNumber;
  readonly modifier: NarrativeModifier | null;
  readonly index: number;
  readonly locale: Locale;
  readonly dealStaggerOrder?: number;
  readonly onOpen: (index: number) => void;
  readonly buttonRef?: (element: HTMLButtonElement | null) => void;
}

/**
 * Interactive 3D flip tarot card button with interruptible Motion deal-and-flip
 * choreography, broken-image resilience, and Art Nouveau gold filigree frame.
 */
export function TarotCard({
  card,
  position,
  modifier,
  index,
  locale,
  dealStaggerOrder,
  onOpen,
  buttonRef,
}: TarotCardProps) {
  const [imageBroken, setImageBroken] = useState(false);

  const copy = getUiCopy(locale);
  const title = card.title[locale];
  const modifierLabel = modifier ? modifier.label[locale] : null;
  const ariaLabel = copy.cardAriaLabel(position, card.numeral, title, modifierLabel);
  const isFreshlyDealt = dealStaggerOrder !== undefined;

  return (
    <button
      ref={buttonRef}
      type="button"
      className="tarot-card-btn"
      data-action="open-card"
      data-card-index={index}
      data-card-id={card.id}
      data-theme={card.accentTheme}
      aria-label={ariaLabel}
      onClick={() => onOpen(index)}
    >
      <motion.span
        className="tarot-card-inner"
        initial={isFreshlyDealt ? CARD_DEAL_INITIAL : false}
        animate={CARD_DEAL_ANIMATE}
        transition={getCardFlipTransition(dealStaggerOrder ?? 0)}
        whileHover={CARD_HOVER_POSE}
        whileTap={CARD_TAP_POSE}
      >
        <span className="tarot-card-face tarot-card-face--back" aria-hidden="true">
          <img
            className="tarot-card-img"
            src={CARD_BACK_IMAGE_PATH}
            alt=""
            width={600}
            height={960}
            loading="eager"
            decoding="sync"
          />
        </span>

        <span className="tarot-card-face tarot-card-face--front">
          <span className="tarot-card-art-wrap">
            <img
              className={`tarot-card-img ${imageBroken ? 'tarot-card-img--broken' : ''}`}
              src={card.imagePath}
              alt={card.visualDescription[locale]}
              width={600}
              height={960}
              decoding="async"
              onError={() => setImageBroken(true)}
            />
          </span>
          <span className="tarot-card-scrim" aria-hidden="true" />
          <ArtNouveauFrameSvg />
          <span className="tarot-numeral-badge" aria-hidden="true">
            {card.numeral}
          </span>
          <span className="tarot-title-plate" aria-hidden="true">
            <span className="tarot-card-title">{title}</span>
            <span className="tarot-card-cue">{copy.clickCardCue}</span>
          </span>
        </span>
      </motion.span>
    </button>
  );
}
