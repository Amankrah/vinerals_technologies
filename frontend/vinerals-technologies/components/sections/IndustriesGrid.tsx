'use client';

import Link from 'next/link';
import Section from '@/components/ui/Section';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

interface IndustriesGridProps {
  title?: string;
  description?: string;
  /** Photographs on /industries. The home page uses a plain list. */
  photos?: boolean;
}

/** The four sectors. */
const IndustriesGrid = ({ title, description, photos = false }: IndustriesGridProps) => {
  const locale = useLocale();
  const { industries } = COPY[locale];

  return (
    <Section background="white" paddingY="lg" id="industries-grid">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{title ?? industries.title}</h2>
        <p className="lead-text max-w-[56ch]">{description ?? industries.body}</p>
      </div>

      {photos ? (
        <PhotoCardGrid
          cards={industries.list.map((industry) => ({
            href: localHref(locale, `/industries/${industry.slug}`),
            title: industry.name,
            description: industry.description,
            image: industry.image,
            imageAlt: industry.imageAlt,
            note: industry.features.join(', '),
          }))}
        />
      ) : (
        <ul className="border-t border-gray-400/45">
          {industries.list.map((industry) => (
            <li key={industry.id} className="border-b border-gray-400/45">
              <Link
                href={localHref(locale, `/industries/${industry.slug}`)}
                className="group grid gap-x-10 gap-y-2 py-6 md:grid-cols-12 md:items-baseline"
              >
                <h3 className="font-display text-2xl leading-tight text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors group-hover:text-primary-700 group-hover:decoration-primary-700 md:col-span-5">
                  {industry.name}
                </h3>
                <p className="max-w-[56ch] leading-relaxed text-[var(--ink-muted)] md:col-span-7">
                  {industry.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
};

export default IndustriesGrid;
