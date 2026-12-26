import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'AI Integration Services Montreal | Machine Learning for SMEs',
  description: 'Practical AI and machine learning integration for businesses. Document processing, chatbots, automation, and predictive analytics. Serving Montreal, Quebec, and all of Canada.',
  keywords: [
    'ai integration montreal',
    'machine learning services',
    'ai for sme',
    'business automation ai',
    'chatbot development',
    'document processing ai',
    'predictive analytics',
    'llm integration',
    'artificial intelligence consulting',
    'ai transformation canada',
  ],
  openGraph: {
    title: 'AI & Machine Learning Integration | Vinerals Technologies',
    description: 'Put AI to work in your business with practical, ROI-focused implementations. From automation to analytics, built for SMEs with measurable outcomes.',
    url: 'https://vineralstechnologies.com/services/ai-integration',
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
    title: 'AI Integration Services | Vinerals Technologies',
    description: 'Practical AI and machine learning integration for businesses. Document processing, chatbots, automation, and predictive analytics.',
    images: ['https://vineralstechnologies.com/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/services/ai-integration'),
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

export default function AIIntegrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
