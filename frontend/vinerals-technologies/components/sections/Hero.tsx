'use client';

import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

/**
 * Hero: a full-width photograph with the headline, one paragraph and two
 * actions in its dark left side.
 */
const Hero = () => {
  const locale = useLocale();
  const { hero, book, seeWork } = COPY[locale];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-primary-950">
      <div className="absolute inset-0">
        <Image
          src="/hero-workshop.jpg"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[58%_42%] md:object-center"
        />
      </div>

      {/* Dark layers that keep the text readable: top for the nav, left and bottom for the copy. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary-950/85 via-primary-950/45 to-transparent md:h-48"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-950/70 to-transparent md:w-[68%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-primary-950/95 via-primary-950/35 to-transparent"
      />

      <div className="relative z-10 container mx-auto flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:pb-24 md:pt-40 lg:pb-28">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="mb-6 font-display text-[clamp(2.75rem,7.6vw,5.75rem)] font-medium leading-[0.96] tracking-[-0.025em] text-white">
            {hero.title}
          </h1>

          <p className="mb-9 max-w-[40ch] font-body text-lg leading-relaxed text-white md:mb-10 md:text-[1.35rem] md:leading-snug">
            {hero.body}
          </p>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button href={localHref(locale, '/contact')} size="lg" variant="accent">
              {book}
            </Button>
            <Button
              href={localHref(locale, '/work')}
              size="lg"
              variant="secondary"
              className="border-white/75 bg-primary-950/35 text-white hover:border-white hover:bg-white hover:text-primary-900 focus:ring-offset-primary-950"
            >
              {seeWork}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
