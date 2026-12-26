'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const WALLS = [
  {
    title: 'Knowledge',
    body: 'AI is everywhere. What actually fits your business is a much shorter list. Without a technical adviser who has nothing to sell you, it is hard to know what belongs on it.',
  },
  {
    title: 'Cost',
    body: 'Good custom software is expensive. Agencies are not overcharging, because that is what the work takes. Most growing businesses do not have that budget.',
  },
  {
    title: 'Expertise',
    body: 'Senior developers work at funded startups and enterprise shops. SMEs end up with juniors who are still learning, or offshore teams who never quite get the context.',
  },
] as const;

const VALUES = [
  {
    title: 'Quality first',
    body: 'Senior developers shape each system around how you work, rather than adapting a template or a rented platform.',
  },
  {
    title: 'Transparency',
    body: 'We explain trade-offs in plain language and charge no hidden fees. You own what we build for you once it is paid for.',
  },
  {
    title: 'Advice before revenue',
    body: 'We tell you what we think even when it costs us the work, and we walk away from bad fits.',
  },
  {
    title: 'Always learning',
    body: 'We refine the process between projects and bring better tools to the next one.',
  },
  {
    title: 'Results you can see',
    body: 'Success is time saved, costs cut, and communities better served. If we do not expect a project to do any of that, we say so before you sign.',
  },
  {
    title: 'Part of the social economy',
    body: 'As a solidarity cooperative we prioritise mission-driven clients and contribute back to the ecosystem that supports us.',
  },
] as const;

const GOALS = [
  {
    value: '50+',
    title: 'SMEs with their own software',
    body: 'Small and mid-sized businesses running software we built for them by 2027.',
  },
  
  {
    value: '10+',
    title: 'Quality jobs',
    body: 'Well-paid technology roles inside Montréal’s social economy by 2027.',
  },
  {
    value: '20+',
    title: 'Mission-driven projects',
    body: 'Completed projects by 2027, across healthcare, food systems, sustainability, and social enterprise.',
  },
] as const;

const MEASURES = [
  {
    title: 'Client impact',
    body: 'Time saved, costs cut, revenue lifted, communities better served by the software we shipped.',
  },
  {
    title: 'Reach',
    body: 'How many SMEs and mission-driven organisations have software that they own.',
  },
  {
    title: 'Terms that fit',
    body: 'Whether projects were phased to fit the budget the client had.',
  },
  {
    title: 'Worker wellbeing',
    body: 'Fair wages, sustainable workload, room to learn, and a say in decisions.',
  },
  {
    title: 'Ecosystem contribution',
    body: 'Partnerships with other co-ops, support for local social economy work, knowledge passed forward.',
  },
] as const;

export default function MissionPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Senior software development, within reach of smaller businesses"
          description="We phase projects to fit the budget you have, tell you when not to build, and hand over code that you own once it is paid for."
          image="/mission-atelier.jpg"
          imageAlt="Developer working at a desktop computer with code on screen"
          primaryCTA={{ label: 'Our values', href: '#core-values' }}
          secondaryCTA={{ label: 'Book a consultation', href: '/contact' }}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Why we do this</motion.h2>
            <motion.div
              variants={fadeInUp}
              className="border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
            >
              <p className="mb-6 font-display text-xl leading-relaxed text-[var(--ink)] md:text-[1.35rem]">
                We exist to put senior engineering in reach of small and
                mid-sized businesses across Canada, with particular weight in Québec&apos;s social
                economy.
              </p>
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                Good software takes skilled people, sound architecture, security, and testing. Juniors and templates do not deliver the same thing.
              </p>
              
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                As a solidarity cooperative, we phase projects so that a growing business can afford them, without lowering the quality or underpaying the people doing the work.
              </p>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Before any code is written, we help you understand what is possible with AI and software. For many businesses, that matters more than the budget.
              </p>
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
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">What we want to make possible</motion.h2>
            <motion.p
              variants={fadeInUp}
              className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]"
            >
              We want a community clinic to have a patient portal as good as the hospital network’s, a family farm to have the traceability that agribusiness takes for granted, and a non-profit to have an impact tool built around its mandate. In each case, they own the code once it is paid for.
            </motion.p>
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
              <h2 className="section-headline max-w-[14ch]">What gets in the way</h2>
              <p className="lead-text mt-6 max-w-[32ch]">
                Many small businesses do well with software they subscribe to. When one does need its own, three things tend to stop it.
              </p>
            </motion.div>
            <motion.ul
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {WALLS.map((wall) => (
                <motion.li
                  key={wall.title}
                  variants={fadeInUp}
                  className="border-b border-gray-400/35 pb-8 last:border-0 last:pb-0"
                >
                  <div>
                    <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{wall.title}</h3>
                    <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                      {wall.body}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mt-14 max-w-3xl border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10"
          >
            <motion.h3
              variants={fadeInUp}
              className="mb-4 font-display text-2xl text-[var(--ink)]"
            >
              Why this is not a discount
            </motion.h3>
            <motion.p
              variants={fadeInUp}
              className="mb-6 leading-relaxed text-[var(--ink-muted)]"
            >
              Established Montréal shops do excellent work at mid-market rates. Offshore trades
              quality and context for a lower invoice. A subscription is often the better buy, and we
              say so when it is. When you do need something built, we keep the quality and change the
              terms, by phasing the work.
            </motion.p>
            <motion.blockquote variants={fadeInUp} className="pullquote">
              The organisations that need custom software the most can afford it the least.
            </motion.blockquote>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg" id="core-values">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-10 max-w-3xl md:mb-14">
              <h2 className="section-headline">Our values</h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="border border-gray-400/45"
            >
              {VALUES.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  className={`grid gap-3 p-[min(1.5rem,7.5vw)] md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                    index > 0 ? 'border-t border-gray-400/40' : ''
                  }`}
                >
                  <h3 className="font-display text-xl text-[var(--ink)] md:col-span-4">
                    {value.title}
                  </h3>
                  <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)] md:col-span-7">
                    {value.body}
                  </p>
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
              <h2 className="section-headline max-w-[16ch]">Our targets for 2027</h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid gap-x-10 gap-y-12 border-t border-gray-400/40 pt-10 md:grid-cols-2"
            >
              {GOALS.map((goal) => (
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
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">How we measure our work</h2>
            </motion.div>
            <motion.ul
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {MEASURES.map((item) => (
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

        <CTA />
      </main>
      <Footer />
    </>
  );
}
