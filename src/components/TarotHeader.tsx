import { getUiCopy } from '../data/i18n';
import type { AppMode, Locale } from '../domain/types';
import { CelestialDividerSvg } from './artwork/CelestialDividerSvg';
import { AlchemyMercuryIcon, AlchemyStoneIcon, AlchemySunIcon } from './icons/UiIcons';

export interface TarotHeaderProps {
  readonly locale: Locale;
  readonly activeMode: AppMode;
  readonly onChangeMode: (mode: AppMode) => void;
}

export function TarotHeader({ locale, activeMode, onChangeMode }: TarotHeaderProps) {
  const copy = getUiCopy(locale);

  const headingId =
    activeMode === 'album'
      ? 'album-heading'
      : activeMode === 'settings'
        ? 'settings-heading'
        : 'reading-heading';

  const headingTitle =
    activeMode === 'album'
      ? copy.albumTitle
      : activeMode === 'settings'
        ? copy.settingsTitle
        : copy.appTitle;

  const subtitle =
    activeMode === 'album'
      ? copy.albumSubtitle
      : activeMode === 'settings'
        ? copy.settingsSubtitle
        : copy.appSubtitle;

  return (
    <header className="tarot-header">
      <div className="tarot-topbar">
        <nav className="mode-nav" aria-label={copy.modeNavAria}>
          <button
            type="button"
            className={`mode-nav__btn ${activeMode === 'reading' ? 'mode-nav__btn--active' : ''}`}
            data-action="set-mode"
            data-mode="reading"
            aria-current={activeMode === 'reading' ? 'page' : undefined}
            onClick={() => onChangeMode('reading')}
          >
            <AlchemySunIcon size={18} className="mode-nav__icon" />
            <span className="mode-nav__label">{copy.modeReadingLabel}</span>
          </button>

          <button
            type="button"
            className={`mode-nav__btn ${activeMode === 'album' ? 'mode-nav__btn--active' : ''}`}
            data-action="set-mode"
            data-mode="album"
            aria-current={activeMode === 'album' ? 'page' : undefined}
            onClick={() => onChangeMode('album')}
          >
            <AlchemyStoneIcon size={18} className="mode-nav__icon" />
            <span className="mode-nav__label">{copy.modeAlbumLabel}</span>
          </button>

          <button
            type="button"
            className={`mode-nav__btn ${activeMode === 'settings' ? 'mode-nav__btn--active' : ''}`}
            data-action="set-mode"
            data-mode="settings"
            aria-current={activeMode === 'settings' ? 'page' : undefined}
            onClick={() => onChangeMode('settings')}
          >
            <AlchemyMercuryIcon size={18} className="mode-nav__icon" />
            <span className="mode-nav__label">{copy.modeSettingsLabel}</span>
          </button>
        </nav>
      </div>

      <div className="tarot-brand">
        <h1 id={headingId} className="sr-only">
          {headingTitle}
        </h1>
        <CelestialDividerSvg />
        <p className="tarot-subtitle">{subtitle}</p>
      </div>
    </header>
  );
}
