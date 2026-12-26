'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

interface Action {
  label: string;
  href: string;
}

interface ServiceHeroProps {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /** Said under the picture, for example when it shows a prototype. */
  imageCaption?: string;
  primaryCTA?: Action;
  secondaryCTA?: Action;
}

/** Down for a jump on this page, up-right for another site, nothing for a page here. */
function actionIcon(href: string) {
  if (href.startsWith('#')) return <ArrowDown aria-hidden className="h-5 w-5" />;
  if (/^https?:/.test(href)) return <ArrowUpRight aria-hidden className="h-5 w-5" />;
  return undefined;
}

/** The top of every inner page: heading, one paragraph, two actions and a picture. */
const ServiceHero: React.FC<ServiceHeroProps> = ({
  title,
  description,
  image,
  imageAlt,
  imageCaption,
  primaryCTA,
  secondaryCTA,
}) => {
  const locale = useLocale();
  const { book, seeWork } = COPY[locale];
  const primary = primaryCTA ?? { label: book, href: localHref(locale, '/contact') };
  const secondary = secondaryCTA ?? { label: seeWork, href: localHref(locale, '/work') };

  return (
    <section className="bg-[var(--cream)] pt-20 md:pt-24">
      <div className="container mx-auto grid items-start gap-x-14 gap-y-12 py-14 md:py-20 lg:grid-cols-12">
        <div className={image ? 'lg:col-span-7' : 'lg:col-span-10'}>
          <h1 className="mb-7 font-display text-[clamp(min(2.5rem,12.5vw),5.6vw,4.75rem)] font-medium leading-[1] tracking-[-0.022em] text-[var(--ink)]">
            {title}
          </h1>
          <p className="lead-text mb-9 max-w-[54ch]">{description}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              href={primary.href}
              size="lg"
              variant="primary"
              icon={actionIcon(primary.href)}
            >
              {primary.label}
            </Button>
            <Button
              href={secondary.href}
              size="lg"
              variant="secondary"
              icon={actionIcon(secondary.href)}
            >
              {secondary.label}
            </Button>
          </div>
        </div>

        {image && (
          <figure className={imageCaption ? 'lg:col-span-5' : 'hidden lg:col-span-5 lg:block'}>
            <div
              className={`relative overflow-hidden bg-primary-950 ${
                imageCaption ? 'aspect-[16/10]' : 'aspect-[5/4]'
              }`}
            >
              <Image
                src={image}
                alt={imageAlt || ''}
                fill
                sizes={imageCaption ? '(max-width: 1024px) 100vw, 40vw' : '(max-width: 1023px) 0vw, 40vw'}
                className="object-cover"
                priority
              />
            </div>
            {imageCaption && (
              <figcaption className="mt-3 text-[0.95rem] text-[var(--ink-muted)]">
                {imageCaption}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
};

export default ServiceHero;
