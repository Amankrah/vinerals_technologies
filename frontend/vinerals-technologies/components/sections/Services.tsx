import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { SERVICES } from '@/lib/constants';

/** The four services on the home page. */
const Services = () => {
  return (
    <Section background="gray" paddingY="lg" id="services">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">Four services, one team</h2>
        <p className="lead-text max-w-[56ch]">
          Your database, AI model, mobile app, and dashboards come from the same people, instead of
          arriving from four different vendors.
        </p>
      </div>

      <PhotoCardGrid
        cards={SERVICES.map((service) => ({
          href: `/services/${service.slug}`,
          title: service.shortName,
          description: service.description,
          image: service.image,
          imageAlt: service.imageAlt,
        }))}
      />

      <div className="mt-14">
        <Button href="/services" variant="secondary" size="lg">
          All services and how we work
        </Button>
      </div>
    </Section>
  );
};

export default Services;
