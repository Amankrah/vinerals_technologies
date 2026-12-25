import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import Section from '@/components/ui/Section';
import StructuredData, { createBreadcrumbSchema, createServiceSchema } from '@/components/shared/StructuredData';
import { SERVICES_FR } from '@/content/fr/data';
import { SERVICE_PAGES_FR } from '@/content/fr/services';
import { frenchMetadata } from '@/lib/french-metadata';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SERVICE_PAGES_FR).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES_FR[slug];
  if (!service) return {};
  return frenchMetadata(`/services/${slug}`, service.metaTitle, service.metaDescription);
}

export default async function FrenchServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICE_PAGES_FR[slug];
  if (!service) notFound();
  const card = SERVICES_FR.find((item) => item.slug === slug);

  return (
    <>
      <StructuredData
        data={createServiceSchema({ name: service.name, description: service.metaDescription })}
      />
      <StructuredData
        data={createBreadcrumbSchema([
          { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
          { name: 'Services', url: 'https://vineralstechnologies.com/fr/services' },
          { name: service.name, url: `https://vineralstechnologies.com/fr/services/${slug}` },
        ])}
      />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title={service.title}
          description={service.lead}
          image={card?.image}
          imageAlt={card?.imageAlt}
        />

        <Section background="gray" paddingY="lg">
          {service.intro}
        </Section>

        <ServiceDetails
          whatWeOffer={{ title: 'Ce que nous bâtissons', items: service.offer }}
          technologies={{ title: 'Technologies', items: service.tools }}
          deliverables={{ title: 'Ce que vous recevez', items: service.included }}
        />
        {service.middle}
        <ProcessSection steps={service.steps.map((step, i) => ({ number: i + 1, ...step }))} />

        <Section background={service.ending ? 'white' : 'gray'} paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Formules de collaboration</h2>
            <p className="mb-1 font-display text-2xl text-[var(--ink)]">Aucun prix minimum</p>
            <p className="mb-6 text-gray-600">Selon vos besoins et ce que vous pouvez dépenser.</p>
            <div className="space-y-4 text-gray-700">
              <p>
                Un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune
                subvention à offrir en ce moment. Si un programme externe semble convenir à votre
                projet, nous vous l’indiquerons.
              </p>
              {service.engagement}
              <p className="border-t border-gray-200 pt-4 text-[0.95rem] text-[var(--ink-muted)]">
                Prenez rendez-vous. Nous répondons dans les 24 heures, et la première conversation
                est sans frais.
              </p>
            </div>
          </div>
        </Section>
        {service.ending}
      </main>
      <Footer />
    </>
  );
}
