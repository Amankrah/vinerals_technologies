'use client';

import Image from 'next/image';
import Button from '@/components/ui/Button';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

/** Home page block for Cahier. It shows a screen of the prototype, and says so. */
const BlueprintPromo = () => {
  const locale = useLocale();
  const { cahier } = COPY[locale];

  return (
    <section
      id="blueprint-promo"
      aria-labelledby="blueprint-promo-heading"
      className="bg-primary-900 px-5 py-16 text-[var(--cream)] md:px-10 md:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-[82.5rem] items-center gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2
            id="blueprint-promo-heading"
            className="mb-6 font-display text-[clamp(min(2.1rem,11vw),4.4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.018em] text-white"
          >
            {cahier.title}
          </h2>
          <div className="mb-9 max-w-[46ch] space-y-4 text-lg leading-relaxed text-white/90">
            {cahier.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Button
              href={localHref(locale, '/blueprints/cahier')}
              size="lg"
              variant="accent"
              className="focus:ring-offset-primary-900"
            >
              {cahier.see}
            </Button>
            <Button
              href={localHref(locale, '/contact/cahier')}
              size="lg"
              variant="secondary"
              className="border-white/75 text-white hover:border-white hover:bg-white hover:text-primary-900 focus:ring-offset-primary-900"
            >
              {cahier.join}
            </Button>
          </div>
        </div>

        <figure className="lg:col-span-7">
          <Image
            src="/cahier-prototype.jpg"
            alt={cahier.imageAlt}
            width={1440}
            height={900}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="h-auto w-full border border-white/20"
          />
          <figcaption className="mt-3 text-[0.95rem] text-white/75">
            {cahier.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default BlueprintPromo;
