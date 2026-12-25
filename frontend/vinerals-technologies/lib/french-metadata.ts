import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

/** Metadata for a French page. `path` is the address of its English version. */
export function frenchMetadata(path: string, title: string, description: string): Metadata {
  const alternates = languageAlternates('fr', path);
  return {
    title,
    description,
    alternates,
    openGraph: {
      title: `${title} | Vinerals Technologies`,
      description,
      url: alternates.canonical,
      siteName: 'Vinerals Technologies',
      locale: 'fr_CA',
      alternateLocale: 'en_CA',
      type: 'website',
      images: ['/og-image.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Vinerals Technologies`,
      description,
      images: ['/og-image.jpg'],
    },
  };
}
