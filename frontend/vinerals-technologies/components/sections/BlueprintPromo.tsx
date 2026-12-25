'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';
import { COPY } from '@/content/copy';

/**
 * Homepage promo for Cahier (supply chain intelligence for food processors).
 * Mid-page announcement: one job, one visual, early-access CTAs.
 * Background Image mounts only when near viewport so it cannot steal LCP from the hero.
 */
const BlueprintPromo = () => {
  const locale = useLocale();
  const { cahier } = COPY[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const nearViewport = useInView(sectionRef, { once: true, margin: '200px 0px' });

  return (
    <section
      ref={sectionRef}
      id="blueprint-promo"
      aria-labelledby="blueprint-promo-heading"
      className="relative overflow-hidden bg-primary-950"
    >
      {nearViewport ? (
        <div className="absolute inset-0">
          <Image
            src="/work-supply-chain.jpg"
            alt={cahier.imageAlt}
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover object-[62%_45%] md:object-center"
          />
        </div>
      ) : null}

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-primary-950/95 via-primary-950/80 to-primary-950/60 md:via-primary-950/80 md:to-primary-950/40 lg:via-primary-950/70 lg:to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-transparent to-primary-950/40"
      />

      <div className="relative z-10 container mx-auto px-5 py-20 md:px-10 md:py-28 lg:px-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="max-w-xl lg:max-w-2xl"
        >
          <motion.div variants={fadeInUp} className="mb-5">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-secondary-200">
              {cahier.kicker}
            </span>
          </motion.div>

          <motion.h2
            id="blueprint-promo-heading"
            variants={fadeInUp}
            className="mb-6 font-display text-[clamp(2.1rem,5vw,3.75rem)] font-medium leading-[0.98] tracking-[-0.02em] text-white"
          >
            {cahier.title[0]}
            <br />
            <em className="font-medium not-italic text-secondary-100 md:italic">
              {cahier.title[1]}
            </em>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mb-8 max-w-[44ch] font-body text-lg leading-relaxed text-white/90 md:text-[1.2rem]"
          >
            {cahier.body}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button
              href={localHref(locale, '/blueprints/cahier')}
              size="lg"
              variant="accent"
              icon={<ArrowUpRight className="h-5 w-5" />}
            >
              {cahier.meet}
            </Button>
            <Button
              href={localHref(locale, '/contact/cahier')}
              size="lg"
              variant="secondary"
              className="border-white/75 bg-primary-950/35 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-primary-900 focus:ring-offset-primary-950"
            >
              {cahier.join}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlueprintPromo;
