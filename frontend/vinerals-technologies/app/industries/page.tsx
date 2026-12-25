'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import CTA from '@/components/sections/CTA';
import IndustryHero from '@/components/sections/IndustryHero';
import IndustriesGrid from '@/components/sections/IndustriesGrid';
import FaqAccordion from '@/components/sections/FaqAccordion';
import StructuredData, {
  createFAQSchema,
  createBreadcrumbSchema,
} from '@/components/shared/StructuredData';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const INDUSTRIES_FAQS = [
  {
    question: 'Why does industry expertise matter for software development?',
    answer:
      'Every sector has its own rules, workflows, and edge cases, and software that ignores them misses the point. We map yours before we write code, so the system solves the problem you actually have. Food systems is where our founders’ own background is deepest.',
  },
  {
    question: 'Do you only work with the industries listed on this site?',
    answer:
      'We specialise in healthcare, food systems, sustainability, and non-profits, but we also work with other mission-driven organisations. If your sector has heavy compliance, complex workflows, or social impact goals, the same approach usually carries over. Talk to us about your specifics.',
  },
  {
    question: 'Can you handle industry-specific compliance and regulations?',
    answer:
      'We design to the requirements that apply to you and document how, rather than leaving it to the week before an audit. That can mean health privacy law, HACCP and food safety, environmental reporting, or grant reporting. Your own legal or compliance adviser confirms the final position.',
  },
  {
    question: 'What makes your team qualified for these industries?',
    answer:
      'Our founders come from food systems and sustainability research. One built food systems platforms at McGill’s SASEL Lab, one ran a food-processing business in Ghana, and one leads data protection and compliance. In sectors where we have less background, such as healthcare, we start by learning your rules and workflows from the people who live with them.',
  },
  {
    question: 'Are there subsidised tracks for industry-specific projects?',
    answer:
      'Not at the moment. We set no minimum price and can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.',
  },
];

const CROSS_SECTOR = [
  {
    title: 'Compliance & security',
    body: 'Privacy law, food safety, and environmental reporting: the requirements that apply to you, designed for from the start.',
  },
  {
    title: 'Data integration',
    body: 'EMRs, ERPs, IoT sensors, supply-chain APIs, and the environmental databases nobody else wants to touch.',
  },
  {
    title: 'Mobile & field work',
    body: 'Offline-first apps for clinicians, field technicians, and any team that doesn’t live at a desk.',
  },
] as const;

export default function IndustriesPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Industries', url: 'https://vineralstechnologies.com/industries' },
  ]);
  const faqSchema = createFAQSchema(INDUSTRIES_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <IndustryHero
          badge="Industries We Serve"
          title="Software shaped to your sector."
          highlightedWord="sector."
          description="We learn your regulations, the shape of your data, and the workflows your team actually runs. Then we make software by hand for that reality."
          image="/sector-nonprofits.jpg"
          imageAlt="Hands gathered around a wooden table in a cooperative meeting"
          primaryCTA={{ label: 'Find your sector', href: '#industries-grid' }}
          secondaryCTA={{ label: 'See our work', href: '/work' }}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-8 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <span className="eyebrow mb-6 block">Pourquoi</span>
              <h2 className="section-headline max-w-[14ch]">
                Why your sector <em>matters.</em>
              </h2>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              className="space-y-5 md:col-span-7 md:col-start-6"
            >
              <motion.p
                variants={fadeInUp}
                className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]"
              >
                A generic shop treats every project the same. They learn your
                industry on your dime, make assumptions that don’t fit, and hand
                over software that misses the point.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]"
              >
                We start with the vocabulary, the regulations, and the edge cases,
                learned from the people who work with them. Food systems is
                where our founders’ own background is deepest.
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="max-w-[52ch] font-display text-xl italic leading-snug text-[var(--ink)]"
              >
                Less ramp-up. Fewer revisions. Software that solves the problem
                you face every day.
              </motion.p>
            </motion.div>
          </motion.div>
        </Section>

        <IndustriesGrid
          eyebrow="Le catalogue"
          title={
            <>
              Four sectors.
              <br />
              <em>Open a file.</em>
            </>
          }
          description="Each dossier covers what we build for that sector, with its regulations, data shapes, and constraints."
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-12 max-w-3xl md:mb-14">
              <span className="eyebrow mb-6 block">Muscles transversaux</span>
              <h2 className="section-headline mb-4">
                The cross-sector <em>muscles.</em>
              </h2>
              <p className="lead-text max-w-[46ch]">
                Capabilities that travel with us from one sector to the next.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 border border-gray-400/45 md:grid-cols-3"
            >
              {CROSS_SECTOR.map((item, index) => (
                <motion.article
                  key={item.title}
                  variants={fadeInUp}
                  className={`bg-[var(--paper)] p-8 md:p-10 ${
                    index < CROSS_SECTOR.length - 1
                      ? 'border-b border-gray-400/45 md:border-b-0 md:border-r'
                      : ''
                  }`}
                >
                  <span className="numeral mb-5 block text-2xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.body}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <FaqAccordion
          title="Questions you’re probably already asking."
          description="The ones that come up when someone is weighing whether sector fit matters."
          faqs={INDUSTRIES_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
