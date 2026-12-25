import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import ContactView from '@/components/sections/ContactView';
import { PARTNER } from '@/content/contact-topics';

export const metadata: Metadata = {
  title: 'Contact | Partnerships',
  description:
    'Start a partnership conversation with Vinerals Technologies. For funders, government programmes, and consortiums.',
  openGraph: {
    title: 'Contact | Partnerships',
    description:
      'Start a partnership conversation with Vinerals Technologies. For funders, government programmes, and consortiums.',
    url: 'https://vineralstechnologies.com/contact/partner',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/contact/partner'),
};

export default function PartnerContactPage() {
  return <ContactView topic={PARTNER} />;
}
