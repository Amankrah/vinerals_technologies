import type { Metadata } from 'next';
import ContactView from '@/components/sections/ContactView';
import { GENERAL } from '@/content/contact-topics';

export const metadata: Metadata = {
  title: 'Contact | Book a Consultation',
  description:
    'Book a consultation for custom software made by hand. Montréal cooperative — honest counsel, no deck, no pressure. No fee for the first conversation.',
};

export default function ContactPage() {
  return <ContactView topic={GENERAL} />;
}
