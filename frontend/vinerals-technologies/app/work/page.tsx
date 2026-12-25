'use client';

import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import { CAHIER_PROTOTYPE_URL, CAPABILITIES, PROCESS_STEPS } from '@/lib/constants';
import { projects } from '@/content/projects';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';
import { ArrowUpRight } from 'lucide-react';

const shippedProjects = projects.filter((p) => p.status !== 'in-development');
const inDevelopmentProjects = projects.filter((p) => p.status === 'in-development');

export default function WorkPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Seven research platforms, built at McGill"
          description="Our CTO, Emmanuel Amankrah Kwofie, built these at McGill’s SASEL Lab, with academic and industry partners across Canada, Europe, and Africa. They are earlier research work, not Vinerals client projects."
          primaryCTA={{ label: 'Book a consultation', href: '/contact' }}
          secondaryCTA={{ label: 'See the platforms', href: '#projects' }}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid items-start gap-x-10 gap-y-8 md:grid-cols-12"
          >
            <motion.div variants={fadeInUp} className="md:col-span-5">
              <h2 className="section-headline max-w-[16ch]">Where these platforms come from</h2>
            </motion.div>
            <motion.div variants={fadeInUp} className="md:col-span-6 md:col-start-7">
              <p className="mb-5 max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                <a
                  href="https://www.eakwofie.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                >
                  Emmanuel Amankrah Kwofie
                </a>{' '}
                is the founder and CTO of Vinerals Technologies. At{' '}
                <a
                  href="https://www.sasellab.com/technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                >
                  SASEL Lab, McGill University
                </a>
                , he designed and engineered the platforms below: research software for sustainable
                food systems, public finance, logistics, and environmental assessment.
              </p>
              <p className="mb-8 max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                The work sits inside partnerships with universities, research institutes, government
                ministries, and industry across Canada, Europe, and Africa.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem] text-[var(--ink-soft)]">
                <a
                  href="https://www.sasellab.com/technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                >
                  SASEL technologies
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.eakwofie.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                >
                  Founder portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </Section>

        <ProjectsGrid
          title="The platforms"
          description="Each card opens a short brief here, with a link to the full technology page at SASEL Lab."
          projects={shippedProjects}
        />

        {inDevelopmentProjects.length > 0 && (
          <Section background="gray" paddingY="lg" id="in-development">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
                <h2 className="section-headline mb-6">What we are building now</h2>
                <p className="lead-text">
                  Cahier is our first product, and it is not finished yet. You can{' '}
                  <a
                    href={CAHIER_PROTOTYPE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                  >
                    try the prototype
                  </a>
                  , which runs on a fictional cheese plant, and we are looking for our first
                  clients.
                </p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 border border-gray-400/45 bg-[var(--paper)]"
              >
                {inDevelopmentProjects.map((project) => {
                  const href = project.externalUrl || `/work/${project.slug}`;
                  const isInternal = href.startsWith('/');
                  const CardWrapper = ({ children }: { children: React.ReactNode }) =>
                    isInternal ? (
                      <Link href={href} className="group flex h-full flex-col p-8 md:p-10">
                        {children}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col p-8 md:p-10"
                      >
                        {children}
                      </a>
                    );

                  return (
                    <motion.div key={project.slug} variants={fadeInUp}>
                      <CardWrapper>
                        <div className="mb-4 flex flex-wrap items-center gap-3 text-[0.95rem] text-[var(--ink-soft)]">
                          <span className="border border-gray-400/60 px-2.5 py-1 text-secondary-600">
                            In development
                          </span>
                          <span>{project.year}</span>
                          {project.services?.[0] && <span>{project.services[0]}</span>}
                        </div>
                        <h3 className="mb-4 font-display text-3xl leading-tight text-[var(--ink)] transition-colors group-hover:text-primary-700 md:text-[2.1rem]">
                          {project.title}
                        </h3>
                        <p className="mb-6 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">
                          {project.description}
                        </p>
                        {project.tags && project.tags.length > 0 && (
                          <p className="mb-6 text-[0.95rem] text-[var(--ink-faint)]">
                            {project.tags.join(', ')}
                          </p>
                        )}
                        <div className="mt-auto inline-flex items-center gap-2 text-[0.95rem] text-primary-700">
                          <span className="underline decoration-[var(--ink-hairline)] underline-offset-4">Read the blueprint</span>
                        </div>
                      </CardWrapper>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </Section>
        )}

        <CapabilitiesSection capabilities={CAPABILITIES} />
        <ProcessSection
          title="How we work"
          description="Four steps from first conversation to handover. You see a working demo every two weeks."
          steps={PROCESS_STEPS}
        />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
