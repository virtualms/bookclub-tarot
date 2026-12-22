import { getUiCopy } from '../data/i18n';
import type { Locale } from '../domain/types';
import { CelestialDividerSvg } from './artwork/CelestialDividerSvg';

export interface TarotHeaderProps {
  readonly locale: Locale;
  readonly onChangeLocale: (locale: Locale) => void;
}

export function TarotHeader({ locale, onChangeLocale }: TarotHeaderProps) {
  const copy = getUiCopy(locale);

  return (
    <header className="tarot-header">
      <div className="tarot-topbar">
        <div className="lang-switch" role="group" aria-label={copy.languageLabel}>
          <button
            type="button"
            className="lang-switch__btn"
            data-action="set-locale"
            data-locale="it"
            aria-pressed={locale === 'it'}
            onClick={() => onChangeLocale('it')}
          >
            IT
          </button>
          <button
            type="button"
            className="lang-switch__btn"
            data-action="set-locale"
            data-locale="en"
            aria-pressed={locale === 'en'}
            onClick={() => onChangeLocale('en')}
          >
            EN
          </button>
        </div>
      </div>

      <div className="tarot-brand">
        <h1 className="tarot-title">{copy.appTitle}</h1>
        <CelestialDividerSvg />
        <p className="tarot-subtitle">{copy.appSubtitle}</p>
      </div>
    </header>
  );
}
