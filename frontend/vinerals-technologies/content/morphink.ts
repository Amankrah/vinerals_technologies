import type { ProjectScreen } from '@/types/project';
import type { Locale } from '@/lib/i18n';

export const MORPHINK_ICON = '/morphink/icon.webp';

/** Screens from the App Store listing, in its order. The first three also appear on the home page. */
export const MORPHINK_SCREENS: Record<Locale, readonly ProjectScreen[]> = {
  en: [
    { src: '/morphink/home.webp', alt: 'Morphink’s start screen, with the daily word and four other ways to play' },
    { src: '/morphink/play.webp', alt: 'A game in progress: cold became cord, word, and wood, and the third letter is changing' },
    { src: '/morphink/night.webp', alt: 'The same game in night mode, with light letters on a dark page' },
    { src: '/morphink/progress.webp', alt: 'The progress screen, with totals and charts of speed and longest chain' },
    { src: '/morphink/summary.webp', alt: 'The summary after a game, with the path from cold to good and its points' },
  ],
  fr: [
    { src: '/morphink/home.webp', alt: 'L’écran d’accueil de Morphink, avec le mot du jour et quatre autres façons de jouer' },
    { src: '/morphink/play.webp', alt: 'Une partie en cours : cold est devenu cord, word, puis wood, et la troisième lettre change' },
    { src: '/morphink/night.webp', alt: 'La même partie en mode nuit, avec des lettres claires sur une page sombre' },
    { src: '/morphink/progress.webp', alt: 'L’écran des progrès, avec des totaux et des graphiques de vitesse et de plus longue chaîne' },
    { src: '/morphink/summary.webp', alt: 'Le résumé d’une partie, avec le chemin de cold à good et les points' },
  ],
};
