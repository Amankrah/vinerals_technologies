import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Mission & Values',
  description:
    'Why Vinerals exists: senior software development within reach of smaller businesses, from a Montréal solidarity cooperative.',
  keywords: [
    'mission driven software montreal',
    'custom software quebec sme',
    'solidarity cooperative technology',
    'senior software developers montreal',
    'social enterprise software quebec',
    'craft software development',
  ],
  openGraph: {
    title: 'Mission & Values | Vinerals Technologies',
    description:
      'Senior software development within reach of smaller businesses, from a Montréal solidarity cooperative.',
    url: 'https://vineralstechnologies.com/about/mission',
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
    title: 'Mission & Values | Vinerals Technologies',
    description:
      'Senior software development within reach of smaller businesses.',
    images: ['https://vineralstechnologies.com/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/about/mission'),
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

export default function MissionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
