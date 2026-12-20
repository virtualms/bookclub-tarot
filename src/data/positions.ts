import type { SpreadPosition } from '../domain/types';

export const SPREAD_POSITIONS: readonly SpreadPosition[] = [
  {
    position: 1,
    label: {
      it: 'Ambientazione e Atmosfera',
      en: 'Setting & Atmosphere',
    },
    cue: {
      it: 'Il mondo narrativo, il tono e il clima emotivo del libro.',
      en: 'The story world, tone, and emotional climate of the book.',
    },
  },
  {
    position: 2,
    label: {
      it: 'Personaggio e Motivazione',
      en: 'Character & Motivation',
    },
    cue: {
      it: 'Desideri, maschere e contraddizioni di chi guida la storia.',
      en: 'Desires, masks, and contradictions driving the characters.',
    },
  },
  {
    position: 3,
    label: {
      it: 'Punto di Svolta',
      en: 'Turning Point',
    },
    cue: {
      it: 'La scelta o l’evento che cambia per sempre la rotta narrativa.',
      en: 'The choice or revelation that permanently alters the narrative arc.',
    },
  },
  {
    position: 4,
    label: {
      it: 'Tensione Nascosta',
      en: 'Hidden Tension',
    },
    cue: {
      it: 'Il sottotesto, il non detto e i conflitti che ribollono sotto la superficie.',
      en: 'Subtext, silences, and conflicts simmering beneath the surface.',
    },
  },
  {
    position: 5,
    label: {
      it: 'Risonanza ed Eredità',
      en: 'Resonance & Legacy',
    },
    cue: {
      it: 'Ciò che resta nel lettore dopo l’ultima pagina e apre il dibattito.',
      en: 'What lingers after the final page and sparks lasting reflection.',
    },
  },
] as const;
