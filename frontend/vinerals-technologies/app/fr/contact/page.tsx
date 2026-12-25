import type { Metadata } from 'next';
import ContactView from '@/components/sections/ContactView';
import { GENERAL_FR } from '@/content/fr/contact-topics';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/contact',
  'Nous joindre | Prendre rendez-vous',
  'Prenez rendez-vous pour discuter d’un logiciel sur mesure. Coopérative montréalaise : conseils honnêtes, sans pression. La première conversation est sans frais.'
);

export default function FrenchContactPage() {
  return <ContactView topic={GENERAL_FR} locale="fr" />;
}
