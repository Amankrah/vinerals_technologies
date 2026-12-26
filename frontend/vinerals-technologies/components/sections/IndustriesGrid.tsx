'use client';

import Section from '@/components/ui/Section';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

interface IndustriesGridProps {
  title: string;
  description: string;
}

/** The four sectors with their photographs, on /industries. The home page uses Sectors. */
const IndustriesGrid = ({ title, description }: IndustriesGridProps) => {
  const locale = useLocale();
  const { industries } = COPY[locale];

  return (
    <Section background="white" paddingY="lg" id="industries-grid">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{title}</h2>
        <p className="lead-text max-w-[56ch]">{description}</p>
      </div>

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
    </Section>
  );
};

export default IndustriesGrid;
