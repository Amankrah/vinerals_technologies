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

const DOORS = [
  {
    title: 'Funders and foundations',
    description:
      'Fund custom software for growing businesses, with patient capital and open books on how it is used.',
    href: '/partners/funders',
  },
  {
    title: 'Government',
    description:
      'A delivery partner for Québec and Canadian digital-economy and SME programmes, with reporting that fits your framework.',
    href: '/partners/government',
  },
  {
    title: 'Consortiums and networks',
    description:
      'A technical partner for systems that no single member could fund or staff alone.',
    href: '/partners/consortiums',
  },
] as const;

const WHY = [
  {
    title: 'Work that stays useful',
    body: 'Clients own the code and its documentation once it is paid for, so the software stays in use after the project closes.',
  },
  {
    title: 'Cooperative governance',
    body: 'We are a solidarity cooperative, so any surplus stays with workers and community instead of outside shareholders.',
  },
  {
    title: 'Measurable delivery',
    body: 'We agree milestones with you and report on the KPIs your programme already uses.',
  },
  {
    title: 'Sector focus',
    body: 'We build for healthcare, food systems, sustainability, and social enterprise.',
  },
] as const;

const PARTNERS_FAQS = [
  {
    question: 'Who are these pages for?',
    answer:
      'Funders and foundations, government agencies, and industry consortiums or networks. If you are a business looking for software, start with Services or Contact. This section is for institutional partners.',
  },
  {
    question: 'How is partnering with a cooperative different from a regular vendor?',
    answer:
      'Social impact is part of how we are governed: transparent books, democratic decisions, and surpluses that stay in the mission.',
  },
  {
    question: 'What reporting do partners get?',
    answer:
      'Project milestones, financial transparency, and impact metrics agreed up front: jobs, clients served, and programme-specific KPIs. We design reports to fit your evaluation frameworks.',
  },
  {
    question: 'How do we start?',
    answer:
      'Pick the path that matches your mandate, or email contact@vineralstechnologies.com with what you are trying to make happen.',
  },
];

export default function PartnersPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Partners', url: 'https://vineralstechnologies.com/partners' },
  ]);
  const faqSchema = createFAQSchema(PARTNERS_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Partners who fund software that lasts"
          description="We are a Québec solidarity cooperative. We build custom software for growing businesses, and we partner with funders, government, and consortiums whose mandates line up with that work."
          image="/partners-atelier.jpg"
          imageAlt="Hands reviewing printed charts and graphs on a wooden table"
          primaryCTA={{ label: 'Choose a path', href: '#doors' }}
          secondaryCTA={{ label: 'Contact us', href: '/contact/partner' }}
        />

        <Section background="gray" paddingY="lg" id="doors">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
              <motion.div variants={fadeInUp} className="md:col-span-7">
                <h2 className="section-headline max-w-[16ch]">Three kinds of partner</h2>
              </motion.div>
              <motion.p
                variants={fadeInUp}
                className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto"
              >
                Each page explains how we work with that kind of partner.
              </motion.p>
            </div>

            <motion.div
              variants={staggerContainer}
              className="border border-gray-400/45"
            >
              {DOORS.map((door, index) => (
                <motion.div key={door.href} variants={fadeInUp}>
                  <Link
                    href={door.href}
                    className={`group grid gap-4 p-6 transition-colors hover:bg-gray-100/60 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                      index > 0 ? 'border-t border-gray-400/40' : ''
                    }`}
                  >
                    <div className="md:col-span-4">
                      
                      <h3 className="font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors group-hover:text-primary-700 md:text-[1.65rem]">
                        {door.title}
                      </h3>
                    </div>
                    <p className="max-w-[42ch] leading-relaxed text-[var(--ink-muted)] md:col-span-8">
                      {door.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">Why partner with us</h2>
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

        <FaqAccordion
          title="Questions partners ask"
          description="Who this is for, how a cooperative partnership works, and how to start."
          faqs={PARTNERS_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
