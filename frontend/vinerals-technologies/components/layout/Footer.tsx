'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Linkedin, Mail, ArrowUpRight, MapPin } from 'lucide-react';
import Logo from '@/components/shared/Logo';
import Button from '@/components/ui/Button';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';
import { basePath, localeOf, localHref, type Locale } from '@/lib/i18n';
import { COPY } from '@/content/copy';

/** Partner and Cahier pages lead to the contact page that asks the right questions. */
function contactHref(path: string) {
  if (path.startsWith('/partners')) return '/contact/partner';
  if (path.startsWith('/blueprints/cahier')) return '/contact/cahier';
  return '/contact';
}

const Footer = () => {
  const pathname = usePathname();
  const locale = localeOf(pathname);
  const path = basePath(pathname);
  const { navigation, footer, book, seeWork } = COPY[locale];
  // The invitation leads to the contact page, so it has nothing to offer there.
  const showInvitation = !path.startsWith('/contact');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative">
      {/* ============================================================
          INVITATION
          ============================================================ */}
      {showInvitation && (
      <section className="relative overflow-hidden bg-primary-950 text-[var(--cream)]">
        <Image
          src="/footer-cta.jpg"
          alt={footer.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-[center_40%]"
          priority={false}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-950/85 to-primary-950/75 md:via-primary-950/80 md:to-primary-950/50"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-transparent to-primary-950/40"
        />

        <div className="relative container mx-auto py-20 md:py-28">
          <div className="max-w-4xl">
            <h2 lang="fr" className="mb-4 font-display text-[min(3rem,15vw)] leading-[0.95] tracking-tight text-white [text-shadow:0_2px_24px_rgba(10,20,16,0.45)] md:text-7xl lg:text-[5.5rem]">
              Et si votre logiciel suivait votre façon de travailler?
            </h2>
            {footer.gloss && (
              <p className="mb-8 font-display text-xl text-white/85 md:text-2xl">
                {footer.gloss}
              </p>
            )}

            <p className="lead-text mb-12 max-w-xl text-white/90 [text-shadow:0_1px_14px_rgba(10,20,16,0.5)]">
              {footer.body}
            </p>

            <div className="flex flex-col items-start gap-5 sm:flex-row">
              <Button href={localHref(locale, contactHref(path))} size="lg" variant="accent">
                {book}
              </Button>
              <Link
                href={localHref(locale, '/work')}
                className="inline-block py-3.5 text-lg text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
              >
                {seeWork}
              </Link>
            </div>
          </div>
        </div>

        {/* Hairline separator into the imprint */}
        <div aria-hidden className="absolute bottom-0 left-0 right-0 h-px bg-white/15" />
      </section>
      )}

      {/* ============================================================
          SITE LINKS AND CONTACT
          ============================================================ */}
      <div className="bg-[var(--ink)] text-[var(--cream)] relative">
        <div className="container mx-auto py-20">
          {/* Masthead row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-10 border-b border-white/15">
            <div>
              <Logo variant="light" size="lg" />
              <ul className="mt-5 space-y-1 text-[0.95rem] leading-relaxed text-white/70">
                <li lang="fr" className="text-white/80">Coopérative de solidarité</li>
                <li>{footer.ownership}</li>
                <li>{footer.founded}</li>
                <li>{footer.reach}</li>
              </ul>
            </div>
            <div className="space-y-1 text-[0.95rem] text-white/70 md:text-right">
              <div className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-secondary-400" />
                {footer.location}
              </div>
              <div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-block break-all py-1.5 hover:text-[var(--cream)] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                  className="inline-block break-all py-1.5 hover:text-[var(--cream)] transition-colors"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Sitemap columns */}
          <div className="grid grid-cols-2 [@media(max-width:19.7rem)]:grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-12 pt-12 pb-16">
            <FooterColumn
              title={footer.columns.services}
              links={navigation.footer.services}
              locale={locale}
            />
            <FooterColumn
              title={footer.columns.company}
              links={navigation.footer.company}
              locale={locale}
            />
            <FooterColumn
              title={footer.columns.resources}
              links={navigation.footer.resources}
              locale={locale}
            />
            <FooterColumn
              title={footer.columns.connect}
              links={navigation.footer.connect}
              locale={locale}
            />
          </div>

          <div className="pt-10 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="text-[0.95rem] leading-relaxed text-white/70">
              © {currentYear} {SITE_CONFIG.name}. {footer.madeIn}
            </div>

            <div className="flex items-center gap-3">
              <SocialLink href={SOCIAL_LINKS.linkedin} label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </SocialLink>
              <SocialLink href={`mailto:${SITE_CONFIG.email}`} label={footer.email} external={false}>
                <Mail className="w-4 h-4" />
              </SocialLink>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 text-[0.95rem] sm:flex-nowrap">
              {navigation.footer.legal.map((link) => (
                <Link
                  key={link.href}
                  href={localHref(locale, link.href)}
                  className="inline-block whitespace-nowrap [@media(max-width:18rem)]:whitespace-normal py-1.5 text-white/70 hover:text-[var(--cream)] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

type LinkItem = { name: string; href: string; external?: boolean };

const FooterColumn: React.FC<{
  title: string;
  links: readonly LinkItem[];
  locale: Locale;
}> = ({ title, links, locale }) => (
  <div>
    <h3 className="font-display text-2xl text-[var(--cream)] mb-4 leading-tight">
      {title}
    </h3>
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.href}>
          {'external' in link && link.external ? (
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-[var(--cream)] transition-colors text-base inline-flex items-center gap-1.5 py-1"
            >
              {link.name}
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>
          ) : (
            <Link
              href={localHref(locale, link.href)}
              className="text-white/70 hover:text-[var(--cream)] transition-colors text-base inline-block py-1"
            >
              {link.name}
            </Link>
          )}
        </li>
      ))}
    </ul>
  </div>
);

const SocialLink: React.FC<{
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}> = ({ href, label, external = true, children }) => (
  <a
    href={href}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/70 hover:text-[var(--cream)] hover:border-secondary-400 transition-colors"
    aria-label={label}
  >
    {children}
  </a>
);

export default Footer;
