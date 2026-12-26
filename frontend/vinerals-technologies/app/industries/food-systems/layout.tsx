import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Food & Agriculture Technology Montreal | Supply Chain, Traceability & Farm Tech',
  description: 'Software for farmers, food processors, and distributors in Montreal, Quebec, and across Canada: supply chain traceability, farm management, food safety records, and nutrition platforms.',
  keywords: [
    'food technology montreal',
    'agriculture software canada',
    'farm management software',
    'food supply chain traceability',
    'food safety software',
    'farm to table technology',
    'agriculture innovation',
    'food processing software',
    'sustainable agriculture technology',
    'agtech canada',
    'food systems innovation',
    'agricultural cooperative software',
  ],
  openGraph: {
    title: 'Food & Agriculture Technology | Vinerals Technologies',
    description: 'Traceability, farm management, and food safety software for Canadian producers and processors.',
    url: 'https://vineralstechnologies.com/industries/food-systems',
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
    title: 'Food & Agriculture Technology | Vinerals Technologies',
    description: 'Traceability, farm management, and food safety software for Canadian producers and processors.',
    images: ['https://vineralstechnologies.com/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/industries/food-systems'),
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

export default function FoodSystemsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
