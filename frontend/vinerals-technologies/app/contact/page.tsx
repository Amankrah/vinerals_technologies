import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import ContactView from '@/components/sections/ContactView';
import { GENERAL } from '@/content/contact-topics';

export const metadata: Metadata = {
  title: 'Contact | Book a Consultation',
  description:
    'Book a consultation for custom software made by hand. The first conversation has no fee, and we reply within 24 hours.',
  alternates: languageAlternates('en', '/contact'),
};

export default function ContactPage() {
  return <ContactView topic={GENERAL} />;
}
