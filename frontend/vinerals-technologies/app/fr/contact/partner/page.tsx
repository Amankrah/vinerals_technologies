import type { Metadata } from 'next';
import ContactView from '@/components/sections/ContactView';
import { PARTNER_FR } from '@/content/fr/contact-topics';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/contact/partner',
  'Nous joindre | Partenariats',
  'Discutez d’un partenariat avec Vinerals Technologies. Pour les bailleurs de fonds, les programmes gouvernementaux et les consortiums.'
);

export default function FrenchContactPage() {
  return <ContactView topic={PARTNER_FR} locale="fr" />;
}
