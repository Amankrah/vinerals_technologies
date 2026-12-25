'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import Section from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

// This page describes the product shown in the prototype. Keep the two in step.

const modules = [
  {
    name: 'Traceability map',
    title: 'See your whole chain, lot by lot.',
    body: 'Every supplier, lot, site, carrier, and customer on one map, built from your ERP and supplier documents. When a recall hits, you find the affected lots and customers and export the FSMA 204 or SFCR records.',
  },
  {
    name: 'Market access',
    title: 'Know where you can sell and source.',
    body: 'For each product: which markets are open, which need one change first, and what each route costs. For each input: qualified suppliers by country, with their CUSMA, CPTPP, CETA, or MFN rate.',
  },
  {
    name: 'Risk management',
    title: 'Act before the risk reaches you.',
    body: 'An exposure score by supplier, route, input, and market, and what drives it. Test a tariff on your own volumes, and follow a playbook when a threshold is crossed.',
  },
  {
    name: 'Compliance watch',
    title: 'Get only the rules that apply to you.',
    body: 'Federal, provincial, US, and export-market changes, matched to your products and routes. Each one says what it touches, by when, and what to do.',
  },
];

const details = {
  whatWeOffer: {
    title: 'Who It Is For',
    items: [
      'You process food in Canada and sell across borders or provinces',
      'You have no dedicated trade-compliance team',
      'One person owns sourcing, recalls, export paperwork, and tariffs',
      'Your records live in Sage, NetSuite, Dynamics, or spreadsheets',
    ],
  },
  technologies: {
    title: 'What It Works From',
    items: [
      'Your company profile, which is enough for compliance watch and market access',
      'Your ERP, or a guided spreadsheet import, which turns on traceability and risk',
      'Supplier documents, certificates, and audits',
      'Regulator and trade sources such as CFIA, CBSA, the FDA, and USTR',
    ],
  },
  deliverables: {
    title: 'How It Behaves',
    items: [
      'Every alert links to its source',
      'A person reviews high-impact changes first',
      'English and French, built in',
      'It informs your decisions. It does not replace legal advice',
    ],
  },
};

const setupSteps = [
  {
    number: 1,
    title: 'Company profile',
    subtitle: 'What you make',
    description:
      'Tell Cahier what you make, where you make it, and where you sell. Compliance watch and market access start from this alone.',
  },
  {
    number: 2,
    title: 'Connect',
    subtitle: 'ERP or spreadsheet',
    description:
      'Connect Sage, NetSuite, or Dynamics, or import a spreadsheet. This turns on traceability and risk.',
  },
  {
    number: 3,
    title: 'Your map',
    subtitle: 'Built for you',
    description:
      'Suppliers, inputs, lots, products, and customers, linked together on one map of your business.',
  },
  {
    number: 4,
    title: 'Each morning',
    subtitle: 'One view',
    description:
      'Changes are checked against your map every night. You open one view that shows what needs you and what can wait.',
  },
];

const faqs = [
  {
    question: 'Who is Cahier for?',
    answer:
      'Canadian food processors who buy or sell across provinces or borders. Mostly that means mid-sized companies, roughly 100 to 500 employees, and smaller ones that export. They are large enough to carry real compliance exposure, and usually too small to staff a trade-compliance office.',
  },
  {
    question: 'Can I use Cahier today?',
    answer:
      'You can use the prototype today, without an account. It runs on Fromagerie Granval, a fictional cheese plant in Drummondville, with scripted data. The product itself is still in development, and we are looking for our first clients.',
  },
  {
    question: 'What will it cost?',
    answer:
      'Cahier will be one annual subscription, sized to your company and the modules you use, plus a one-time onboarding fee to connect your ERP and supplier data. We do not publish prices while the product is in development. Ask us about both in the first conversation, which has no fee.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'Compliance watch and market access are designed to be useful in your first week, because they need only your company profile. Traceability and risk come later, once your ERP is connected or a spreadsheet is imported. We have no client setups to point to yet, so we will tell you what looks realistic for your systems.',
  },
  {
    question: 'We already use an ERP or QuickBooks. Do we throw that out?',
    answer:
      'No. Cahier reads from the tools you already run. The prototype shows connections for Sage, NetSuite, and Dynamics. If yours is not on the list, the guided spreadsheet import is the way in. Tell us what you use, because it helps us decide what to build next.',
  },
  {
    question: 'Do we own the software, as with your custom projects?',
    answer:
      'No. Cahier is a subscription, so we run and maintain the software. In our custom projects, you own the code. Before you connect anything, ask us how your data will be stored, used, and shared.',
  },
  {
    question: 'Rules keep getting delayed. Is this still urgent?',
    answer:
      'Some of it is not, and we would rather say so. FDA enforcement of FSMA 204 lot records is set for July 2028. But Safe Food for Canadians traceability already applies, meeting it does not satisfy the US rule, and large US buyers are asking for lot records ahead of the deadline. Cahier shows each change with its date, so you can see what can wait.',
  },
  {
    question: 'Does it replace our broker or lawyer?',
    answer:
      'No. Cahier tells you what changed, what it touches, and where the rule is written, so you ask them better questions. It does not give legal advice.',
  },
];

