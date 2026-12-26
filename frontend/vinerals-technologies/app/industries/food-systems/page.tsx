'use client';

import Link from 'next/link';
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

const FOOD_SYSTEMS_FAQS = [
  {
    question: 'What is supply chain traceability and why is it important?',
    answer: 'Supply chain traceability allows you to track food products from farm to table, recording every step of production, processing, and distribution. It helps you meet food safety rules, answer buyers’ questions, and find the affected lots quickly when there is a contamination or a recall.',
  },
  {
    question: 'Can your software help with food safety compliance?',
    answer: 'Yes. We can build systems that help you meet Canadian Food Inspection Agency (CFIA) requirements, HACCP protocols, and provincial food safety regulations. That can include automating compliance documents, temperature monitoring, and audit trails.',
  },
  {
    question: 'Do you work with small farms or only large food processors?',
    answer: 'We can work with food system organizations of all sizes, from individual farms and farmer cooperatives to food processors and distributors. We set no minimum price and can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.',
  },
  {
    question: 'Can you integrate with IoT sensors for temperature and humidity monitoring?',
    answer: 'Yes. We can connect sensors that track storage conditions in real time, send an alert when a reading goes out of range, and keep the records for food safety audits. It is most useful for cold storage and refrigerated transport.',
  },
  {
    question: 'How do you support sustainable agriculture practices?',
    answer: 'We can build software that tracks water, energy, and inputs, cuts food waste through better inventory management, lets farms sell directly to consumers, and collects the data that sustainability reports and certifications ask for.',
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
      title: 'What we can build',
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
      title: 'Technologies',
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
      title: 'What you get',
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
      title: 'Supply chain mapping',
      subtitle: 'Week 1-2',
      description: 'We map your current supply chain from farm to fork, and note where data is missing and what you need to trace.',
    },
    {
      number: 2,
      title: 'System design',
      subtitle: 'Week 3',
      description: 'We design data models for crops, batches, suppliers, and logistics that match how you work.',
    },
    {
      number: 3,
      title: 'Field testing',
      subtitle: 'Weeks 4-6',
      description: 'We run a pilot with some of your farmers or suppliers to see whether the software is usable in the field.',
    },
    {
      number: 4,
      title: 'Rollout and support',
      subtitle: 'Ongoing',
      description: 'We roll the system out to the full network and support the farmers, distributors, and customers who use it.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Food and agriculture software, from farm to fork"
          description="Traceability and supply chain tools that small producers can use as well as large ones."
          image="/sector-food.jpg"
          imageAlt="Food production line with filling equipment and a posted process diagram"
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
                Our team built food systems platforms at McGill’s SASEL Lab, and one of our founders
                ran a food-processing business in Ghana.
                We design for seasonality, perishability, and the moving parts of an agricultural supply chain.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                We think technology should help small food producers as much as it helps large agribusiness.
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
              Where food systems software helps
            </motion.h2>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Supply chain traceability</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Track products from farm to consumer with batch codes, origin data, handling
                  records, and recall management for food safety compliance.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: batch tracing for a regional vegetable cooperative
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Farm management software</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Crop planning, planting schedules, harvest tracking, labor management, and
                  field-level data collection for small to mid-size farms.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: shared planning for a multi-farm CSA
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Farmer marketplace platforms</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Online ordering for wholesale buyers, direct-to-consumer sales, payment
                  processing, and logistics coordination for local food networks.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: online ordering for a regional food hub
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Nutrition and recipe platforms</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Recipe databases, nutritional analysis, meal planning, allergen tracking,
                  and ingredient sourcing for food producers and institutions.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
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
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">
              Food safety and compliance
            </motion.h2>
            <motion.div variants={fadeInUp} className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">HACCP, GAP, and organic certification</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Systems we build can help you with:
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
            className="max-w-4xl"
          >
            <motion.div
              variants={fadeInUp}
              className="border border-gray-400/45 bg-[var(--cream)] p-8 md:p-12"
            >
              
              <h3 className="mb-6 font-display text-3xl leading-tight text-[var(--ink)] md:text-[2.25rem]">
                Cahier, our product for food processors
              </h3>
              <p className="mb-4 leading-relaxed text-[var(--ink-muted)]">
                For processors who sell across borders or provinces without a trade-compliance team. One
                map of your suppliers, lots, products, and customers, checked against tariff,
                market, and rule changes, with FSMA 204 and SFCR records you can export.
              </p>
              <p className="mb-8 leading-relaxed text-[var(--ink-muted)]">
                Still in development. You can try the prototype, which runs on a fictional cheese
                plant, and we are looking for our first clients.
              </p>
              <Link
                href="/blueprints/cahier"
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
              >
                <span className="underline decoration-[var(--ink-hairline)] underline-offset-4">See what Cahier does</span>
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
                  <strong>Food systems projects we can take on.</strong> Traceability systems, farm management platforms, regional marketplaces, and supply chain coordination tools. We scope each one with the producers who will use it.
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
          description="Traceability, food safety, sensors, and smaller farms."
          faqs={FOOD_SYSTEMS_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
