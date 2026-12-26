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

const THESIS = [
  {
    title: 'The problem',
    body: 'Growing businesses often face quotes they cannot justify, or settle for thin builds that become expensive to maintain.',
  },
  {
    title: 'The work',
    body: 'Senior developers build software that the client owns once it is paid for, and advise against building when that is the better choice.',
  },
  {
    title: 'What your money does',
    body: 'Patient capital, grants, and programme funding let us serve more clients at the same quality. Surpluses stay in the cooperative.',
  },
] as const;

const MODEL = [
  {
    title: 'Client work comes first',
    body: 'The cooperative is built to run on client work. Partner capital adds capacity and lets us take on projects that qualify.',
  },
  {
    title: 'Partner funding would open a subsidised track',
    body: 'We have no subsidised track running today. Partner funding is what would open one for clinics, co-ops, climate startups, and charities.',
  },
  {
    title: 'Transparent use of funds',
    body: 'Engineering capacity, delivery, and cooperative infrastructure, with milestones and reporting agreed before money moves.',
  },
] as const;

const TARGETS = [
  {
    value: '50+',
    title: 'SMEs with their own software',
    body: 'Target by 2027: growing businesses running software that they own. This is a goal, and we make no claim of past results.',
  },
  
  {
    value: '10+',
    title: 'Quality jobs',
    body: 'Target: well-paid roles inside Montréal’s social economy by 2027.',
  },
  
] as const;

const IDEAL = [
  'Foundations focused on digital inclusion, social innovation, or sector capacity',
  'Patient / solidarity capital comfortable with cooperative governance',
  'Programme funders who need credible technical delivery partners',
  'Sector funders in healthcare, food systems, sustainability, or social enterprise',
] as const;

const FUNDERS_FAQS = [
  {
    question: 'Are you raising venture capital?',
    answer:
      'No. We seek patient capital, grants, and programme partnerships that fit a solidarity cooperative. We are not looking for equity investors who need an exit.',
  },
  {
    question: 'Which programmes do you work with?',
    answer:
      'We look for programmes that fit custom software for SMEs, including health, innovation, cleantech, agtech, and social-enterprise streams (for example CIHR, ISED, NRC IRAP, MAPAQ, Community Futures, foundations). Fit depends on the project. We do not claim a blanket list of active awards.',
  },
  {
    question: 'How do you measure impact?',
    answer:
      'Agreed KPIs per engagement: delivery milestones, clients served, jobs supported, and qualitative outcomes. Reports match your evaluation framework.',
  },
  {
    question: 'How do we engage?',
    answer:
      'Project grants, multi-year capacity support, or co-funded client programmes. Email contact@vineralstechnologies.com with your mandate and constraints.',
  },
];

export default function FundersPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Partners', url: 'https://vineralstechnologies.com/partners' },
    { name: 'Funders', url: 'https://vineralstechnologies.com/partners/funders' },
  ]);
  const faqSchema = createFAQSchema(FUNDERS_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Patient capital for a software cooperative"
          description="Back a Montréal solidarity cooperative that builds custom software for Québec SMEs, with transparent books and reporting agreed up front."
          image="/partners-atelier.jpg"
          imageAlt="Hands reviewing printed charts and graphs on a wooden table"
          primaryCTA={{ label: 'Why fund this work', href: '#thesis' }}
          secondaryCTA={{ label: 'Contact us', href: '/contact/partner' }}
        />

        <Section background="gray" paddingY="lg" id="thesis">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Why fund this work</h2>
            </motion.div>
            <motion.ul
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {THESIS.map((item) => (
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

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">How the money works</motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-8 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
            >
              {MODEL.map((item) => (
                <motion.div key={item.title} variants={fadeInUp}>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-10 md:mb-14">
              <h2 className="section-headline max-w-[18ch]">Our targets</h2>
              <p className="lead-text mt-6 max-w-[42ch]">
                These are goals, and we have not reached them yet. We are a solidarity cooperative with one vote per member, and our books are open to partners.
              </p>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              className="grid gap-x-10 gap-y-12 border-t border-gray-400/40 pt-10 md:grid-cols-2"
            >
              {TARGETS.map((goal) => (
                <motion.div key={goal.title} variants={fadeInUp}>
                  <div className="mb-3 font-display text-4xl leading-none text-primary-700 md:text-5xl">
                    {goal.value}
                  </div>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{goal.title}</h3>
                  <p className="max-w-[40ch] leading-relaxed text-[var(--ink-muted)]">
                    {goal.body}
                  </p>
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
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Who we are looking for</motion.h2>
            <motion.ul variants={staggerContainer} className="mb-10 space-y-4">
              {IDEAL.map((line) => (
                <motion.li
                  key={line}
                  variants={fadeInUp}
                  className="ml-5 list-disc pl-1 marker:text-secondary-600 leading-relaxed text-[var(--ink-muted)]"
                >
                  <span>{line}</span>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div variants={fadeInUp}>
              <Link
                href="/contact/partner"
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                Start a funding conversation
              </Link>
            </motion.div>
          </motion.div>
        </Section>

        <FaqAccordion
          title="Questions funders ask"
          description="Venture capital, programmes, measurement, and how to start."
          faqs={FUNDERS_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
