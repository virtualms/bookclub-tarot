export interface ArtNouveauFrameSvgProps {
  readonly className?: string;
}

/**
 * Shared Art Nouveau burnished-gold filigree SVG overlay for every tarot card
 * face and detail showcase. Decorative only (`aria-hidden="true"`).
 */
export function ArtNouveauFrameSvg({
  className = 'tarot-frame-svg',
}: ArtNouveauFrameSvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 384"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="7"
        y="7"
        width="226"
        height="370"
        rx="12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.85"
      />
      <rect
        x="12"
        y="12"
        width="216"
        height="360"
        rx="8"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.55"
      />
      <path
        d="M16 40 C16 24 24 16 40 16 M224 40 C224 24 216 16 200 16 M16 344 C16 360 24 368 40 368 M224 344 C224 360 216 368 200 368"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="22" cy="22" r="2.2" fill="currentColor" />
      <circle cx="218" cy="22" r="2.2" fill="currentColor" />
      <circle cx="22" cy="362" r="2.2" fill="currentColor" />
      <circle cx="218" cy="362" r="2.2" fill="currentColor" />
      <path
        d="M120 4 L123 11 L130 14 L123 17 L120 24 L117 17 L110 14 L117 11 Z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      <circle cx="12" cy="192" r="2.1" fill="currentColor" fillOpacity="0.85" />
      <circle cx="228" cy="192" r="2.1" fill="currentColor" fillOpacity="0.85" />
    </svg>
  );
}
