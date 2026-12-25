'use client';

import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import IndustryHero from '@/components/sections/IndustryHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { Wheat, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const FOOD_SYSTEMS_FAQS = [
  {
    question: 'What is supply chain traceability and why is it important?',
    answer: 'Supply chain traceability allows you to track food products from farm to table, recording every step of production, processing, and distribution. This is critical for food safety, regulatory compliance, consumer transparency, and quickly responding to contamination incidents or recalls.',
  },
  {
    question: 'Can your software help with food safety compliance?',
    answer: 'Yes. We build systems that help you meet Canadian Food Inspection Agency (CFIA) requirements, HACCP protocols, and provincial food safety regulations. Our tools automate compliance documentation, temperature monitoring, and audit trail generation.',
  },
  {
    question: 'Do you work with small farms or only large food processors?',
    answer: 'We work with food system organizations of all sizes - from individual farms and farmer cooperatives to food processors and distributors. Funding can sometimes cover part of a qualifying build. It depends on your organisation, the project, and which programmes are open at the time. We tell you within a week whether one realistically fits, or that none does.',
  },
  {
    question: 'Can you integrate with IoT sensors for temperature and humidity monitoring?',
    answer: 'Absolutely. We integrate with IoT sensors to provide real-time monitoring of storage conditions, automated alerts for out-of-range readings, and compliance documentation for food safety audits. This is especially important for cold chain management.',
  },
  {
    question: 'How do you support sustainable agriculture practices?',
    answer: 'Our technology helps sustainable agriculture by enabling precise resource tracking, reducing food waste through better inventory management, supporting local food networks through direct farm-to-consumer platforms, and providing data for sustainability reporting and certifications.',
  },
];

