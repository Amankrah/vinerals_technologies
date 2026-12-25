import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';

export const metadata: Metadata = { title: 'Page not found' };

const WAYS_ON = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'Cahier', href: '/blueprints/cahier' },
  { name: 'Resources', href: '/resources' },
  { name: 'Contact', href: '/contact' },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16 md:pt-28">
        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-6">404</p>
            <h1 className="section-headline mb-6">We could not find that page.</h1>
            <p className="lead-text mb-8 max-w-[48ch]">
              The address may have changed, or the link that brought you here may be out of date.
              One of these may be what you wanted.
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
            <p lang="fr" className="mt-8 border-t border-gray-400/40 pt-6 text-[var(--ink-muted)]">
              Page introuvable.{' '}
              <Link
                href="/fr"
                className="inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
              >
                Aller à l’accueil en français
              </Link>
            </p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
