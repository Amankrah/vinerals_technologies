import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import StructuredData, { createServiceSchema } from '@/components/shared/StructuredData';

export const metadata: Metadata = {
  title: 'Data Systems & Analytics | Business Intelligence',
  description: 'Databases, ETL pipelines, and dashboards that turn scattered records into numbers your team can trust. Built for SMEs.',
  alternates: languageAlternates('en', '/services/data-systems'),
};

const serviceSchema = createServiceSchema({
  name: 'Data Systems & Analytics',
  description: 'Database design, ETL pipelines, analytics dashboards, and reporting. Built so your team can answer questions without a half-day spreadsheet hunt.',
});

export default function DataSystemsPage() {
  const serviceDetails = {
    whatWeOffer: {
      title: 'Data Solutions',
      items: [
        'Database design and optimization',
        'ETL pipelines and data integration',
        'Real-time analytics dashboards',
        'Business intelligence (BI) systems',
        'Data warehouse architecture',
        'Reporting and visualization',
      ],
    },
    technologies: {
      title: 'Data Technologies',
      items: [
        'PostgreSQL, MySQL, MongoDB',
        'Snowflake, BigQuery, Redshift',
        'Apache Airflow, Prefect',
        'dbt (data build tool)',
        'Tableau, Metabase, Grafana',
        'Python (Pandas, NumPy)',
      ],
    },
    deliverables: {
      title: 'What You Get',
      items: [
        'Clean, normalized data architecture',
        'Automated data pipelines',
        'Interactive dashboards',
        'Scheduled reports',
        'Data quality monitoring',
        'Documentation and training',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Data audit',
      subtitle: 'Assessment',
      description: 'We map your sources, name the quality problems, and write down the questions you need answered.',
    },
    {
      number: 2,
      title: 'Architecture design',
      subtitle: 'Planning',
      description: 'Schema, pipelines, and dashboard sketches lined up against those questions, not a vendor feature list.',
    },
    {
      number: 3,
      title: 'Implementation',
      subtitle: 'Build',
      description: 'Pipelines connected, databases in place, dashboards running on your own data.',
    },
    {
      number: 4,
      title: 'Tuning',
      subtitle: 'Ongoing',
      description: 'We watch what gets used, add metrics that earn their place, and drop the ones that do not.',
    },
  ];

  return (
    <>
      <StructuredData data={serviceSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Data systems that give you numbers you can trust"
          description="Pipelines underneath, dashboards on top, and reporting that takes minutes instead of half a day."
          image="/service-data.jpg"
          imageAlt="Overhead view of a team reviewing printed charts around a meeting table"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-6">
              The data problems we keep seeing
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Data scattered across tools</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Shopify, QuickBooks, a Google Sheet, and three files on someone&apos;s desktop. Nobody can agree on the number.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  What we do: pull it into one source of truth.
                </p>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Manual reporting</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Someone spends half a day each week copying numbers into a report.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  What we do: automate it with live dashboards.
                </p>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Questions that take too long</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  &quot;What is our customer acquisition cost?&quot; should take minutes. Right now it takes two days.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  What we do: build the view that answers it on the spot.
                </p>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Data nobody trusts</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Duplicate records, missing fields, three date formats. The numbers always ship with a caveat.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  What we do: clean it at the source so the mess does not return.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">
              Dashboards we can build
            </h2>
            <div className="space-y-4">
              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Sales & revenue</h3>
                <ul className="leading-relaxed text-[var(--ink-muted)] space-y-2">
                  <li className="ml-5 list-disc marker:text-secondary-600">Revenue trends, day, week, month</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Customer acquisition cost and lifetime value</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Sales broken down by product, region, or rep</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Conversion funnel, end to end</li>
                </ul>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Operations</h3>
                <ul className="leading-relaxed text-[var(--ink-muted)] space-y-2">
                  <li className="ml-5 list-disc marker:text-secondary-600">Inventory levels with reorder alerts</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Order fulfillment metrics</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Team capacity and productivity</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Cost per unit and margin tracking</li>
                </ul>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Marketing</h3>
                <ul className="leading-relaxed text-[var(--ink-muted)] space-y-2">
                  <li className="ml-5 list-disc marker:text-secondary-600">Campaign performance: ROAS, CPA, conversions</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Traffic sources and attribution</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Email engagement</li>
                  <li className="ml-5 list-disc marker:text-secondary-600">Customer cohort analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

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
                  You can start with one focused dashboard, then add pipelines and warehouse work when you are ready.
                </p>
                <p>
                  It can be one report or a full BI stack, depending on the questions you need answered.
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