export default function FoodSystemsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Industries', url: 'https://vineralstechnologies.com/industries' },
    { name: 'Food & Agriculture', url: 'https://vineralstechnologies.com/industries/food-systems' },
  ]);
  const faqSchema = createFAQSchema(FOOD_SYSTEMS_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'Food Systems Solutions',
      items: [
        'Supply chain traceability platforms',
        'Farm management systems',
        'Nutrition and recipe platforms',
        'Food safety compliance tools',
        'Inventory and ordering systems',
        'Farmer marketplace platforms',
      ],
    },
    technologies: {
      title: 'AgTech & FoodTech Stack',
      items: [
        'IoT sensor integration (temperature, humidity)',
        'Blockchain for traceability (optional)',
        'GIS mapping and geospatial data',
        'Mobile-first for field work',
        'Barcode/QR code scanning',
        'API integrations (distributors, retailers)',
      ],
    },
    deliverables: {
      title: 'What You Get',
      items: [
        'Real-time tracking dashboards',
        'Mobile apps for field use',
        'Compliance reporting',
        'Data export for audits',
        'Farmer/supplier training',
        'Integration with existing systems',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Supply Chain Mapping',
      subtitle: 'Week 1-2',
      description: 'We map your current supply chain, from farm to fork, identifying data gaps and traceability requirements.',
    },
    {
      number: 2,
      title: 'System Design',
      subtitle: 'Week 3',
      description: 'Design data models for crops, batches, suppliers, and logistics that match your operational reality.',
    },
    {
      number: 3,
      title: 'Field Testing',
      subtitle: 'Weeks 4-6',
      description: 'Pilot with a subset of farmers or suppliers to validate usability in real-world conditions.',
    },
    {
      number: 4,
      title: 'Scale & Support',
      subtitle: 'Ongoing',
      description: 'Roll out to full network with ongoing support for farmers, distributors, and end customers.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main className="pt-16">
        <IndustryHero
          badge="Food & Agriculture Technology"
          title="Farm-to-fork visibility, for everyone in the chain."
          description="Supply chain transparency, traceability, and the tools that let small producers stand on the same ground as the industrial players."
          icon={<Wheat className="w-16 h-16" />}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">
              The food systems problem
            </motion.h2>
            <div className="space-y-4 text-gray-700">
              <motion.p variants={fadeInUp} className="leading-relaxed">
                The food industry still runs on spreadsheets, phone calls, and paper invoices. When a
                food safety issue lands, tracing products back to the source can take days or weeks.
                Small farmers lack the systems to compete with industrial agriculture on either price
                or trust.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                We’re building the software to fix that. Our team has worked with organic farms,
                food hubs, community kitchens, and sustainable distributors. Seasonality, perishability,
                and the moving parts of an agricultural supply chain aren’t edge cases for us, they’re
                the work.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                <strong>Technology should help small-scale food producers thrive.</strong> Not just
                make big agribusiness a little more efficient.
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
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8 text-center">
              Where food systems software helps
            </motion.h2>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Supply Chain Traceability</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Track products from farm to consumer with batch codes, origin data, handling
                  records, and recall management for food safety compliance.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: batch tracing for a regional vegetable cooperative
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Farm Management Software</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Crop planning, planting schedules, harvest tracking, labor management, and
                  field-level data collection for small to mid-size farms.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: shared planning for a multi-farm CSA
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Farmer Marketplace Platforms</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Online ordering for wholesale buyers, direct-to-consumer sales, payment
                  processing, and logistics coordination for local food networks.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: online ordering for a regional food hub
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Nutrition & Recipe Platforms</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Recipe databases, nutritional analysis, meal planning, allergen tracking,
                  and ingredient sourcing for food producers and institutions.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: nutrition tracking for school cafeterias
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
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">
              Food Safety & Compliance
            </motion.h2>
            <motion.div variants={fadeInUp} className="bg-accent-100 border-l-4 border-accent-600 rounded-lg p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-2">Built for HACCP, GAP, and Organic Certification</h3>
              <p className="text-sm text-gray-700">
                We understand food safety standards and certification requirements. Our systems help you:
              </p>
            </motion.div>
            <motion.ul variants={staggerContainer} className="space-y-3 text-gray-700">
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>HACCP Compliance:</strong> Critical control points tracking, temperature logs, corrective actions</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Organic Certification:</strong> Input tracking, buffer zone management, audit trail documentation</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>GAP (Good Agricultural Practices):</strong> Worker hygiene, water testing, harvest protocols</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Recall Management:</strong> Rapid product location, batch isolation, customer notification</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Allergen Tracking:</strong> Ingredient sourcing, cross-contamination risk, labeling compliance</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </Section>

        <ProcessSection steps={processSteps} />

        {/* Supply Chain Blueprint callout */}
        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mx-auto max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="eyebrow">In development</span>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="border border-[var(--ink-hairline)]/45 bg-[var(--cream)] p-8 md:p-12"
            >
              <div className="mb-4 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
                Cahier · Vinerals ateliers
              </div>
              <h3 className="mb-6 font-display text-3xl leading-tight text-[var(--ink)] md:text-[2.25rem]">
                Cahier, the supply chain record book for Canadian SMEs.
              </h3>
              <p className="mb-4 leading-relaxed text-[var(--ink-muted)]">
                For growing food-system SMEs, especially the ones whose buyers, inspectors, or
                export customers are starting to ask sharper questions. One place to write down
                what you buy, make, and ship, so a retailer&rsquo;s questionnaire, a CFIA trace
                request, or an FSMA 204 batch record all come out of the same records. Rollout
                designed to fit funding programmes such as ESSOR Component 1C and Fonds
                Écoleader. We confirm what is open before you plan around it.
              </p>
              <p className="mb-8 leading-relaxed text-[var(--ink-muted)]">
                Still in development. Early access is open now for processors, co-ops,
                and agri-food producers with a buyer or inspector deadline on the calendar.
              </p>
              <Link
                href="/blueprints/cahier"
                className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary-700 transition-colors hover:text-secondary-600"
              >
                <span className="squiggle">Meet Cahier</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </Section>

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">Engagement models</motion.h2>
            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-8 shadow-md">
              <div className="mb-6">
                <div className="text-2xl font-bold text-primary-900 mb-2">Subsidised tracks available</div>
                <div className="text-gray-600">Mission-aligned funding for food systems work.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We run several tracks depending on your stage and eligibility. Government programmes and impact funding can cover part of qualifying food systems builds.
                </p>
                <p>
                  <strong>The food systems projects we see most often.</strong> Traceability systems, farm management platforms, regional marketplaces, and supply chain coordination tools. Built for the realities of food producers, not for a generic SaaS pitch.
                </p>
                <p className="text-sm text-gray-600 pt-4 border-t border-gray-200">
                  Cooperatives, non-profits, and small family farms get extra eligibility consideration. Book a consultation and we&apos;ll tell you within a week if a programme fits.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
