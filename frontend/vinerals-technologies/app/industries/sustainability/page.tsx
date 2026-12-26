'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import FaqAccordion from '@/components/sections/FaqAccordion';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const SUSTAINABILITY_FAQS = [
  {
    question: 'What is carbon footprint tracking and how does it work?',
    answer: 'Carbon footprint tracking measures greenhouse gas emissions from your operations, including direct emissions (Scope 1), energy use (Scope 2), and supply chain activities (Scope 3). We can build software that collects data from utility bills, fleet tracking, and suppliers, then calculates emissions with standard methods such as the GHG Protocol.',
  },
  {
    question: 'Can you help with ESG reporting for investors and stakeholders?',
    answer: 'Yes. We can build dashboards that track environmental, social, and governance metrics under frameworks such as GRI, SASB, and TCFD. They can produce investor reports, annual sustainability reports, and CDP disclosures, with a record of where each figure came from.',
  },
  {
    question: 'Do you work with small businesses or only large corporations?',
    answer: 'We can work with organizations of all sizes. We set no minimum price and can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.',
  },
  {
    question: 'How do circular economy platforms reduce waste?',
    answer: 'Circular economy platforms track material flows, identify reuse opportunities, connect waste streams to users who need those materials, and measure waste reduction impact. The aim is to keep materials in use, where they would otherwise be thrown away.',
  },
  {
    question: 'Can you integrate with renewable energy systems and IoT sensors?',
    answer: 'Yes. We can integrate with solar monitoring systems, smart meters, environmental sensors, and building management systems to track energy generation, consumption, emissions, and environmental conditions in real time.',
  },
];

export default function SustainabilityPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Industries', url: 'https://vineralstechnologies.com/industries' },
    { name: 'Sustainability & Cleantech', url: 'https://vineralstechnologies.com/industries/sustainability' },
  ]);
  const faqSchema = createFAQSchema(SUSTAINABILITY_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'What we can build',
      items: [
        'Carbon footprint tracking and reporting',
        'ESG (Environmental, Social, Governance) dashboards',
        'Circular economy and waste reduction platforms',
        'Environmental impact measurement',
        'Renewable energy monitoring',
        'Sustainability reporting automation',
      ],
    },
    technologies: {
      title: 'Technologies',
      items: [
        'IoT sensor integration (energy, waste, emissions)',
        'Geospatial data and mapping',
        'API integrations (utility data, emissions databases)',
        'Real-time monitoring dashboards',
        'Machine learning for predictions',
        'GHG Protocol and CDP reporting standards',
      ],
    },
    deliverables: {
      title: 'What you get',
      items: [
        'Automated data collection',
        'Real-time sustainability dashboards',
        'ESG reports for stakeholders',
        'Carbon accounting audit trail',
        'Public-facing impact pages',
        'Integration with existing systems',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Metrics and requirements',
      subtitle: 'Week 1',
      description: 'We list your main environmental metrics, data sources, and reporting requirements (GRI, CDP, TCFD, B Corp).',
    },
    {
      number: 2,
      title: 'Data architecture',
      subtitle: 'Weeks 2-3',
      description: 'We design how data will be collected, checked, and combined from your operations, your supply chain, and third parties.',
    },
    {
      number: 3,
      title: 'Dashboard development',
      subtitle: 'Weeks 4-8',
      description: 'We build real-time dashboards for your own teams, and reports for people outside the company.',
    },
    {
      number: 4,
      title: 'Keep improving',
      subtitle: 'Ongoing',
      description: 'Automated reports, anomaly detection, and goal tracking let you act on the numbers during the year, before the annual report.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Software to measure, reduce, and report your footprint"
          description="Carbon tracking, ESG reporting, and environmental impact measurement on a system that fits your business."
          image="/sector-sustainability.jpg"
          imageAlt="Worker in a hard hat installing a solar panel array"
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">
              The sustainability data problem
            </motion.h2>
            <div className="space-y-4 text-gray-700">
              <motion.p variants={fadeInUp} className="leading-relaxed">
                Organisations commit to net-zero targets, then struggle to measure their footprint. The data is spread across spreadsheets, utility bills, and supplier estimates, and the annual report takes months of manual work.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                Investors, customers, and regulators want ESG data they can check. The existing sustainability software is either too expensive ($50K-plus per year) or too generic to fit how your operations run.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                We can build a system around your operations, whether you are a manufacturer tracking Scope 1, 2 and 3 emissions, a real estate portfolio monitoring building energy, or a retailer measuring supply chain impact.
              </motion.p>
            </div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-5xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              Where sustainability software helps
            </motion.h2>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Carbon footprint tracking</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Automated carbon accounting across Scope 1, 2, and 3 emissions with energy data
                  imports, supplier emission factors, and calculations designed to follow the GHG Protocol.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: carbon accounting for a manufacturer
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">ESG reporting dashboards</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Centralized ESG data collection and reporting aligned with GRI, SASB, TCFD,
                  or B Corp standards for investors and stakeholders.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: ESG data in one place for a B Corp
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Circular economy platforms</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Material flow tracking, waste diversion measurement, product lifecycle
                  management, and reuse/recycling marketplaces.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: lifecycle tracking for refurbished electronics
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Renewable energy monitoring</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Real-time solar/wind production monitoring, energy storage optimization,
                  grid integration, and renewable energy credit (REC) tracking.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: monitoring for a community solar farm
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">
              Standards and frameworks we can build for
            </motion.h2>
            <motion.div variants={fadeInUp} className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Reporting standards</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                We can build systems aligned with:
              </p>
            </motion.div>
            <motion.ul variants={staggerContainer} className="space-y-3 text-gray-700">
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>GHG Protocol:</strong> Scope 1, 2, and 3 carbon accounting methodology</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>GRI Standards:</strong> Global Reporting Initiative sustainability reporting</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>CDP:</strong> Climate, water, and forests disclosure platform reporting</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>TCFD:</strong> Task Force on Climate-related Financial Disclosures</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>B Corp:</strong> B Impact Assessment tracking and evidence collection</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>SASB:</strong> Sustainability Accounting Standards Board materiality framework</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </Section>

        <ProcessSection steps={processSteps} />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">Engagement models</motion.h2>
            <motion.div variants={fadeInUp}>
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">No minimum price</div>
                <div className="text-gray-600">Scoped to what you need and what you can spend.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.
                </p>
                <p>
                  <strong>Sustainability projects we can take on.</strong> Carbon tracking dashboards, ESG reporting platforms, circular economy systems, and environmental compliance tools.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  Book a consultation. We reply within 24 hours, and the first conversation has no fee.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </Section>

        <FaqAccordion
          title="Common questions"
          description="Carbon tracking, ESG reports, circular economy, and energy data."
          faqs={SUSTAINABILITY_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
