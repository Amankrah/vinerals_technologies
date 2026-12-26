import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Past Projects | Research Platforms by Our Founder',
  description:
    'Platforms built at McGill’s SASEL Lab by founder and CTO Emmanuel Amankrah Kwofie: EcoDish365, ProteinProcessIO, SoyaFlow, FSFI Rwanda, and more. Partners across Canada, Europe, and Africa.',
  keywords: [
    'SASEL Lab',
    'McGill software',
    'Emmanuel Amankrah Kwofie',
    'food systems technology',
    'custom software montreal',
    'research software portfolio',
    'EcoDish365',
  ],
  openGraph: {
    title: 'Our Work | Vinerals Technologies',
    description:
      'Platforms built at McGill by our founder. Food systems, sustainability, and research software that ships.',
    type: 'website',
    url: 'https://vineralstechnologies.com/work',
    images: ['/og-image.jpg'],
  },
  twitter: {
    title: 'Our Work | Vinerals Technologies',
    description:
      'McGill SASEL platforms by Vinerals founder Emmanuel Amankrah Kwofie.',
  },
  alternates: languageAlternates('en', '/work'),
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
