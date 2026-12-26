'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';
import Link from 'next/link';

const PRINCIPLES = [
  {
    n: '1',
    title: 'Voluntary & open membership',
    body: 'Anyone who can use our services and accepts membership responsibilities can join. We do not discriminate.',
  },
  {
    n: '2',
    title: 'Democratic member control',
    body: 'One member, one vote. Major decisions are made collectively through democratic processes.',
  },
  {
    n: '3',
    title: 'Member economic participation',
    body: 'Members contribute equitably and control capital democratically. Surpluses are reinvested or distributed fairly.',
  },
  {
    n: '4',
    title: 'Autonomy & independence',
    body: 'Self-governed by members. No external investors control our direction or take profits out of the mission.',
  },
  {
    n: '5',
    title: 'Education, training & information',
    body: 'We invest in member development and educate the public about the cooperative model.',
  },
  {
    n: '6',
    title: 'Cooperation among cooperatives',
    body: 'We work with other co-ops, share resources, and strengthen the cooperative movement.',
  },
  {
    n: '7',
    title: 'Concern for community',
    body: 'Sustainable community development through member-approved policies, including flexible terms for non-profits and social enterprises.',
  },
] as const;

const WHY_STRUCTURE = [
  {
    title: 'It binds us to the mission',
    body: 'A corporation answers to shareholders. A cooperative answers to its members and its purpose. We reinvest in quality and capacity instead of paying outside owners.',
  },
  {
    title: 'It protects the people doing the work',
    body: 'Good software costs what it costs. We phase the work to fit your budget, without cutting wages or quality.',
  },
  {
    title: 'Workers own it',
    body: 'The people writing the code help decide how the company is run. That means clearer decisions, stronger work, and workloads that do not burn out the team shipping your project.',
  },
  {
    title: 'It lets us think long term',
    body: 'No investors demanding a quick exit. We focus on client relationships that last and operations we can sustain.',
  },
] as const;

const CLIENT_BENEFITS = [
  {
    title: 'The same standards, on terms you can plan around',
    body: 'You get the senior standards you would expect from an established Montréal shop, and we phase the work to fit your budget.',
  },
  {
    title: 'Explained before it is built',
    body: 'We walk you through what AI and software can and cannot do before anyone writes a line. A mistake you avoid is money saved.',
  },
  {
    title: 'Aligned incentives',
    body: 'We succeed when your system works. We do not profit from running up hours or stretching scope.',
  },
  {
    title: 'One team from start to finish',
    body: 'Worker ownership gives the people on your project a reason to see it through.',
  },
  {
    title: 'You own what we build for you',
    body: 'Once the work is paid for, the code, credentials, and docs are yours. Tools we already had are licensed to you as part of your system.',
  },
] as const;

const GOVERNANCE = [
  {
    title: 'General Assembly',
    body: 'Members meet quarterly to review the books, approve big decisions, and elect the board. One member, one vote.',
  },
  {
    title: 'Board of Directors',
    body: 'Elected by the members. Three co-founders, all worker members, sit on it today. They provide strategic oversight and keep us honest about the mission.',
  },
  {
    title: 'Day-to-day operations',
    body: 'Worker members decide by consensus when we can, by vote when we must. Technical calls live with the people closest to the work.',
  },
  {
    title: 'Surplus distribution',
    body: 'After reserves and reinvestment, surpluses follow hours worked (patronage), not capital invested. A portion goes to community development.',
  },
] as const;

const ECOSYSTEM = [
  {
    name: 'Conseil québécois de la coopération et de la mutualité (CQCM)',
    body: 'Québec’s cooperative network: support, advocacy, and connections.',
    href: 'https://www.coopquebec.coop/',
  },
  {
    name: "Chantier de l'économie sociale",
    body: 'Network promoting and supporting Québec’s social economy enterprises.',
    href: 'https://chantier.qc.ca/',
  },
  {
    name: 'PME MTL',
    body: 'Montréal’s network supporting SME and social economy development.',
    href: 'https://pmemtl.com/',
  },
  {
    name: "RISQ (Réseau d'investissement social du Québec)",
    body: 'Social finance network providing patient capital to social enterprises.',
    href: 'https://risq.qc.ca/',
  },
] as const;

