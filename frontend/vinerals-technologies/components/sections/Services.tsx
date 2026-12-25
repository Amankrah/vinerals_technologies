'use client';

import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

/** The four services on the home page. */
const Services = () => {
  const locale = useLocale();
  const { services } = COPY[locale];

  return (
    <Section background="gray" paddingY="lg" id="services">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{services.title}</h2>
        <p className="lead-text max-w-[56ch]">
          {services.body}
        </p>
      </div>

      <PhotoCardGrid
        cards={services.list.map((service) => ({
          href: localHref(locale, `/services/${service.slug}`),
          title: service.shortName,
          description: service.description,
          image: service.image,
          imageAlt: service.imageAlt,
        }))}
      />

      <div className="mt-14">
        <Button href={localHref(locale, '/services')} variant="secondary" size="lg">
          {services.all}
        </Button>
      </div>
    </Section>
  );
};

export default Services;
