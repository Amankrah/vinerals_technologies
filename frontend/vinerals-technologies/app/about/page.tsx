'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const PAGES = [
  {
    title: 'Mission and values',
    description:
      'Who we build for, what quality means here, and what we will not do to grow.',
    href: '/about/mission',
  },
  {
    title: 'Team',
    description:
      'The three co-founders on the board, and what each one leads: project direction, software and AI, and data protection.',
    href: '/about/team',
  },
  {
    title: 'The cooperative model',
    description:
      'How a solidarity cooperative is governed, where its surplus goes, and what that means for clients.',
    href: '/about/cooperative',
  },
] as const;

const FACTS = [
  {
    label: 'Structure',
    body: 'Solidarity cooperative (coopérative de solidarité). Worker, user, and supporting members. One vote each.',
  },
  {
    label: 'Work', body: 'Senior developers building systems around how you already work. You own the code once it is paid for.',
  },
  {
    label: 'Location',
    body: 'Montréal, Québec. We can work with clients across Canada and beyond. Remote work is normal for us.',
  },
  {
    label: 'Focus',
    body: 'Healthcare, food systems, sustainability, and social enterprise. SMEs and mission-driven organisations.',
  },
] as const;

const PRINCIPLES = [
  {
    title: 'Built around you',
    body: 'Senior developers shape each system around how you operate, rather than adapting a template or a rented platform.',
  },
  {
    title: 'Explained before it is built',
    body: 'Before any code is written, we explain what software and AI can and cannot do for you. Often our advice is not to build yet.',
  },
  {
    title: 'You own what we build for you',
    body: 'The code, credentials, and docs are yours once the work is paid for, so you can move to another team whenever you want.',
  },
  {
    title: 'One team from start to finish',
    body: 'You talk to the senior developer doing the work, without an account manager in between.',
  },
  {
    title: 'Terms you can plan around',
    body: 'We set no minimum price, and we can phase larger work into smaller commitments.',
  },
  {
    title: 'Part of the social economy',
    body: 'We are a solidarity cooperative ourselves, so we know how cooperatives and social enterprises are run.',
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="A Montréal software cooperative"
          description="Vinerals is a solidarity cooperative. We build custom software for small and mid-sized businesses, and you own the code once it is paid for."
          image="/about-vignette.jpg"
          imageAlt="Four colleagues reviewing a tablet and laptop around a wooden table"
          primaryCTA={{ label: 'Read on', href: '#who-we-are' }}
          secondaryCTA={{ label: 'Book a consultation', href: '/contact' }}
        />

        <Section background="gray" paddingY="lg" id="who-we-are">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Who we are</motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-5 leading-relaxed text-[var(--ink-muted)]"
            >
              <motion.p variants={fadeInUp}>
                Vinerals Technologies is a{' '}
                <strong className="text-[var(--ink)]">solidarity cooperative</strong>,
                owned by the people doing the work and the community we serve. We were founded in Montréal in 2026.
              </motion.p>
              <motion.p variants={fadeInUp}>
                Professional software is expensive to build. Growing businesses that cannot carry the cost often bend their operations around someone else&apos;s product, or hire juniors who are still learning. We started the cooperative to give them a third choice.
              </motion.p>
              
              <motion.p variants={fadeInUp}>
                We start by explaining what AI and software can and cannot do for you. Then we build in stages, sized to the budget you have.
              </motion.p>
              <motion.p variants={fadeInUp}>
                We build for organisations in healthcare, food systems, sustainability, and
                social enterprise. If building is the wrong move, we will say so.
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
            <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
              <motion.div variants={fadeInUp} className="md:col-span-7">
                <h2 className="section-headline max-w-[16ch]">More about us</h2>
              </motion.div>
              <motion.p
                variants={fadeInUp}
                className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto"
              >
                Our mission, our people, and the cooperative model each have a page of their own.
              </motion.p>
            </div>

            <motion.div
              variants={staggerContainer}
              className="border border-gray-400/45"
            >
              {PAGES.map((page, index) => (
                <motion.div key={page.href} variants={fadeInUp}>
                  <Link
                    href={page.href}
                    className={`group grid gap-4 p-6 transition-colors hover:bg-gray-100/60 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                      index > 0 ? 'border-t border-gray-400/40' : ''
                    }`}
                  >
                    <div className="md:col-span-4">
                      
                      <h3 className="font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors group-hover:text-primary-700 md:text-[1.65rem]">
                        {page.title}
                      </h3>
                    </div>
                    <p className="max-w-[42ch] leading-relaxed text-[var(--ink-muted)] md:col-span-8">
                      {page.description}
                    </p>
                  </Link>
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
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">At a glance</h2>
            </motion.div>
            <motion.dl
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {FACTS.map((fact) => (
                <motion.div
                  key={fact.label}
                  variants={fadeInUp}
                  className="grid grid-cols-[7rem_1fr] gap-x-6 border-b border-gray-400/35 pb-8 last:border-0 last:pb-0"
                >
                  <dt className="text-[0.95rem] text-secondary-600">
                    {fact.label}
                  </dt>
                  <dd className="leading-relaxed text-[var(--ink-muted)]">{fact.body}</dd>
                </motion.div>
              ))}
            </motion.dl>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-12 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4 md:sticky md:top-32 md:self-start">
              <h2 className="section-headline mb-4 max-w-[14ch]">How we work with clients</h2>
              
            </motion.div>

            <motion.ul
              variants={staggerContainer}
              className="space-y-10 md:col-span-7 md:col-start-6"
            >
              {PRINCIPLES.map((item) => (
                <motion.li
                  key={item.title}
                  variants={fadeInUp}
                >
                  <div>
                    <h3 className="mb-2 font-display text-xl leading-snug text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                      {item.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
