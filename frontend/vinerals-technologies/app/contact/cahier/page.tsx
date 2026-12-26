import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import { SHARE_IMAGE } from '@/lib/share-image';
import ContactView from '@/components/sections/ContactView';
import { CAHIER } from '@/content/contact-topics';

export const metadata: Metadata = {
  title: 'Contact | Cahier Early Access',
  description:
    'Ask about early access to Cahier, supply chain intelligence for Canadian food processors. In development. No fee for the first conversation.',
  openGraph: {
    title: 'Contact | Cahier Early Access',
    description:
      'Ask about early access to Cahier, supply chain intelligence for Canadian food processors. In development. No fee for the first conversation.',
    url: 'https://vineralstechnologies.com/contact/cahier',
    type: 'website',
    images: [SHARE_IMAGE],
  },
  alternates: languageAlternates('en', '/contact/cahier'),
};

export default function CahierContactPage() {
  return <ContactView topic={CAHIER} />;
}
