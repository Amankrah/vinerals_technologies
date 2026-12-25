export type Locale = 'en' | 'fr';

const SITE_URL = 'https://vineralstechnologies.com';

/**
 * English addresses that also have a French page, at /fr plus the same address.
 * Add a page here once its French version exists: links and the language switch follow.
 */
const TRANSLATED: ReadonlySet<string> = new Set([
  '/',
  '/services',
  '/services/custom-software',
  '/services/ai-integration',
  '/services/mobile-apps',
  '/services/data-systems',
  '/contact',
  '/contact/cahier',
  '/contact/partner',
  '/legal/privacy',
  '/legal/terms',
]);

export function localeOf(pathname: string): Locale {
  return pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en';
}

/** The address without its language prefix: '/fr/services' gives '/services'. */
export function basePath(pathname: string): string {
  return localeOf(pathname) === 'fr' ? pathname.slice(3) || '/' : pathname;
}

export function hasFrench(path: string): boolean {
  return TRANSLATED.has(path);
}

function frenchPath(path: string): string {
  return path === '/' ? '/fr' : `/fr${path}`;
}

/** Keeps a French reader in French where a French page exists, and leaves other links alone. */
export function localHref(locale: Locale, href: string): string {
  return locale === 'fr' && hasFrench(href) ? frenchPath(href) : href;
}

/** Where the language switch leads: the same page if it exists, otherwise the home page. */
export function otherLanguageHref(pathname: string): string {
  const path = basePath(pathname);
  if (localeOf(pathname) === 'fr') return path;
  return hasFrench(path) ? frenchPath(path) : '/fr';
}

/** Canonical address and language versions, for page metadata. */
export function languageAlternates(locale: Locale, path: string) {
  const english = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const french = `${SITE_URL}${frenchPath(path)}`;
  return {
    canonical: locale === 'fr' ? french : english,
    languages: { 'en-CA': english, 'fr-CA': french, 'x-default': english },
  };
}

export const FRENCH_PATHS = [...TRANSLATED].map(frenchPath);
