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

const WHY = [
  {
    title: 'Shared cost, shared system',
    body: 'Members get a full platform without each paying for one. Architecture and ownership are designed for the network.',
  },
  {
    title: 'One technical partner',
    body: 'Senior engineering across discovery, build, and handover, with clear docs and credentials. The consortium owns the system once it is paid for.',
  },
  {
    title: 'Cooperative alignment',
    body: 'Transparent books and mission-first incentives match how associations and federations already work.',
  },
] as const;

const MODELS = [
  {
    title: 'Shared platform',
    body: 'One system for the network: membership tools, data layers, member portals, scoped so every participant benefits.',
  },
  {
    title: 'Member programme',
    body: 'Delivery for members under a consortium agreement: preferred terms, shared playbooks, collective learning.',
  },
  {
    title: 'Sector initiative',
    body: 'Joint builds for healthcare, food systems, cleantech, or social-economy priorities, funded and governed by the consortium.',
  },
] as const;

const FIT = [
  'Industry associations and sector alliances',
  'Innovation clusters and research networks needing implementation capacity',
  'Cooperative federations and social-economy networks',
  'Consortiums planning shared digital infrastructure for members',
] as const;

const CONSORTIUMS_FAQS = [
  {
    question: 'What kinds of networks do you partner with?',
    answer:
      'Industry associations, innovation clusters, cooperative federations, research networks, and sector alliances, especially where members need shared platforms or delivery no single SME could fund alone.',
  },
  {
    question: 'How do members benefit?',
    answer:
      'Shared infrastructure, clearer ownership, and access to senior engineering under consortium terms, plus playbooks and learning that stay with the network.',
  },
  {
    question: 'Can you join research or innovation projects?',
    answer:
      'Yes. We contribute implementation capacity and a food systems research background, and can join work in healthcare, sustainability, and social enterprise, alongside academic or industry partners.',
  },
  {
    question: 'How do you handle knowledge sharing?',
    answer:
      'Open by default within the partnership: working groups, documentation, and reusable patterns. What we learn stays available to the network.',
  },
  {
    question: 'How do we start?',
    answer:
      'Bring a mandate, a member need, or a shared-platform brief. Email contact@vineralstechnologies.com and we will map fit to a shared platform, member programme, or sector initiative.',
  },
];

export default function ConsortiumsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Partners', url: 'https://vineralstechnologies.com/partners' },
    { name: 'Consortiums', url: 'https://vineralstechnologies.com/partners/consortiums' },
  ]);
  const faqSchema = createFAQSchema(CONSORTIUMS_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Shared platforms for associations and networks"
          description="We can build systems that no single member could fund or staff alone, and the network owns them once they are paid for."
          image="/consortiums-atelier.jpg"
          imageAlt="Colleagues reviewing a laptop and printed documents at a meeting table"
          primaryCTA={{ label: 'See engagement models', href: '#models' }}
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
              <h2 className="section-headline max-w-[14ch]">What a network gets</h2>
            </motion.div>
            <motion.ul
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {WHY.map((item) => (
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

        <Section background="white" paddingY="lg" id="models">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Ways to structure the work</motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-8 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
            >
              {MODELS.map((item) => (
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
                Start a consortium conversation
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
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Who we are looking for</motion.h2>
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
          title="Questions networks ask"
          description="Who we partner with, member benefit, research, and how to start."
          faqs={CONSORTIUMS_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