export default function CooperativePage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="How ownership changes the work"
          description="We are a Québec solidarity cooperative, owned by our workers and community. No outside investor is waiting for us to sell."
          image="/cooperative-atelier.jpg"
          imageAlt="Five people in a meeting around a conference table with notes and a laptop"
          primaryCTA={{ label: 'How it shows up', href: '#in-the-work' }}
          secondaryCTA={{ label: 'Book a consultation', href: '/contact' }}
        />

        <Section background="gray" paddingY="lg" id="in-the-work">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">What it means for clients</h2>
              <p className="lead-text mt-6 max-w-[32ch]">
                The structure changes who you talk to, what you own, and who sets the timeline.
              </p>
            </motion.div>
            <motion.ul
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {CLIENT_BENEFITS.map((item) => (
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

        <Section background="white" paddingY="lg" id="what-is-cooperative">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">What a solidarity cooperative is</motion.h2>
            <motion.div
              variants={fadeInUp}
              className="border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
            >
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                A solidarity cooperative (<em>coopérative de solidarité</em>) is a Québec business
                structure with three kinds of member:
              </p>
              <ul className="mb-6 space-y-3 text-[var(--ink-muted)]">
                <li className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  <span>
                    <strong className="text-[var(--ink)]">Worker members.</strong> The people
                    doing the work, including the{' '}
                    <Link
                      href="/about/team"
                      className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                    >
                      co-founders on our board
                    </Link>
                    .
                  </span>
                </li>
                <li className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  <span>
                    <strong className="text-[var(--ink)]">User members.</strong> Clients who choose
                    to join (optional).
                  </span>
                </li>
                <li className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  <span>
                    <strong className="text-[var(--ink)]">Supporting members.</strong> Community
                    stakeholders who believe in the mission.
                  </span>
                </li>
              </ul>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Surpluses go back into the
                mission, to worker members, or to a community fund. There are no external shareholders to pay.
              </p>
              <blockquote className="pullquote mt-8">
                Each member has one vote, whatever they put in.
              </blockquote>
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
            <motion.div variants={fadeInUp} className="mb-10 max-w-3xl md:mb-14">
              <h2 className="section-headline mb-4">The seven cooperative principles</h2>
              <p className="lead-text max-w-[48ch]">
                Cooperatives worldwide share seven principles from the International Cooperative
                Alliance. Here is what each looks like in our work.
              </p>
            </motion.div>

            <motion.ol
              variants={staggerContainer}
              className="border border-gray-400/45 bg-[var(--paper)]"
            >
              {PRINCIPLES.map((p, index) => (
                <motion.li
                  key={p.n}
                  variants={fadeInUp}
                  className={`grid gap-3 p-6 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                    index > 0 ? 'border-t border-gray-400/40' : ''
                  }`}
                >
                  <span aria-hidden className="numeral text-xl md:col-span-1">{p.n}</span>
                  <h3 className="font-display text-xl text-[var(--ink)] md:col-span-4">
                    {p.title}
                  </h3>
                  <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)] md:col-span-7">
                    {p.body}
                  </p>
                </motion.li>
              ))}
            </motion.ol>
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
              <h2 className="section-headline max-w-[12ch]">Why we chose this structure</h2>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {WHY_STRUCTURE.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  className="border-b border-gray-400/35 pb-8 last:border-0 last:pb-0"
                >
                  <div>
                    <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                    <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                      {item.body}
                    </p>
                  </div>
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
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">How we are governed</motion.h2>
            <motion.div
              variants={fadeInUp}
              className="border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
            >
              <p className="mb-8 leading-relaxed text-[var(--ink-muted)]">
                Members vote on the big decisions, and the people closest to the work make the daily ones.
              </p>
              <dl className="space-y-8">
                {GOVERNANCE.map((item) => (
                  <div key={item.title}>
                    <dt className="font-display text-xl text-[var(--ink)]">{item.title}</dt>
                    <dd className="mt-2 leading-relaxed text-[var(--ink-muted)]">{item.body}</dd>
                  </div>
                ))}
              </dl>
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
            <motion.div variants={fadeInUp} className="mb-10 max-w-3xl md:mb-14">
              <h2 className="section-headline mb-4">Québec&apos;s social economy</h2>
              <p className="lead-text max-w-[48ch]">
                More than 11,000 enterprises that take social and environmental goals as seriously
                as the P&amp;L. Organisations that support cooperatives and social enterprises in Québec:
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="border border-gray-400/45"
            >
              {ECOSYSTEM.map((org, index) => (
                <motion.a
                  key={org.href}
                  variants={fadeInUp}
                  href={org.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group grid gap-3 p-6 transition-colors hover:bg-gray-100/60 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                    index > 0 ? 'border-t border-gray-400/40' : ''
                  }`}
                >
                  <h3 className="font-display text-xl text-[var(--ink)] transition-colors group-hover:text-primary-700 md:col-span-5">
                    {org.name}
                  </h3>
                  <p className="max-w-[40ch] leading-relaxed text-[var(--ink-muted)] md:col-span-5">
                    {org.body}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 md:col-span-2 md:justify-end">
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
