import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Cahier | Supply Chain Intelligence for Food Processors',
  description:
    'Supply chain intelligence for Canadian food processors. See where every input comes from, where every product can go, and what changed overnight. In development, with a prototype you can try.',
  keywords: [
    'cahier vinerals',
    'cahier supply chain app',
    'supply chain records canada',
    'sme supply chain quebec',
    'food supply chain software canada',
    'food processor compliance software',
    'tariff risk food processors canada',
    'traceability app canada',
    'recall drill software',
    'supply chain resilience sme',
    'FSMA 204 canada',
    'CFIA SFCR traceability',
    'food export market access canada',
  ],
  alternates: languageAlternates('en', '/blueprints/cahier'),
  openGraph: {
    title: 'Cahier | Vinerals Technologies',
    description:
      'Supply chain intelligence for Canadian food processors. See where every input comes from, where every product can go, and what changed overnight. In development, with a prototype you can try.',
    url: 'https://vineralstechnologies.com/blueprints/cahier',
    images: [
      {
        url: 'https://vineralstechnologies.com/og-supply-chain-blueprint.jpg',
        width: 1200,
        height: 630,
        alt: 'Cahier by Vinerals Technologies. Supply chain intelligence for Canadian food processors.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cahier | Vinerals Technologies',
    description:
      'Supply chain intelligence for Canadian food processors. See where every input comes from, where every product can go, and what changed overnight. In development, with a prototype you can try.',
    images: ['https://vineralstechnologies.com/og-supply-chain-blueprint.jpg'],
  },
};

export default function CahierLayout({ children }: { children: React.ReactNode }) {
  return children;
}
