import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import Section from '@/components/ui/Section';
import StructuredData, { createBreadcrumbSchema, createServiceSchema } from '@/components/shared/StructuredData';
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
          badge={service.name}
          title={service.title}
          description={service.lead}
          icon={service.icon}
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
          <div className="max-w-3xl mx-auto">
            <h2 className="section-headline mb-6 text-center">Formules de collaboration</h2>
            <div className="bg-white rounded-xl p-8 shadow-md border border-gray-200">
              <div className="mb-6">
                <div className="text-2xl font-bold text-primary-900 mb-2">Aucun prix minimum</div>
                <div className="text-gray-600">
                  Selon vos besoins et ce que vous pouvez dépenser.
                </div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  Un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune
                  subvention à offrir en ce moment. Si un programme externe semble convenir à votre
                  projet, nous vous l’indiquerons.
                </p>
                {service.engagement}
                <p className="text-sm text-gray-600 pt-4 border-t border-gray-200">
                  Prenez rendez-vous. Nous répondons dans les 24 heures, et la première conversation
                  est sans frais.
                </p>
              </div>
            </div>
          </div>
        </Section>
        {service.ending}
      </main>
      <Footer />
    </>
  );
}
