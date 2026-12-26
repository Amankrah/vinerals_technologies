import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: {
    default: 'Partners | Funders, Government & Consortiums',
    // Without a template here, the root '%s | Vinerals Technologies' stops at this layout
    // and sub-pages render with no brand.
    template: '%s | Vinerals Technologies',
  },
  description:
    'Partner with Vinerals Technologies, a Montréal solidarity cooperative. Pages for funders, government agencies, and industry consortiums across Québec and Canada.',
  keywords: [
    'technology cooperative partnerships',
    'solidarity cooperative montreal',
    'patient capital software',
    'government technology partners quebec',
    'consortium shared platforms',
    'mission-aligned software cooperative',
    'SME craft software partners',
  ],
  openGraph: {
    title: 'Partners | Vinerals Technologies',
    description:
      'Three partnership paths: patient capital, government programmes, and consortium shared platforms. Delivery from a Montréal solidarity cooperative.',
    url: 'https://vineralstechnologies.com/partners',
    type: 'website',
    images: [
      {
        url: 'https://vineralstechnologies.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vinerals Technologies. Software that fits your business, and belongs to it.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Partners | Vinerals Technologies',
    description:
      'Funders, government, and consortiums: software partnerships with a Montréal solidarity cooperative.',
    images: ['https://vineralstechnologies.com/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/partners'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function PartnersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