export default function CahierBlueprintPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <ServiceHero
          badge="Cahier · Supply Chain Intelligence · In Development"
          title="Cahier."
          highlightedWord="Cahier."
          description="An eagle’s eye view of your supply chain, for Canadian food processors. See where every input comes from, where every product can go, and what changed overnight."
          image="/work-supply-chain.jpg"
          imageAlt="Wooden packing table with a paper shipping notebook, clipboard, and laptop in a food warehouse loading bay"
          primaryCTA={{ label: 'Try the prototype', href: CAHIER_PROTOTYPE_URL }}
          secondaryCTA={{ label: 'Join early access', href: '/contact?topic=cahier' }}
        />

        <Section background="white" paddingY="sm">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl border border-[var(--ink-hairline)]/45 bg-[var(--cream)] p-6 md:p-8"
          >
            <div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
              Status
            </div>
            <p className="font-display text-lg leading-relaxed text-[var(--ink)] md:text-xl">
              Cahier is in development, and we are looking for our first clients. The{' '}
              <a
                href={CAHIER_PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
              >
                prototype
              </a>{' '}
              is open to anyone, without an account. It is a demonstration: the cheese plant is
              fictional, its figures are scripted, and the system connections are simulated.
            </p>
          </motion.div>
        </Section>

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mx-auto max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="eyebrow">Why this exists</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              Your supply chain
              <br />
              <em>has outgrown your spreadsheets.</em>
            </motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-6 leading-relaxed text-[var(--ink-muted)]"
            >
              <motion.p variants={fadeInUp}>
                <strong className="text-[var(--ink)]">It is too big to see end to end.</strong>{' '}
                Suppliers, lots, and customers sit across your ERP, inboxes, and spreadsheets.
                When a bought ingredient is recalled, you need the affected lots fast.
              </motion.p>
              <motion.p variants={fadeInUp}>
                <strong className="text-[var(--ink)]">Risk arrives with the invoice.</strong> A
                tariff or a closed border changes your costs before anyone has worked out which
                products it touches.
              </motion.p>
              <motion.p variants={fadeInUp}>
                <strong className="text-[var(--ink)]">Rules change faster than you can read.</strong>{' '}
                In a growing business, the person reading them often runs sourcing, recalls, and
                export paperwork as well.
              </motion.p>
            </motion.div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
              <span className="eyebrow mb-6 block">Four modules, one map</span>
              <h2 className="section-headline mb-6">What Cahier does.</h2>
              <p className="lead-text">
                All four work from the same map of your business, so one change is checked against
                everything at once.
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} className="grid gap-x-10 gap-y-10 md:grid-cols-2">
              {modules.map((item) => (
                <motion.div
                  key={item.name}
                  variants={fadeInUp}
                  className="border-t border-[var(--ink-hairline)]/45 pt-6"
                >
                  <div className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-secondary-500">
                    {item.name}
                  </div>
                  <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <ServiceDetails {...details} />

        <ProcessSection
          title="How setup works"
          description="Start with your company profile and add your systems when you are ready."
          steps={setupSteps}
        />

        <FaqAccordion
          title="Questions we hear early."
          description="Price, setup, data, and what is real today."
          faqs={faqs}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mx-auto max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="eyebrow">Start here</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              Try it first.
              <br />
              <em>Then tell us what is missing.</em>
            </motion.h2>
            <motion.p variants={fadeInUp} className="leading-relaxed text-[var(--ink-muted)]">
              Open the prototype and look for the question that cost you the most time last month.
              If Cahier would have helped, talk to us about being one of the first clients. If
              something simpler would do, we will say so.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col gap-4 pt-8 sm:flex-row">
              <Button
                href={CAHIER_PROTOTYPE_URL}
                size="lg"
                variant="primary"
                icon={<ArrowUpRight className="h-5 w-5" />}
              >
                Try the prototype
              </Button>
              <Button href="/contact?topic=cahier" size="lg" variant="secondary">
                Join early access
              </Button>
            </motion.div>
          </motion.div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
