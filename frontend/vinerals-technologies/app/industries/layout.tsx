import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: {
    default: 'Industries | Software Made by Hand for Your Sector',
    // Without a template here, the root '%s | Vinerals Technologies' stops at this layout
    // and sub-pages render with no brand.
    template: '%s | Vinerals Technologies',
  },
  description:
    'Custom software made by hand for healthcare, food & agriculture, sustainability, and non-profits. Shaped to your sector and the rules that apply to it, serving Montréal, Québec, and Canada.',
  keywords: [
    'software made by hand',
    'industry software development',
    'healthcare technology montreal',
    'food systems software',
    'sustainability technology',
    'non-profit software solutions',
    'custom software quebec',
    'cleantech software',
    'agriculture technology canada',
  ],
  openGraph: {
    title: 'Industries | Vinerals Technologies',
    description:
      'Software made by hand for healthcare, food systems, sustainability, and social impact, shaped to how your sector works.',
    url: 'https://vineralstechnologies.com/industries',
    type: 'website',
    images: [
      {
        url: 'https://vineralstechnologies.com/og-industries.jpg',
        width: 1200,
        height: 630,
        alt: 'Industries: software made by hand | Vinerals Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries | Vinerals Technologies',
    description:
      'Sector software made by hand for healthcare, food systems, sustainability, and social impact.',
    images: ['https://vineralstechnologies.com/og-industries.jpg'],
  },
  alternates: languageAlternates('en', '/industries'),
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

export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
