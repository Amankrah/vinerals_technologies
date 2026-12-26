import type { Locale } from '@/lib/i18n';

interface Picture {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// Screens of the prototype, captured on 26 December 2026. Its company and figures are fictional.

/** The view that opens the day, for the Cahier page. */
export const CAHIER_MORNING: Record<Locale, Picture> = {
  en: {
    src: '/cahier/morning-en.webp',
    alt: 'Cahier’s morning view: money at risk, rules watched, days to the next deadline, a map of suppliers and customers around the Great Lakes, and the items that need attention',
    width: 1680,
    height: 1095,
  },
  fr: {
    src: '/cahier/morning-fr.webp',
    alt: 'La vue du matin dans Cahier : montant à risque, règles surveillées, jours avant la prochaine échéance, carte des fournisseurs et des clients autour des Grands Lacs, et éléments à traiter',
    width: 1680,
    height: 1095,
  },
};

/**
 * The answer to the recall described on the home page. The whole diagram cannot be read when shown
 * small, so tablets and phones get the panel that sums it up.
 */
export const CAHIER_RECALL: Record<Locale, { wide: Picture; tablet: Picture; phone: Picture }> = {
  en: {
    wide: {
      src: '/cahier/recall-wide-en.webp',
      alt: 'Cahier traces lot CUL-2026-0821-A: a line runs from its Danish supplier through the lot to two cheeses and on to four customers, and a panel lists the products, shipments, and customers',
      width: 1680,
      height: 871,
    },
    tablet: {
      src: '/cahier/recall-tablet-en.webp',
      alt: 'Cahier’s recall scope for lot CUL-2026-0821-A: 2 products, 4 shipments, and 4 customers, with the two cheeses named and each shipment listed with its date, weight, and city',
      width: 1376,
      height: 1498,
    },
    phone: {
      src: '/cahier/recall-phone-en.webp',
      alt: 'Cahier’s recall scope for lot CUL-2026-0821-A: 2 products, 4 shipments, and 4 customers. The products are block and aged cheddar and fresh cheese curds',
      width: 780,
      height: 796,
    },
  },
  fr: {
    wide: {
      src: '/cahier/recall-wide-fr.webp',
      alt: 'Cahier retrace le lot CUL-2026-0821-A : une ligne va de son fournisseur danois au lot, puis à deux fromages et à quatre clients, et un panneau énumère les produits, les expéditions et les clients',
      width: 1680,
      height: 871,
    },
    tablet: {
      src: '/cahier/recall-tablet-fr.webp',
      alt: 'La portée du rappel du lot CUL-2026-0821-A dans Cahier : 2 produits, 4 expéditions et 4 clients, avec le nom des deux fromages et la date, le poids et la ville de chaque expédition',
      width: 1376,
      height: 1498,
    },
    phone: {
      src: '/cahier/recall-phone-fr.webp',
      alt: 'La portée du rappel du lot CUL-2026-0821-A dans Cahier : 2 produits, 4 expéditions et 4 clients. Les produits sont du cheddar en bloc et vieilli et du fromage en grains frais',
      width: 780,
      height: 796,
    },
  },
};
