import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: {
    default: 'About Vinerals Technologies | Software Made by Hand in Montréal',
    // Without a template here, the root '%s | Vinerals Technologies' stops at this layout
    // and sub-pages render with no brand.
    template: '%s | Vinerals Technologies',
  },
  description:
    'A Montréal solidarity cooperative. We make custom software and AI by hand for SMEs, and clients own the code once it is paid for.',
  keywords: [
    'software made by hand montreal',
    'montreal software cooperative',
    'custom software quebec',
    'handcrafted software development',
    'solidarity cooperative montreal',
    'ai integration canada',
    'senior software developers montreal',
    'social enterprise technology',
    'enterprise software for smes',
  ],
  openGraph: {
    title: 'About Vinerals Technologies | Software Made by Hand',
    description:
      'Senior developers building around how SMEs work. A Montréal solidarity cooperative owned by its workers and community.',
    url: 'https://vineralstechnologies.com/about',
    type: 'website',
    images: [
      {
        url: 'https://vineralstechnologies.com/og-about.jpg',
        width: 1200,
        height: 630,
        alt: 'Vinerals Technologies. Software made by hand in Montréal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Vinerals Technologies | Software Made by Hand',
    description:
      'Custom software made by hand in Montréal. Senior developers for Québec SMEs, and you own the code once it is paid for.',
    images: ['https://vineralstechnologies.com/og-about.jpg'],
  },
  alternates: languageAlternates('en', '/about'),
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

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
