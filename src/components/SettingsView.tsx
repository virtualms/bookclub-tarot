import { getUiCopy } from '../data/i18n';
import { MAX_SPREAD_CARDS } from '../domain/reading';
import type { Locale } from '../domain/types';
import { AlchemyMercuryIcon, RedrawIcon } from './icons/UiIcons';

export interface SettingsViewProps {
  readonly locale: Locale;
  readonly drawnCount: number;
  readonly dealFaceDown: boolean;
  readonly reduceMotion: boolean;
  readonly onChangeLocale: (locale: Locale) => void;
  readonly onToggleDealFaceDown: () => void;
  readonly onToggleReduceMotion: () => void;
  readonly onResetReading: () => void;
}

/**
 * Centralized Settings mode for interface language, dealing ritual defaults,
 * in-app reduced-motion toggle, active session reset, and deck overview.
 */
export function SettingsView({
  locale,
  drawnCount,
  dealFaceDown,
  reduceMotion,
  onChangeLocale,
  onToggleDealFaceDown,
  onToggleReduceMotion,
  onResetReading,
}: SettingsViewProps) {
  const copy = getUiCopy(locale);

  return (
    <section
      className="settings-view"
      data-testid="settings-view"
      aria-labelledby="settings-heading"
    >
      <div className="mode-section-head">
        <div className="mode-section-title-row">
          <span className="mode-section-emblem" aria-hidden="true">
            <AlchemyMercuryIcon size={24} />
          </span>
          <h1 id="settings-heading" className="mode-section-title">
            {copy.settingsTitle}
          </h1>
        </div>
        <p className="mode-section-subtitle">{copy.settingsSubtitle}</p>
      </div>

      <div className="settings-grid">
        <article className="settings-card">
          <div className="settings-card__copy">
            <h2 className="settings-card__title">{copy.settingsLanguageHeading}</h2>
            <p className="settings-card__desc">{copy.settingsLanguageDesc}</p>
          </div>
          <div
            className="settings-segmented"
            role="group"
            aria-label={copy.languageLabel}
          >
            <button
              type="button"
              className="settings-segmented__btn"
              data-action="settings-set-locale"
              data-locale="it"
              aria-pressed={locale === 'it'}
              onClick={() => onChangeLocale('it')}
            >
              {copy.settingsLanguageIt}
            </button>
            <button
              type="button"
              className="settings-segmented__btn"
              data-action="settings-set-locale"
              data-locale="en"
              aria-pressed={locale === 'en'}
              onClick={() => onChangeLocale('en')}
            >
              {copy.settingsLanguageEn}
            </button>
          </div>
        </article>

        <article className="settings-card">
          <div className="settings-card__copy">
            <h2 className="settings-card__title">{copy.settingsDealingHeading}</h2>
            <p className="settings-card__desc">{copy.settingsDealingDesc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={dealFaceDown}
            className={`face-down-switch settings-switch ${dealFaceDown ? 'face-down-switch--active' : ''}`}
            data-action="settings-toggle-face-down"
            onClick={onToggleDealFaceDown}
          >
            <span className="face-down-switch__track" aria-hidden="true">
              <span className="face-down-switch__thumb" />
            </span>
            <span>{copy.dealFaceDownLabel}</span>
          </button>
        </article>

        <article className="settings-card">
          <div className="settings-card__copy">
            <h2 className="settings-card__title">{copy.settingsMotionHeading}</h2>
            <p className="settings-card__desc">{copy.settingsMotionDesc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reduceMotion}
            className={`face-down-switch settings-switch ${reduceMotion ? 'face-down-switch--active' : ''}`}
            data-action="settings-toggle-reduce-motion"
            onClick={onToggleReduceMotion}
          >
            <span className="face-down-switch__track" aria-hidden="true">
              <span className="face-down-switch__thumb" />
            </span>
            <span>{copy.settingsMotionLabel}</span>
          </button>
        </article>

        <article className="settings-card">
          <div className="settings-card__copy">
            <h2 className="settings-card__title">{copy.settingsSessionHeading}</h2>
            <p className="settings-card__desc" data-testid="settings-session-status">
              {copy.settingsSessionStatus(drawnCount, MAX_SPREAD_CARDS)}
            </p>
          </div>
          <button
            type="button"
            className="btn btn--secondary settings-action-btn"
            data-action="settings-reset-reading"
            disabled={drawnCount === 0}
            onClick={onResetReading}
          >
            <RedrawIcon size={16} className="btn__icon-svg--refresh" />
            <span>{copy.newReadingCta}</span>
          </button>
        </article>

        <article className="settings-card settings-card--about">
          <div className="settings-card__copy">
            <h2 className="settings-card__title">{copy.settingsAboutHeading}</h2>
            <p className="settings-card__desc">{copy.settingsAboutDesc}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
