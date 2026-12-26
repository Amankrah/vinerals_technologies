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
      {/* Upright and nearly square screens: photo on top, copy below. Wide screens: copy on the left, person on the right. */}
      <div className="absolute inset-x-0 top-0 h-[30rem] md:h-3/4 [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:h-full [@media(max-height:760px)]:h-96">
        <Image
          src="/hero-warehouse.jpg"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          // Often cropped to height, so the file must be wider than the viewport.
          sizes="(min-aspect-ratio: 3/2) 100vw, (min-aspect-ratio: 5/4) 155vh, (max-width: 767px) 740px, 125vh"
          className="object-cover object-[74%_30%] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:object-[100%_15%]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary-950 to-transparent [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:hidden"
        />
      </div>

      {/* Dark layers sit only behind the nav and the copy, so the person on the right stays clear. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary-950/90 via-primary-950/60 to-transparent md:h-48"
      />
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 hidden w-[72%] bg-gradient-to-r from-primary-950/95 via-primary-950/80 via-55% to-transparent [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:block [@media(max-height:500px)]:w-[88%] [@media(max-height:500px)]:via-70%"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-2/5 bg-gradient-to-t from-primary-950/80 via-primary-950/30 to-transparent [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:block"
      />

      <div className="relative z-10 container mx-auto flex min-h-[100svh] flex-col justify-end pt-60 [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:pt-24 [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:[@media(max-height:430px)]:pt-[4.75rem] lg:[@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:pt-32 [@media(max-height:760px)]:pt-44">
        {/* When stacked, the dark layer belongs to the copy, so it always reaches above the headline. */}
        <div className="relative pb-16 md:pb-24 [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:pb-[min(6rem,7svh)]">
          <div
            aria-hidden
            className="absolute -top-20 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[linear-gradient(to_top,rgb(10_20_16/0.96),rgb(10_20_16/0.74)_calc(100%-5rem),transparent)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:hidden"
          />
          <div className="max-w-xl lg:max-w-2xl">
            <h1 className="mb-6 font-display text-[clamp(min(2.75rem,17vw),7.6vw,5.75rem)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:mb-[min(1.5rem,3svh)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:max-w-[min(42rem,46vw)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:text-[clamp(2rem,min(6vw,10svh),5.75rem)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:[@media(max-height:430px)]:max-w-xl [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:[@media(max-height:430px)]:text-[2rem] font-medium leading-[0.96] tracking-[-0.025em] text-white [text-wrap:balance]">
              {hero.title}
            </h1>

            <p className="mb-9 max-w-[46ch] font-body text-lg leading-relaxed text-white [text-wrap:pretty] md:mb-10 md:text-[1.35rem] md:leading-snug [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:mb-[min(2.25rem,4.5svh)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:max-w-[min(46ch,46vw)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:[@media(max-height:500px)]:max-w-[min(58ch,60vw)] [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:[@media(max-height:500px)]:text-base [@media(min-aspect-ratio:5/4)_and_(min-width:40rem)]:[@media(max-height:500px)]:leading-snug">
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
            <p className="mt-4 font-body text-base text-white/90">{hero.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
