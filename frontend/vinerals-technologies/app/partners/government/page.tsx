'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import FaqAccordion from '@/components/sections/FaqAccordion';
import StructuredData, {
  createFAQSchema,
  createBreadcrumbSchema,
} from '@/components/shared/StructuredData';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const ALIGNMENT = [
  {
    title: 'SME competitiveness',
    body: 'Custom software and practical AI that growing businesses can ship and run, with systems shaped around how they already work.',
  },
  {
    title: 'Quality employment',
    body: 'Well-paid engineering roles inside Montréal’s social economy, with cooperative governance and transparent books.',
  },
  {
    title: 'Digital adoption',
    body: 'Clients get the documentation, a handover, and ownership of the code once it is paid for. We measure adoption by systems in use.',
  },
  {
    title: 'Sector priorities',
    body: 'We build for healthcare, food systems, sustainability, and social enterprise.',
  },
] as const;

const ASK = [
  {
    title: 'Approved implementation partner',
    body: 'List us for grant recipients who need credible technical delivery with clear milestones, and who own the IP once it is paid for.',
  },
  {
    title: 'Social procurement pathways',
    body: 'Engage a Québec solidarity cooperative under social-procurement and cooperative vendor programmes where they apply.',
  },
  {
    title: 'Referral & programme fit',
    body: 'Point qualifying SMEs our way when your mandate needs senior delivery with reporting that fits your evaluation framework.',
  },
] as const;

const FIT = [
  'Federal, provincial, and municipal agencies with digital-economy or SME mandates',
  'Programme officers who need a delivery partner for software that ships',
  'Social procurement and cooperative vendor pathways',
  'Sector initiatives in health, food systems, cleantech, or social enterprise',
] as const;

const GOVERNMENT_FAQS = [
  {
    question: 'How do you support digital-economy and SME mandates?',
    answer:
      'We build custom software that SMEs own once it is paid for and can keep running, which supports both competitiveness and digital adoption.',
  },
  {
    question: 'Why partner with a solidarity cooperative?',
    answer:
      'Impact sits in governance: transparent books, democratic decision-making, surpluses to mission and workers. You get senior delivery with incentives that match social-economy and social-procurement goals.',
  },
  {
    question: 'Can agencies procure from you?',
    answer:
      'Yes. As a Québec-registered solidarity cooperative we pursue social procurement, cooperative vendor status, and standard technology contracts where eligible at the federal, provincial, and municipal levels.',
  },
  {
    question: 'What reporting do you provide?',
    answer:
      'Milestones, financial transparency, and KPIs agreed up front: clients served, jobs supported, and programme-specific outcomes. Reports are designed to fit your evaluation framework.',
  },
  {
    question: 'How should programmes refer SMEs?',
    answer:
      'List us as an approved implementation partner for grant recipients, refer businesses that need senior delivery, or include us in social-procurement directories. Start with contact@vineralstechnologies.com.',
  },
];

export default function GovernmentPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Partners', url: 'https://vineralstechnologies.com/partners' },
    { name: 'Government', url: 'https://vineralstechnologies.com/partners/government' },
  ]);
  const faqSchema = createFAQSchema(GOVERNMENT_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Software delivery for public mandates"
          description="We can deliver software for Québec and Canadian digital-economy and SME programmes, with reporting that fits your framework. The client owns the code once it is paid for."
          image="/government-atelier.jpg"
          imageAlt="Professionals seated along a conference table during a meeting"
          primaryCTA={{ label: 'Ways to work together', href: '#ask' }}
          secondaryCTA={{ label: 'Contact us', href: '/contact/partner' }}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Where our work fits public mandates</h2>
            </motion.div>
            <motion.ul
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {ALIGNMENT.map((item) => (
                <motion.li
                  key={item.title}
                  variants={fadeInUp}
                >
                  <div>
                    <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                    <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                      {item.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg" id="ask">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-4">Three ways to work together</motion.h2>
            <motion.p variants={fadeInUp} className="lead-text mb-10 max-w-[48ch]">
              We would like to be the delivery partner when your programme needs software built.
            </motion.p>
            <motion.div
              variants={staggerContainer}
              className="space-y-8 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
            >
              {ASK.map((item) => (
                <motion.div key={item.title} variants={fadeInUp}>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className="mt-10">
              <Link
                href="/contact/partner"
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                Start a government conversation
              </Link>
            </motion.div>
          </motion.div>
        </Section>

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Who this page is for</motion.h2>
            <motion.ul variants={staggerContainer} className="space-y-4">
              {FIT.map((line) => (
                <motion.li
                  key={line}
                  variants={fadeInUp}
                  className="ml-5 list-disc pl-1 marker:text-secondary-600 leading-relaxed text-[var(--ink-muted)]"
                >
                  <span>{line}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </Section>

        <FaqAccordion
          title="Questions agencies ask"
          description="Mandates, procurement, reporting, and how to refer SMEs."
          faqs={GOVERNMENT_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
