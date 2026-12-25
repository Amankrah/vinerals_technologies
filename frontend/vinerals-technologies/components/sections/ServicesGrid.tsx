'use client';

import Section from '@/components/ui/Section';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

/** The four services on /services, with what each one covers. */
const ServicesGrid = () => {
  const locale = useLocale();
  const { services, servicesGrid } = COPY[locale];

  return (
    <Section background="white" paddingY="lg" id="services-grid">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{servicesGrid.title}</h2>
        <p className="lead-text max-w-[56ch]">
          {servicesGrid.body}
        </p>
      </div>

      <PhotoCardGrid
        cards={services.list.map((service) => ({
          href: localHref(locale, `/services/${service.slug}`),
          title: service.shortName,
          description: service.description,
          image: service.image,
          imageAlt: service.imageAlt,
          note: service.features.join(', '),
        }))}
      />
    </Section>
  );
};

export default ServicesGrid;
