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
          src="/hero-plateau.jpg"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          // Cropped to height on tall screens, so the file must be wider than the viewport.
          sizes="(max-width: 767px) 160vw, (max-aspect-ratio: 19/10) 195vh, 100vw"
          className="object-cover object-[76%_50%] lg:object-[88%_50%]"
        />
      </div>

      {/* Dark layers sit only behind the nav and the copy, so the houses on the right keep their colour. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary-950/90 via-primary-950/60 to-transparent md:h-48"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 hidden w-[72%] bg-gradient-to-r from-primary-950/95 via-primary-950/75 to-transparent lg:block"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-primary-950/80 via-primary-950/30 to-transparent lg:block"
      />

      <div className="relative z-10 container mx-auto flex min-h-[100svh] flex-col justify-end pt-32 md:pt-40">
        {/* Below lg the dark layer belongs to the copy, so it always reaches above the headline. */}
        <div className="relative pb-16 md:pb-24 lg:pb-28">
          <div
            aria-hidden
            className="absolute -top-36 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(to_top,rgb(10_20_16/0.96),rgb(10_20_16/0.74)_calc(100%-9rem),transparent)] lg:hidden"
          />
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
      </div>
    </section>
  );
};

export default Hero;
