import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cahier | The Supply Chain Record Book for Canadian SMEs',
  description:
    'Cahier is the supply chain record book from Vinerals Technologies. Write down what you buy, make, and ship once, answer any buyer or inspector in an afternoon, and see where you are exposed. Built for growing Canadian SMEs. In development, with early access open.',
  keywords: [
    'cahier vinerals',
    'cahier supply chain app',
    'supply chain records canada',
    'sme supply chain quebec',
    'food supply chain software canada',
    'buyer questionnaire supply chain',
    'supplier questionnaire software sme',
    'traceability app canada',
    'recall drill software',
    'supply chain resilience sme',
    'FSMA 204 canada',
    'CFIA SFCR traceability',
    'bill s-211 supply chain',
    'cooperative supply chain',
  ],
  alternates: {
    canonical: 'https://vineralstechnologies.com/blueprints/cahier',
  },
  openGraph: {
    title: 'Cahier | Vinerals Technologies',
    description:
      'The supply chain record book from Vinerals. Write it down once, answer anyone in an afternoon, and know where you would break. For growing Canadian SMEs. In development.',
    url: 'https://vineralstechnologies.com/blueprints/cahier',
    images: [
      {
        url: 'https://vineralstechnologies.com/og-supply-chain-blueprint.jpg',
        width: 1200,
        height: 630,
        alt: 'Cahier by Vinerals Technologies. Supply chain records for Canadian SMEs.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cahier | Vinerals Technologies',
    description:
      'The supply chain record book from Vinerals. Write it down once, answer anyone in an afternoon, and know where you would break. In development.',
    images: ['https://vineralstechnologies.com/og-supply-chain-blueprint.jpg'],
  },
};

export default function CahierLayout({ children }: { children: React.ReactNode }) {
  return children;
}
