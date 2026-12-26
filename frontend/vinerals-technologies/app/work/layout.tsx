import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import { SHARE_IMAGE } from '@/lib/share-image';

export const metadata: Metadata = {
  title: 'Our Work | Morphink, Cahier, and Research at McGill',
  description:
    'Vinerals projects: Morphink, a daily word game, and Cahier, for food processors. Plus our work experience at McGill, on research-funded projects in food systems.',
  keywords: [
    'Morphink',
    'Cahier',
    'SASEL Lab',
    'McGill software',
    'food systems technology',
    'custom software montreal',
    'research software portfolio',
    'EcoDish365',
  ],
  openGraph: {
    title: 'Our Work | Vinerals Technologies',
    description:
      'Morphink, a daily word game, and Cahier, for food processors. Plus our work experience on research-funded projects at McGill.',
    type: 'website',
    url: 'https://vineralstechnologies.com/work',
    images: [SHARE_IMAGE],
  },
  twitter: {
    title: 'Our Work | Vinerals Technologies',
    description:
      'Morphink, a daily word game, and Cahier, for food processors. Plus our work experience on research-funded projects at McGill.',
  },
  alternates: languageAlternates('en', '/work'),
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
