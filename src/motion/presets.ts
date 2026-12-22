import type { TargetAndTransition, Transition, Variants } from 'motion/react';

/**
 * Centralized motion tokens and presets for Bookclub Tarot.
 * Adjust timing curves, spring physics, or stagger cadence here to customize
 * motion feel across the entire application from one place.
 */
export const MOTION_TIMING = {
  staggerStepSec: 0.085,
  fastSec: 0.14,
  flipSec: 0.54,
  shuffleSec: 0.46,
  dialogSec: 0.18,
  contentSwapSec: 0.2,
} as const;

/** Signature luxury deceleration curve matching `--ease-luxury` in tokens.css. */
export const LUXURY_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Tactile hover/tap spring for interactive tarot cards and deck controls. */
export const CARD_HOVER_SPRING: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 26,
  mass: 0.8,
};

/** Initial 3D face-down state for freshly dealt tarot cards (keep opacity 1 so preserve-3d never flattens). */
export const CARD_DEAL_INITIAL = {
  rotateY: 180,
  scale: 0.94,
  y: 12,
} as const;

/** Settled face-up state for revealed tarot cards. */
export const CARD_DEAL_ANIMATE = {
  rotateY: 0,
  scale: 1,
  y: 0,
} as const;

/** Initial entry state for cards dealt concealed (face-down). */
export const CARD_DEAL_FACE_DOWN_INITIAL = {
  rotateY: 180,
  scale: 0.94,
  y: 12,
} as const;

/** Settled face-down state for concealed tarot cards awaiting reveal. */
export const CARD_FACE_DOWN_ANIMATE = {
  rotateY: 180,
  scale: 1,
  y: 0,
} as const;

/** GPU-composited hover elevation on revealed cards. */
export const CARD_HOVER_POSE = {
  y: -6,
  scale: 1.015,
} as const;

/** Subtle tactile press feedback on revealed cards. */
export const CARD_TAP_POSE = {
  y: -2,
  scale: 0.985,
} as const;

/** Build the staggered deal-and-flip transition for a newly drawn card. */
export function getCardFlipTransition(staggerOrder: number): Transition {
  return {
    duration: MOTION_TIMING.flipSec,
    delay: Math.max(0, staggerOrder) * MOTION_TIMING.staggerStepSec,
    ease: LUXURY_EASE,
  };
}

/** Build the staggered flip transition when revealing concealed cards. */
export function getCardRevealTransition(staggerOrder: number): Transition {
  return {
    duration: MOTION_TIMING.flipSec,
    delay: Math.max(0, staggerOrder) * MOTION_TIMING.staggerStepSec,
    ease: LUXURY_EASE,
  };
}

/** Non-blocking (< 600 ms) deck shuffle riffle keyframes for decorative stack layers. */
export const DECK_SHUFFLE_KEYFRAMES: {
  readonly leftLayer: TargetAndTransition;
  readonly rightLayer: TargetAndTransition;
  readonly topCard: TargetAndTransition;
  readonly transition: Transition;
} = {
  leftLayer: {
    x: [-6, -18, 4, -6],
    y: [5, 2, 4, 5],
    rotate: [-3, -9, 1.5, -3],
  },
  rightLayer: {
    x: [5, 17, -3, 5],
    y: [3, 1, 3, 3],
    rotate: [2.5, 8.5, -1.5, 2.5],
  },
  topCard: {
    y: [0, -5, 1, 0],
    rotate: [0, -2, 1.5, 0],
  },
  transition: {
    duration: MOTION_TIMING.shuffleSec,
    ease: LUXURY_EASE,
  },
};

/** Smooth entrance/exit variants for the conditional quick-deal preset bar. */
export const QUICK_DEAL_VARIANTS: Variants = {
  initial: { opacity: 0, y: -6 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
};

/** Smooth entrance/exit variants for copy confirmation status banners. */
export const STATUS_BANNER_VARIANTS: Variants = {
  initial: { opacity: 0, y: 6, scale: 0.98 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: MOTION_TIMING.dialogSec, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.98,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
};

/** Smooth dialog surface entrance animation inside native `<dialog>` without shrinking touch targets. */
export const DIALOG_SURFACE_VARIANTS: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.dialogSec, ease: LUXURY_EASE },
  },
};

/** Subtle entrance/exit for the active narrative modifier callout inside the detail dialog. */
export const MODIFIER_CALLOUT_VARIANTS: Variants = {
  initial: { opacity: 0, y: 4 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
};

/** Directional cross-fade variants when stepping Previous/Next inside CardDetailDialog. */
export function getDetailContentVariants(direction: -1 | 0 | 1): Variants {
  const offset = direction === 0 ? 0 : direction * 18;
  return {
    initial: { opacity: direction === 0 ? 1 : 0, x: offset },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: MOTION_TIMING.contentSwapSec, ease: LUXURY_EASE },
    },
    exit: {
      opacity: 0,
      x: -offset,
      transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
    },
  };
}

/** Smooth full-artwork lightbox entrance without scaling interactive controls below 1.0. */
export const LIGHTBOX_SURFACE_VARIANTS: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.dialogSec, ease: LUXURY_EASE },
  },
};

/** Directional entrance transition when stepping cards inside CardArtworkLightbox. */
export function getLightboxArtworkVariants(direction: -1 | 0 | 1): Variants {
  const offset = direction === 0 ? 0 : direction * 24;
  return {
    initial: { opacity: 0, x: offset },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: MOTION_TIMING.contentSwapSec, ease: LUXURY_EASE },
    },
  };
}

/** GPU-composited entrance/exit variants for the table/presentation Icebreaker Spotlight. */
export const ICEBREAKER_SPOTLIGHT_VARIANTS: Variants = {
  initial: { opacity: 0, y: -8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.dialogSec, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
};

/** GPU-composited entrance/exit variants for the floating Presentation Mode control bar. */
export const PRESENTATION_BAR_VARIANTS: Variants = {
  initial: { opacity: 0, y: -8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_TIMING.dialogSec, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: MOTION_TIMING.fastSec, ease: LUXURY_EASE },
  },
};
