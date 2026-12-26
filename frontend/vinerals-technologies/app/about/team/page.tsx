'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';
import { TEAM_MEMBERS } from '@/content/team';

const CAPACITY = [
  {
    title: 'Food systems knowledge',
    body: 'We know traceability, nutrition platforms, and how processors and farms work day to day.',
  },
  {
    title: 'Research turned into software',
    body: 'We come from Bioresource Engineering at McGill, where we built sustainable digital infrastructure for food systems on research-funded projects, with partners across Canada, Europe, and Africa.',
  },
  {
    title: 'Data protection from the start',
    body: 'Impact assessments, storage architecture, and alignment with NDPA, DPA, and GDPR are part of the design.',
  },
  {
    title: 'Tools we use in production',
    body: 'Next.js, TypeScript, Python, Rust, and ML on Vercel, AWS, and Azure.',
  },
] as const;

const WORKING_WITH_US = [
  {
    title: 'One team from start to finish',
    body: 'The people named on this page stay on your project through handover.',
  },
  {
    title: 'You talk to who builds',
    body: 'There is no account manager. Your questions go to the person who can answer them.',
  },
  {
    title: 'Reachable after launch',
    body: 'You keep the docs and credentials, and you can still ask us for support once people start using the system.',
  },
] as const;

export default function TeamPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Three co-founders, and you work with them directly"
          description="One leads project direction, one leads software and AI, and one leads data protection. Book a consultation and talk to them."
          primaryCTA={{ label: 'Book a consultation', href: '/contact' }}
          secondaryCTA={{ label: 'Email us', href: 'mailto:contact@vineralstechnologies.com' }}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">Who does the work</motion.h2>
            <motion.div
              variants={staggerContainer}
              className="space-y-5 leading-relaxed text-[var(--ink-muted)]"
            >
              <motion.p variants={fadeInUp}>
                Vinerals Technologies is a Québec solidarity cooperative. We build custom software
                and practical AI for growing businesses. Our own background is deepest in food systems, and we
                can also take on work in healthcare, sustainability, and social enterprise.
              </motion.p>
              
              <motion.p variants={fadeInUp}>
                Below are the{' '}
                <strong className="text-[var(--ink)]">co-founders and worker members on the board</strong>
                . They do the work on your project and see it through. The cooperative can also have user and supporting members, with the same vote.
              </motion.p>
            </motion.div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg" id="team">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-10 md:mb-14">
              <h2 className="section-headline max-w-[18ch]">The co-founders</h2>
              <p className="lead-text mt-6 max-w-[44ch]">
                Read what each of us does, look up our LinkedIn profiles, then book a call.
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} className="space-y-8">
              {TEAM_MEMBERS.map((member) => (
                <motion.article
                  key={member.name}
                  variants={fadeInUp}
                  className="border border-gray-400/45 bg-[var(--paper)] p-8 md:flex md:gap-10 md:p-10"
                >
                  <div className="mb-6 flex-shrink-0 md:mb-0">
                    <div className="flex h-28 w-28 flex-col items-center justify-center border border-gray-400/50 bg-primary-900 text-[var(--cream)]">
                      <span className="font-display text-3xl">{member.initials}</span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-display text-3xl text-[var(--ink)]">{member.name}</h3>
                    <p className="mt-1 text-[0.95rem] text-secondary-600">
                      {member.role}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                      {member.expertise.map((skill) => (
                        <li
                          key={skill}
                          className="text-[0.95rem] text-[var(--ink-muted)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>

                    {member.languages && member.languages.length > 0 && (
                      <p className="mt-3 text-[0.95rem] text-[var(--ink-muted)]">
                        Speaks {member.languages.join(' and ')}
                      </p>
                    )}

                    <p className="mt-6 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">
                      {member.bio}
                    </p>

                    <aside className="mt-6">
                      <h4 className="font-body text-base font-semibold leading-normal tracking-normal text-[var(--ink)]">On your project</h4>
                      <p className="mt-2 max-w-[54ch] leading-relaxed text-[var(--ink)]">
                        {member.note}
                      </p>
                    </aside>

                    {(member.site ||
                      member.email ||
                      member.linkedin ||
                      member.github) && (
                      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                        {member.site && (
                          <a
                            href={member.site}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                          >
                            Site <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                          >
                            <Mail className="h-3.5 w-3.5" /> Email
                          </a>
                        )}
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                          >
                            <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                          </a>
                        )}
                        {member.github && (
                          <a
                            href={member.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                          >
                            <Github className="h-3.5 w-3.5" /> GitHub
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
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
              <h2 className="section-headline max-w-[14ch]">How we work with you</h2>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {WORKING_WITH_US.map((item) => (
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

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">What we bring</h2>
            </motion.div>
            <motion.div
              variants={staggerContainer}
              className="space-y-8 md:col-span-7 md:col-start-6"
            >
              {CAPACITY.map((item) => (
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

        <Section background="gray" paddingY="lg" id="talk">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">Talk to us</motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mb-10 max-w-[44ch] leading-relaxed text-[var(--ink-muted)]"
            >
              The first conversation has no fee. Tell us what you are trying to solve, and we will tell you whether custom software is the right move and which of us would lead it.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col items-start gap-4 sm:flex-row sm:items-center"
            >
              <Button href="/contact" size="lg" variant="primary">
                Book a consultation
              </Button>
              <a
                href="mailto:contact@vineralstechnologies.com?subject=Consultation%20with%20Vinerals%20Technologies"
                className="inline-flex max-w-full items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="min-w-0">contact@<wbr />vineralstechnologies.com</span>
              </a>
            </motion.div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg" id="join">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">Work with us</motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mb-10 max-w-[48ch] leading-relaxed text-[var(--ink-muted)]"
            >
              If you are a senior practitioner who wants fair wages, a vote in how the cooperative is run, and projects in our sectors, write to us.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="border border-gray-400/45 bg-[var(--cream-deep)] p-8 md:p-10"
            >
              <h3 className="mb-6 font-display text-2xl text-[var(--ink)]">What we look for</h3>
              <ul className="mb-8 space-y-3 text-[var(--ink-muted)]">
                {[
                  'Deep production experience in software, data, or food-systems delivery',
                  'A track record of systems that people use',
                  'Interest in mission-driven work and cooperative governance',
                  'Based in or willing to work with Montréal',
                  'Clear communication (English / French a plus)',
                ].map((line) => (
                  <li key={line} className="ml-5 list-disc pl-1 marker:text-secondary-600">
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="mailto:contact@vineralstechnologies.com?subject=Joining%20Vinerals"
                className="inline-flex max-w-full items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="min-w-0">contact@<wbr />vineralstechnologies.com</span>
              </Link>
            </motion.div>
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
