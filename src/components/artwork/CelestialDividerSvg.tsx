export interface CelestialDividerSvgProps {
  readonly className?: string;
}

/**
 * Subtle decorative divider ornament for section headers and brand masthead.
 * Decorative only (`aria-hidden="true"`).
 */
export function CelestialDividerSvg({
  className = 'celestial-divider',
}: CelestialDividerSvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="9" x2="88" y2="9" stroke="currentColor" strokeOpacity="0.45" />
      <path
        d="M110 1 L112.4 6.6 L118 9 L112.4 11.4 L110 17 L107.6 11.4 L102 9 L107.6 6.6 Z"
        fill="currentColor"
      />
      <circle cx="96" cy="9" r="1.6" fill="currentColor" fillOpacity="0.8" />
      <circle cx="124" cy="9" r="1.6" fill="currentColor" fillOpacity="0.8" />
      <line x1="132" y1="9" x2="220" y2="9" stroke="currentColor" strokeOpacity="0.45" />
    </svg>
  );
}
