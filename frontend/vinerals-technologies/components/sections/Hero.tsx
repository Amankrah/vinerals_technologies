'use client';

import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import styles from './Hero.module.css';

/**
 * Hero: a full-width photograph with the headline, one paragraph and two
 * actions in its dark left side.
 */
const Hero = () => {
  const locale = useLocale();
  const { hero, book, seeWork } = COPY[locale];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-primary-950">
      <div className={styles.photo}>
        <Image
          src="/hero-warehouse.jpg"
          alt={hero.imageAlt}
          fill
          priority
          fetchPriority="high"
          // Often cropped to height, so the file must be wider than the viewport.
          sizes="(min-aspect-ratio: 3/2) 100vw, (min-aspect-ratio: 5/4) 155vh, (max-width: 767px) 740px, 125vh"
          className={styles.image}
        />
        <div aria-hidden className={styles.photoFade} />
      </div>

      {/* Dark layers sit only behind the nav and the copy, so the person on the right stays clear. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary-950/90 via-primary-950/60 to-transparent md:h-48"
      />
      <div aria-hidden className={styles.sideFade} />
      <div aria-hidden className={styles.floorFade} />

      <div
        className={cn(
          'container relative z-10 mx-auto flex min-h-[100svh] flex-col justify-end',
          styles.content
        )}
      >
        <div className={styles.copy}>
          <div aria-hidden className={styles.copyFade} />
          <h1
            className={cn(
              'font-display font-medium tracking-[-0.025em] text-white',
              styles.title,
              locale === 'fr' && styles.titleFr
            )}
          >
            {hero.title}
          </h1>

          <p className={cn('font-body text-white', styles.body)}>{hero.body}</p>

          <div className={styles.actions}>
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
          <p className={cn('font-body text-base text-white/90', styles.note)}>{hero.note}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
