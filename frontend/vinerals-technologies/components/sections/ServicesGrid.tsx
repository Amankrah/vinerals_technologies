import Section from '@/components/ui/Section';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { SERVICES } from '@/lib/constants';

/** The four services on /services, with what each one covers. */
const ServicesGrid = () => {
  return (
    <Section background="white" paddingY="lg" id="services-grid">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">What we build</h2>
        <p className="lead-text max-w-[56ch]">
          The same senior team builds all four.
        </p>
      </div>

      <PhotoCardGrid
        cards={SERVICES.map((service) => ({
          href: `/services/${service.slug}`,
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
