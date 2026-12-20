/**
 * Shared Art Nouveau burnished-gold filigree SVG overlay for every tarot card
 * face and detail showcase. Decorative only (`aria-hidden="true"`).
 */
export function renderArtNouveauFrameSvg(): string {
  return `
    <svg
      class="tarot-frame-svg"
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
        stroke-width="1.4"
        stroke-opacity="0.85"
      />
      <rect
        x="12"
        y="12"
        width="216"
        height="360"
        rx="8"
        stroke="currentColor"
        stroke-width="0.8"
        stroke-opacity="0.55"
      />
      <!-- Corner Art Nouveau filigree flourishes -->
      <path
        d="M16 40 C16 24 24 16 40 16 M224 40 C224 24 216 16 200 16 M16 344 C16 360 24 368 40 368 M224 344 C224 360 216 368 200 368"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
      />
      <circle cx="22" cy="22" r="2.2" fill="currentColor" />
      <circle cx="218" cy="22" r="2.2" fill="currentColor" />
      <circle cx="22" cy="362" r="2.2" fill="currentColor" />
      <circle cx="218" cy="362" r="2.2" fill="currentColor" />
      <!-- Top celestial diamond star -->
      <path
        d="M120 4 L123 11 L130 14 L123 17 L120 24 L117 17 L110 14 L117 11 Z"
        fill="currentColor"
        fill-opacity="0.92"
      />
      <!-- Side crescent accents -->
      <circle cx="12" cy="192" r="2.1" fill="currentColor" fill-opacity="0.85" />
      <circle cx="228" cy="192" r="2.1" fill="currentColor" fill-opacity="0.85" />
    </svg>
  `;
}

/**
 * Subtle decorative divider ornament for section headers and card detail dialog.
 */
export function renderCelestialDividerSvg(): string {
  return `
    <svg
      class="celestial-divider"
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="9" x2="88" y2="9" stroke="currentColor" stroke-opacity="0.45" />
      <path
        d="M110 1 L112.4 6.6 L118 9 L112.4 11.4 L110 17 L107.6 11.4 L102 9 L107.6 6.6 Z"
        fill="currentColor"
      />
      <circle cx="96" cy="9" r="1.6" fill="currentColor" fill-opacity="0.8" />
      <circle cx="124" cy="9" r="1.6" fill="currentColor" fill-opacity="0.8" />
      <line x1="132" y1="9" x2="220" y2="9" stroke="currentColor" stroke-opacity="0.45" />
    </svg>
  `;
}
