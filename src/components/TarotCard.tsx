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
  CARD_DEAL_FACE_DOWN_INITIAL,
  CARD_DEAL_INITIAL,
  CARD_FACE_DOWN_ANIMATE,
  CARD_HOVER_POSE,
  CARD_TAP_POSE,
  getCardFlipTransition,
  getCardRevealTransition,
} from '../motion/presets';
import { ArtNouveauFrameSvg } from './artwork/ArtNouveauFrameSvg';

export interface TarotCardProps {
  readonly card: TarotCardModel;
  readonly position: SlotNumber;
  readonly modifier: NarrativeModifier | null;
  readonly revealed?: boolean;
  readonly index: number;
  readonly locale: Locale;
  readonly dealStaggerOrder?: number;
  readonly revealStaggerOrder?: number;
  readonly onOpen: (index: number) => void;
  readonly onReveal?: (index: number) => void;
  readonly buttonRef?: (element: HTMLButtonElement | null) => void;
}

/**
 * Interactive 3D flip tarot card button with interruptible Motion deal-and-flip
 * choreography, spoiler-safe face-down mode, broken-image resilience, and
 * Art Nouveau gold filigree frame.
 */
export function TarotCard({
  card,
  position,
  modifier,
  revealed = true,
  index,
  locale,
  dealStaggerOrder,
  revealStaggerOrder,
  onOpen,
  onReveal,
  buttonRef,
}: TarotCardProps) {
  const [imageBroken, setImageBroken] = useState(false);

  const copy = getUiCopy(locale);
  const title = card.title[locale];
  const modifierLabel = modifier ? modifier.label[locale] : null;
  const ariaLabel = revealed
    ? copy.cardAriaLabel(position, card.numeral, title, modifierLabel)
    : copy.cardFaceDownAria(position);
  const isFreshlyDealt = dealStaggerOrder !== undefined;

  const initialPose = isFreshlyDealt
    ? revealed
      ? CARD_DEAL_INITIAL
      : CARD_DEAL_FACE_DOWN_INITIAL
    : false;

  const targetPose = revealed ? CARD_DEAL_ANIMATE : CARD_FACE_DOWN_ANIMATE;
  const transition =
    revealStaggerOrder !== undefined
      ? getCardRevealTransition(revealStaggerOrder)
      : getCardFlipTransition(dealStaggerOrder ?? 0);

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`tarot-card-btn ${revealed ? '' : 'tarot-card-btn--concealed'}`}
      data-action={revealed ? 'open-card' : 'reveal-card'}
      data-revealed={revealed ? 'true' : 'false'}
      data-card-index={index}
      data-card-id={revealed ? card.id : undefined}
      data-theme={revealed ? card.accentTheme : undefined}
      aria-label={ariaLabel}
      onClick={() => (revealed ? onOpen(index) : onReveal?.(index))}
    >
      <motion.span
        className="tarot-card-inner"
        initial={initialPose}
        animate={targetPose}
        transition={transition}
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
          {!revealed ? (
            <span className="tarot-back-cue">✦ {copy.revealCardCue}</span>
          ) : null}
        </span>

        <span
          className="tarot-card-face tarot-card-face--front"
          aria-hidden={!revealed || undefined}
        >
          <span className="tarot-card-art-wrap">
            <img
              className={`tarot-card-img ${imageBroken ? 'tarot-card-img--broken' : ''}`}
              src={card.imagePath}
              alt={revealed ? card.visualDescription[locale] : ''}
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
