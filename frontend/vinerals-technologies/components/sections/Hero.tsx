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
      {/* On phones and tablets the photo keeps to the top, so the copy never covers the face. */}
      <div className="absolute inset-x-0 top-0 h-[30rem] md:h-3/4 lg:h-full">
        <Image
          src="/hero-warehouse.jpg"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          // Often cropped to height, so the file must be wider than the viewport.
          sizes="(max-width: 767px) 740px, (max-width: 1023px) 120vh, (max-aspect-ratio: 3/2) 155vh, 100vw"
          className="object-cover object-[74%_30%] lg:object-[100%_30%]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-950 to-transparent lg:hidden"
        />
      </div>

      {/* Dark layers sit only behind the nav and the copy, so the person on the right stays clear. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary-950/90 via-primary-950/60 to-transparent md:h-48"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 hidden w-[72%] bg-gradient-to-r from-primary-950/95 via-primary-950/80 via-55% to-transparent lg:block"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-primary-950/80 via-primary-950/30 to-transparent lg:block"
      />

      <div className="relative z-10 container mx-auto flex min-h-[100svh] flex-col justify-end pt-60 lg:pt-40 [@media(max-height:700px)]:pt-44">
        {/* Below lg the dark layer belongs to the copy, so it always reaches above the headline. */}
        <div className="relative pb-16 md:pb-24 lg:pb-28">
          <div
            aria-hidden
            className="absolute -top-20 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(to_top,rgb(10_20_16/0.96),rgb(10_20_16/0.74)_calc(100%-5rem),transparent)] lg:hidden"
          />
          <div className="max-w-xl lg:max-w-2xl">
            <h1 className="mb-6 font-display text-[clamp(2.75rem,7.6vw,5.75rem)] font-medium leading-[0.96] tracking-[-0.025em] text-white [text-wrap:balance]">
              {hero.title}
            </h1>

            <p className="mb-9 max-w-[46ch] font-body text-lg leading-relaxed text-white md:mb-10 md:text-[1.35rem] md:leading-snug">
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
