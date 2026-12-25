import type { ReactNode } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import { SITE_CONFIG } from '@/lib/constants';

/** Layout and text styles for the French legal pages. Matches app/legal/*. */
const linkClassName =
  'text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600';
const navClassName =
  'font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary-700 hover:text-secondary-600';

export const Clause = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-4">
    <h2 className="font-display text-2xl text-[var(--ink)]">{title}</h2>
    {children}
  </section>
);

export const SubClause = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="space-y-3">
    <h3 className="font-display text-xl text-[var(--ink)]">{title}</h3>
    {children}
  </div>
);

export const P = ({ children }: { children: ReactNode }) => (
  <p className="leading-relaxed text-[var(--ink-muted)]">{children}</p>
);

export const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-6 text-[var(--ink-muted)]">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const PageLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className={linkClassName}>
    {children}
  </Link>
);

export const EmailLink = ({ subject }: { subject?: string }) => (
  <a
    href={`mailto:${SITE_CONFIG.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`}
    className={linkClassName}
  >
    {SITE_CONFIG.email}
  </a>
);

export const ContactBox = ({ attention }: { attention?: string }) => (
  <div className="space-y-1 border border-gray-400/40 bg-gray-50/50 p-6 text-[var(--ink-muted)]">
    <p className="font-display text-xl text-[var(--ink)]">{SITE_CONFIG.name}</p>
    {attention && <p>{attention}</p>}
    <p>
      Courriel : <EmailLink />
    </p>
    <p>Téléphone : {SITE_CONFIG.phone}</p>
    <p>Montréal (Québec) Canada</p>
  </div>
);

export default function LegalDocument({
  title,
  updated,
  lead,
  next,
  children,
}: {
  title: string;
  updated: string;
  lead: string;
  next: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-3xl">
            <span className="eyebrow mb-6 block">Mentions légales</span>
            <h1 className="section-headline mb-4">{title}</h1>
            <p className="mb-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-[var(--ink-soft)]">
              Dernière mise à jour : {updated}
            </p>
            <p className="lead-text max-w-[48ch]">{lead}</p>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <article className="mx-auto max-w-3xl space-y-12 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
            {children}
          </article>
        </Section>

        <Section background="white" paddingY="sm">
          <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/fr" className={navClassName}>
              ← Accueil
            </Link>
            <Link href={next.href} className={navClassName}>
              {next.label} →
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
