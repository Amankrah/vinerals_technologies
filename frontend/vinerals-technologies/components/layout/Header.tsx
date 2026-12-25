'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Logo from '@/components/shared/Logo';
import LanguageSwitch from '@/components/layout/LanguageSwitch';
import { basePath, hasFrench, localeOf, localHref } from '@/lib/i18n';
import { COPY } from '@/content/copy';

// Matches Tailwind's `xl`. Below this width the full nav does not fit on one line.
const DESKTOP_QUERY = '(min-width: 1280px)';

function isNavActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** 'page' on the page itself, 'true' on the section that contains it. */
function ariaCurrent(pathname: string, href: string) {
  if (pathname === href) return 'page' as const;
  return isNavActive(pathname, href) ? ('true' as const) : undefined;
}

const EnglishNote = ({ text }: { text: string }) => (
  <span className="ml-2 font-mono text-[0.72rem] normal-case tracking-normal text-[var(--ink-muted)]">
    {text}
  </span>
);

interface NavDropdownProps {
  name: string;
  label: string;
  href: string;
  items: readonly { name: string; href: string }[];
  pathname: string;
  linkClassName: string;
  overHero: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * A link to the section's own page, plus a button that shows its sub-pages.
 * Hover opens it for a mouse. Focus alone does not, so tabbing past stays short.
 */
const NavDropdown = ({
  name,
  label,
  href,
  items,
  pathname,
  linkClassName,
  overHero,
  open,
  onOpenChange,
}: NavDropdownProps) => {
  const openedByHover = useRef(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = `nav${href.replace(/\//g, '-')}`;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (wrapperRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      onOpenChange(false);
    };
    // Safari does not focus a tapped button, so blur alone would miss a tap elsewhere.
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) onOpenChange(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, onOpenChange]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex items-center"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse' || open) return;
        openedByHover.current = true;
        onOpenChange(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') onOpenChange(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onOpenChange(false);
      }}
    >
      <Link href={href} className={linkClassName} aria-current={ariaCurrent(pathname, href)}>
        <span className="squiggle">{name}</span>
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        onClick={() => {
          // Hover already opened it, so the first click keeps it open.
          const keepOpen = open && openedByHover.current;
          openedByHover.current = false;
          onOpenChange(keepOpen || !open);
        }}
        className={cn(
          'flex h-8 w-6 items-center justify-center font-mono text-sm leading-none transition-colors',
          overHero
            ? 'text-white/80 hover:text-secondary-200'
            : 'text-[var(--ink-faint)] hover:text-secondary-600'
        )}
      >
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>

