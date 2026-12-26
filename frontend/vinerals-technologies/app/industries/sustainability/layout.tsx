import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Sustainability & Cleantech Software Montreal | ESG, Carbon Tracking & Circular Economy',
  description: 'Sustainability software for organizations in Montreal, Quebec, and across Canada: carbon tracking, ESG reporting, circular economy platforms, and renewable energy monitoring.',
  keywords: [
    'cleantech software montreal',
    'sustainability technology canada',
    'carbon tracking software',
    'esg reporting platform',
    'circular economy technology',
    'environmental software solutions',
    'climate technology',
    'renewable energy software',
    'green technology development',
    'sustainability reporting',
    'environmental compliance software',
    'climate action technology',
  ],
  openGraph: {
    title: 'Sustainability & Cleantech Technology | Vinerals Technologies',
    description: 'Carbon tracking, ESG reporting, circular economy platforms, and renewable energy monitoring for Canadian organizations.',
    url: 'https://vineralstechnologies.com/industries/sustainability',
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
    title: 'Sustainability & Cleantech Technology | Vinerals Technologies',
    description: 'Carbon tracking, ESG reporting, circular economy platforms, and renewable energy monitoring for Canadian organizations.',
    images: ['https://vineralstechnologies.com/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/industries/sustainability'),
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

export default function SustainabilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
