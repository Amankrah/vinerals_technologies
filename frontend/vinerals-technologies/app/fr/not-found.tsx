import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';

export const metadata: Metadata = { title: 'Page introuvable' };

const WAYS_ON = [
  { name: 'Accueil', href: '/fr' },
  { name: 'Services', href: '/fr/services' },
  { name: 'Travaux', href: '/fr/work' },
  { name: 'Cahier', href: '/fr/blueprints/cahier' },
  { name: 'Ressources', href: '/fr/resources' },
  { name: 'Contact', href: '/fr/contact' },
];

export default function FrenchNotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="lg" className="pt-28 md:pt-36">
          <div className="mx-auto max-w-3xl">
            <h1 className="section-headline mb-6">Cette page est introuvable</h1>
            <p className="lead-text mb-8 max-w-[48ch]">
              L’adresse a peut-être changé, ou le lien que vous avez suivi n’est plus à jour. L’une
              de ces pages est peut-être celle que vous cherchiez.
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {WAYS_ON.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
