import type { Metadata } from 'next';
import ContactView from '@/components/sections/ContactView';
import { CAHIER_FR } from '@/content/fr/contact-topics';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/contact/cahier',
  'Nous joindre | Accès anticipé à Cahier',
  'Demandez un accès anticipé à Cahier, pour les transformateurs alimentaires canadiens. En développement. La première conversation est sans frais.'
);

export default function FrenchContactPage() {
  return <ContactView topic={CAHIER_FR} locale="fr" />;
}
