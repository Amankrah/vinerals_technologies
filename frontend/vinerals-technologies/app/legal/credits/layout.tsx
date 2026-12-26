import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import { SHARE_IMAGE } from '@/lib/share-image';

export const metadata: Metadata = {
  title: 'Photo credits | Licensed images used on this site',
  description:
    'Credits for photographs and product screenshots used on the Vinerals Technologies website, including Creative Commons works that require attribution.',
  openGraph: {
    title: 'Photo credits | Vinerals Technologies',
    description:
      'Credits for photographs and product screenshots used on the Vinerals Technologies website.',
    type: 'website',
    url: 'https://vineralstechnologies.com/legal/credits',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary',
    title: 'Photo credits | Vinerals Technologies',
    description: 'Credits for photographs used on this website.',
  },
  alternates: languageAlternates('en', '/legal/credits'),
  robots: {
    index: true,
    follow: true,
  },
};

export default function CreditsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
