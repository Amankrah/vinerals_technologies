import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import { SHARE_IMAGE_FR } from '@/lib/share-image';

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
      images: [SHARE_IMAGE_FR],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Vinerals Technologies`,
      description,
      images: [SHARE_IMAGE_FR],
    },
  };
}
