import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import StructuredData, { createServiceSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';

export const metadata: Metadata = {
  title: 'Custom Software Development Montreal',
  description: 'Bespoke web applications and business software made by hand for your exact needs. Full-stack development, and you own the code once it is paid for. Montréal-based, serving Canada.',
  alternates: languageAlternates('en', '/services/custom-software'),
};

export default function CustomSoftwarePage() {
  const serviceDetails = {
    whatWeOffer: {
      title: 'What We Build',
      items: [
        'Custom web applications tailored to your workflow',
        'Internal business tools and dashboards',
        'Client portals and customer-facing platforms',
        'Enterprise resource planning (ERP) systems',
        'Content management systems (CMS)',
        'API development and integrations',
      ],
    },
    technologies: {
      title: 'Technologies We Use',
      items: [
        'React, Next.js, TypeScript',
        'Node.js, Python, Go',
        'PostgreSQL, MongoDB, Redis',
        'AWS, Google Cloud, Vercel',
        'Docker, Kubernetes',
        'GraphQL, REST APIs',
      ],
    },
    deliverables: {
      title: 'What You Get',
      items: [
        'Ownership of the code once it is paid for',
        'Comprehensive documentation',
        'Automated testing suite',
        'CI/CD pipeline setup',
        'Training for your team',
        'Ongoing support options',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Discovery',
      subtitle: 'No charge',
      description: 'We sit with your team, walk the process end to end, and map the system that solves it. You leave with clarity, regardless of whether you hire us.',
    },
    {
      number: 2,
      title: 'Design & Planning',
      subtitle: 'Transparent',
      description: 'Wireframes, a technical spec, and a timeline with the milestones marked.',
    },
    {
      number: 3,
      title: 'Development',
      subtitle: 'Iterative',
      description: 'Two-week sprints, each ending with a working demo.',
    },
    {
      number: 4,
      title: 'Deployment',
      subtitle: 'Ongoing',
      description: 'Hosting set up, the launch shipped, your team trained, the docs handed over. We stay reachable for the questions that come up in the weeks after.',
    },
  ];

  const serviceSchema = createServiceSchema({
    name: 'Custom Software Development',
    description: 'Bespoke web applications and business software built for your exact needs. Full-stack development, and you own the code once it is paid for.',
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Services', url: 'https://vineralstechnologies.com/services' },
    { name: 'Custom Software Development', url: 'https://vineralstechnologies.com/services/custom-software' },
  ]);

  return (
    <>
      <StructuredData data={serviceSchema} />
      <StructuredData data={breadcrumbSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Custom software shaped around how you work"
          description="We build the system your process needs, then hand over the source code, documentation, and credentials."
          image="/service-software.jpg"
          imageAlt="Hands typing on a laptop showing CSS on a wooden desk"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-6">
              Why custom, instead of off the shelf?
            </h2>
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Off-the-shelf tools work when your process is standard. When it is not, you end up paying for workarounds, extra seats, and features you never use.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Custom software fits the job: a CRM for how you sell, inventory that matches your warehouse, a client portal that replaces the spreadsheet your team still lives in.
              </p>
              <p className="text-gray-700 leading-relaxed">
                You own the code once it is paid for. The source, documentation, and credentials sit in your accounts, with no platform of ours in between.
              </p>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />
        <ProcessSection steps={processSteps} />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Engagement models</h2>
            <div>
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">No minimum price</div>
                <div className="text-gray-600">Scoped to what you need and what you can spend.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.
                </p>
                <p>
                  We can work at a fixed price with milestones, or on time and materials with clear tracking, whichever suits how your team buys software.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  Book a consultation. We reply within 24 hours, and the first conversation has no fee.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
