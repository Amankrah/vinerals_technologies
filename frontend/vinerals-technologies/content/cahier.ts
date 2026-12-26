import type { Locale } from '@/lib/i18n';

interface Picture {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * The prototype's morning view, captured on 26 December 2026. A whole desktop window cannot be
 * read when shown small, so tablets and phones get the view as the prototype shows it there.
 */
export const CAHIER_MORNING: Record<Locale, { wide: Picture; tablet: Picture; phone: Picture }> = {
  en: {
    wide: {
      src: '/cahier/morning-en.webp',
      alt: 'Cahier’s morning view: money at risk, rules watched, days to the next deadline, a map of suppliers and customers around the Great Lakes, and the items that need attention',
      width: 1680,
      height: 1095,
    },
    tablet: {
      src: '/cahier/morning-tablet-en.webp',
      alt: 'Cahier’s morning view: $2.6M at risk, 12 rules watched, two of them needing attention, the next deadline in 28 days, milk received, and a map of suppliers and customers around the Great Lakes',
      width: 1376,
      height: 1342,
    },
    phone: {
      src: '/cahier/morning-phone-en.webp',
      alt: 'Cahier’s morning view on a phone: $2.6M at risk, 12 rules watched, two of them needing attention, and the next deadline in 28 days',
      width: 780,
      height: 792,
    },
  },
  fr: {
    wide: {
      src: '/cahier/morning-fr.webp',
      alt: 'La vue du matin dans Cahier : montant à risque, règles surveillées, jours avant la prochaine échéance, carte des fournisseurs et des clients autour des Grands Lacs, et éléments à traiter',
      width: 1680,
      height: 1095,
    },
    tablet: {
      src: '/cahier/morning-tablet-fr.webp',
      alt: 'La vue du matin dans Cahier : 2,6 M$ à risque, 12 règles surveillées, dont deux à traiter, prochaine échéance dans 28 jours, lait reçu, et carte des fournisseurs et des clients autour des Grands Lacs',
      width: 1376,
      height: 1342,
    },
    phone: {
      src: '/cahier/morning-phone-fr.webp',
      alt: 'La vue du matin dans Cahier sur un téléphone : 2,6 M$ à risque, 12 règles surveillées, dont deux à traiter, et prochaine échéance dans 28 jours',
      width: 780,
      height: 792,
    },
  },
};