      <div
        id={panelId}
        className={cn(
          'absolute left-0 top-full z-50 pt-3 transition-opacity duration-200',
          open ? 'visible opacity-100' : 'invisible opacity-0'
        )}
      >
        <ul className="grain w-72 border border-gray-400/40 bg-[var(--paper)] py-2 shadow-card">
          {items.map((item, idx) => (
            <li
              key={item.href}
              className="above-grain border-b border-gray-400/25 last:border-b-0"
            >
              <Link
                href={item.href}
                onClick={() => onOpenChange(false)}
                aria-current={ariaCurrent(pathname, item.href)}
                className={cn(
                  'block px-5 py-3 font-display text-base transition-colors hover:bg-[var(--cream)]',
                  isNavActive(pathname, item.href)
                    ? 'text-primary-700'
                    : 'text-[var(--ink-soft)] hover:text-primary-700'
                )}
              >
                <span
                  aria-hidden
                  className="mr-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-secondary-600"
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/**
 * Header — magazine masthead. A double rule sits beneath; the logo
 * occupies the spine; nav items are mono small-caps; dropdowns open
 * as paper plates with hairline rules. On the homepage at rest it
 * goes transparent over the full-bleed hero photograph.
 *
 * Below 1280px the nav becomes a menu that fills the screen and scrolls.
 */
const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Held here so that opening one list closes another.
  const [openList, setOpenList] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const locale = localeOf(pathname);
  const { navigation, header, book } = COPY[locale];
  const contact = localHref(locale, '/contact');
  // Until every page is translated, some links in the French menu lead to English pages.
  const inOtherLanguage = (href: string) => locale === 'fr' && !hasFrench(href);
  const main = navigation.main.map((item) => ({
    ...item,
    href: localHref(locale, item.href),
    english: inOtherLanguage(item.href),
    dropdown: item.dropdown?.map((sub) => ({
      ...sub,
      href: localHref(locale, sub.href),
      english: inOtherLanguage(sub.href),
    })),
  }));
  const overHero = basePath(pathname) === '/' && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    // Turning a tablet can reveal the desktop nav, which must not leave the page locked.
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onWidthChange = () => desktop.matches && setMobileMenuOpen(false);

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onWidthChange);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onWidthChange);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const linkClassName = (active: boolean) =>
    cn(
      'inline-flex items-center pb-2 pt-4 font-mono text-[0.72rem] uppercase tracking-[0.18em] transition-colors',
      overHero
        ? active
          ? 'text-secondary-200 [text-shadow:0_1px_10px_rgba(10,20,16,0.55)]'
          : 'text-white hover:text-secondary-200 [text-shadow:0_1px_10px_rgba(10,20,16,0.55)]'
        : active
          ? 'text-primary-700'
          : 'text-[var(--ink-soft)] hover:text-primary-700'
    );

  return (
    <header
      onBlur={(event) => {
        // Tabbing out of the open menu would move focus to the page hidden behind it.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          closeMobileMenu();
        }
      }}
      className={cn(
        'fixed top-0 z-50 w-full transition-[background-color,box-shadow] duration-500',
        mobileMenuOpen && 'bottom-0 flex flex-col',
        scrolled || mobileMenuOpen
          ? 'bg-[var(--cream)] shadow-paper'
          : overHero
            ? 'bg-gradient-to-b from-primary-950/80 via-primary-950/45 to-transparent'
            : 'bg-white/95 backdrop-blur-sm'
      )}
    >
      {/* Editorial dateline strip */}
      <div
        className={cn(
          'hidden md:block border-b transition-colors duration-500',
          overHero ? 'border-white/25' : 'border-gray-400/40'
        )}
      >
        <div
          className={cn(
            'container mx-auto flex items-center justify-between py-2 font-mono text-[0.72rem] uppercase tracking-[0.2em] transition-colors duration-500',
            overHero ? 'text-white/90' : 'text-[var(--ink-soft)]'
          )}
        >
          <span>Montréal · Québec</span>
          <span className="flex items-center gap-6">
            <span lang="fr">Une coopérative de solidarité</span>
            <LanguageSwitch className="py-1" />
          </span>
        </div>
      </div>

      <nav
        className={cn(
          'container relative mx-auto pt-5 md:pt-6',
          mobileMenuOpen ? 'flex min-h-0 flex-1 flex-col' : 'pb-5 md:pb-6'
        )}
        aria-label={header.primary}
      >
        <div className="flex shrink-0 items-center justify-between gap-2 sm:gap-6">
          <Logo size="md" variant={overHero ? 'light' : 'default'} className="shrink-0" />

          {/* Desktop nav */}
          <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">
            {main.map((item) => {
              const className = linkClassName(isNavActive(pathname, item.href));

              if (item.dropdown) {
                return (
                  <NavDropdown
                    key={item.name}
                    name={item.name}
                    label={header.submenu(item.name)}
                    href={item.href}
                    items={item.dropdown}
                    pathname={pathname}
                    linkClassName={className}
                    overHero={overHero}
                    open={openList === item.name}
                    onOpenChange={(open) =>
                      setOpenList((current) =>
                        open ? item.name : current === item.name ? null : current
                      )
                    }
                  />
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={className}
                  aria-current={ariaCurrent(pathname, item.href)}
                >
                  <span className="squiggle">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* The wrapper hides it: Button sets its own display class. */}
          <div className="hidden shrink-0 xl:block">
            <Button
              href={contact}
              size="sm"
              variant="secondary"
              className={cn(
                'whitespace-nowrap px-4 text-[0.72rem] tracking-[0.14em]',
                overHero &&
                  'border-white/75 bg-primary-950/35 text-white hover:border-white hover:bg-white hover:text-primary-900'
              )}
            >
              {book}
            </Button>
          </div>

          <div className="flex items-center sm:gap-1 xl:hidden">
            <LanguageSwitch
              short
              className={cn(
                'px-1.5 py-2.5 font-mono text-[0.8rem] tracking-[0.12em]',
                overHero ? 'text-white' : 'text-[var(--ink)]'
              )}
            />
            <button
              ref={menuButtonRef}
              type="button"
              className={cn(
                '-mr-2.5 p-2.5 transition-colors',
                overHero
                  ? 'text-white hover:text-secondary-200'
                  : 'text-[var(--ink)] hover:text-primary-700'
              )}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? header.close : header.open}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {!mobileMenuOpen && (
          <div
            aria-hidden
            className={cn(
              'absolute bottom-0 left-5 right-5 md:left-10 md:right-10 xl:left-14 xl:right-14 h-px transition-colors duration-500',
              overHero ? 'bg-white/30' : 'bg-gray-400/40'
            )}
          />
        )}

        {mobileMenuOpen && (
          <div className="-mx-5 mt-4 min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain border-t border-gray-400/40 px-5 pb-10 pt-4 md:-mx-10 md:px-10 xl:hidden">
            {main.map((item, idx) => {
              const link = (
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-baseline gap-3 py-3 font-display text-xl hover:text-primary-700',
                    isNavActive(pathname, item.href) ? 'text-primary-700' : 'text-[var(--ink)]'
                  )}
                  onClick={closeMobileMenu}
                  aria-current={ariaCurrent(pathname, item.href)}
                >
                  <span aria-hidden className="numeral text-base">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.name}</span>
                  {item.english && <EnglishNote text={header.otherLanguage} />}
                </Link>
              );

              if (!item.dropdown) return <div key={item.name}>{link}</div>;

              return (
                <div key={item.name}>
                  {link}
                  <div className="pb-2 pl-9">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={cn(
                          'block py-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] hover:text-primary-700',
                          isNavActive(pathname, subItem.href)
                            ? 'text-primary-700'
                            : 'text-[var(--ink-muted)]'
                        )}
                        onClick={closeMobileMenu}
                        aria-current={ariaCurrent(pathname, subItem.href)}
                      >
                        {subItem.name}
                        {subItem.english && <EnglishNote text={header.otherLanguage} />}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
            <div className="pt-6">
              <Button
                href={contact}
                size="md"
                variant="primary"
                className="w-full"
                onClick={closeMobileMenu}
              >
                {book}
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
