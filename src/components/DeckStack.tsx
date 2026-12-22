import { motion, useReducedMotion } from 'motion/react';
import { CARD_BACK_IMAGE_PATH } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { Locale } from '../domain/types';
import { CARD_HOVER_SPRING, DECK_SHUFFLE_KEYFRAMES } from '../motion/presets';

export interface DeckStackProps {
  readonly locale: Locale;
  readonly drawnCount: number;
  readonly shuffleVersion: number;
  readonly onDrawOne: () => void;
}

/**
 * Interactive tabletop Tarot deck stack positioned beside the spread slots.
 * Clicking or activating the deck draws the next card directly and plays a
 * non-blocking GPU riffle animation whenever a New Reading reshuffles the deck.
 */
export function DeckStack({
  locale,
  drawnCount,
  shuffleVersion,
  onDrawOne,
}: DeckStackProps) {
  const copy = getUiCopy(locale);
  const prefersReducedMotion = useReducedMotion();
  const isFull = drawnCount >= MAX_SPREAD_CARDS;
  const shouldAnimateShuffle = shuffleVersion > 0 && !prefersReducedMotion;

  return (
    <aside
      className="deck-station"
      data-testid="deck-station"
      aria-label={copy.deckHeading}
    >
      <div className="slot-header">
        <span className="slot-index deck-station__heading">{copy.deckHeading}</span>
      </div>

      <motion.button
        type="button"
        className="deck-stack-btn"
        data-action="draw-one"
        data-shuffle-version={shuffleVersion}
        aria-label={isFull ? copy.deckLimitReached : copy.drawCardAria}
        disabled={isFull}
        onClick={onDrawOne}
        whileHover={isFull ? undefined : { y: -4 }}
        whileTap={isFull ? undefined : { y: -1, scale: 0.98 }}
        transition={CARD_HOVER_SPRING}
      >
        <motion.span
          key={`left-${shuffleVersion}`}
          className="deck-stack-layer deck-stack-layer--left"
          aria-hidden="true"
          animate={shouldAnimateShuffle ? DECK_SHUFFLE_KEYFRAMES.leftLayer : undefined}
          transition={DECK_SHUFFLE_KEYFRAMES.transition}
        />
        <motion.span
          key={`right-${shuffleVersion}`}
          className="deck-stack-layer deck-stack-layer--right"
          aria-hidden="true"
          animate={shouldAnimateShuffle ? DECK_SHUFFLE_KEYFRAMES.rightLayer : undefined}
          transition={DECK_SHUFFLE_KEYFRAMES.transition}
        />
        <motion.span
          key={`top-${shuffleVersion}`}
          className="deck-stack-visual"
          animate={shouldAnimateShuffle ? DECK_SHUFFLE_KEYFRAMES.topCard : undefined}
          transition={DECK_SHUFFLE_KEYFRAMES.transition}
        >
          <img
            className="deck-stack-img"
            src={CARD_BACK_IMAGE_PATH}
            alt={copy.deckBackAlt}
            width={600}
            height={960}
            decoding="async"
          />
        </motion.span>
      </motion.button>

      <span
        className={`deck-station__cue ${isFull ? 'deck-station__cue--full' : ''}`}
        data-testid="deck-cue"
      >
        ✦ {isFull ? copy.deckFullCue : copy.deckDrawCue}
      </span>
    </aside>
  );
}
