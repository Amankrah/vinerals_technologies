import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Non-Profit & Social Enterprise Technology Montreal | Donor, Member & Grant Software',
  description: 'Software for non-profits, cooperatives, and social enterprises in Montreal, Quebec, and across Canada: donor, volunteer, and member management, impact tracking, and grant reporting.',
  keywords: [
    'non-profit software montreal',
    'social enterprise technology',
    'cooperative software canada',
    'donor management system',
    'volunteer management platform',
    'impact measurement software',
    'charity technology solutions',
    'community organization software',
    'social impact technology',
    'non-profit crm',
    'cooperative management software',
    'foundation grant management',
  ],
  openGraph: {
    title: 'Non-Profit & Social Enterprise Technology | Vinerals Technologies',
    description: 'Donor, volunteer, and member management, impact tracking, and grant reporting for Canadian non-profits, cooperatives, and social enterprises.',
    url: 'https://vineralstechnologies.com/industries/non-profits',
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
    title: 'Non-Profit & Social Enterprise Technology | Vinerals Technologies',
    description: 'Donor, volunteer, and member management, impact tracking, and grant reporting for Canadian non-profits, cooperatives, and social enterprises.',
    images: ['https://vineralstechnologies.com/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/industries/non-profits'),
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

export default function NonProfitsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
