'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import Button from '@/components/ui/Button';
import CTA from '@/components/sections/CTA';
import { SITE_CONFIG } from '@/lib/constants';
import { Mail, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

export default function GuidesPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Our guides are not ready yet"
          description="We are planning guides to scoping, building, and maintaining custom software and AI. Until then, our published notes cover much of the same ground."
        />

        {/* Coming Soon Content */}
        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-primary-800 font-semibold mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </Link>

            <motion.div variants={staggerContainer} className="mb-10">
              <motion.h2 variants={fadeInUp} className="section-headline mb-6">
                What the guides will cover
              </motion.h2>
              
            </motion.div>

            <motion.div variants={staggerContainer} >
              
              <motion.div variants={staggerContainer} className="space-y-4 text-gray-700">
                <motion.div variants={fadeInUp} className="flex items-start gap-3">
                  <span className="text-secondary-600 mt-1 text-xl">✓</span>
                  <div>
                    <strong>Project Planning Frameworks:</strong> Step-by-step processes for
                    scoping and planning custom software projects
                  </div>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex items-start gap-3">
                  <span className="text-secondary-600 mt-1 text-xl">✓</span>
                  <div>
                    <strong>AI Implementation Roadmaps:</strong> Practical guides for identifying
                    AI opportunities and implementing solutions
                  </div>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex items-start gap-3">
                  <span className="text-secondary-600 mt-1 text-xl">✓</span>
                  <div>
                    <strong>Technology Selection Criteria:</strong> How to choose the right tech
                    stack for your organization&apos;s needs
                  </div>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex items-start gap-3">
                  <span className="text-secondary-600 mt-1 text-xl">✓</span>
                  <div>
                    <strong>Maintenance Best Practices:</strong> Strategies for keeping your software
                    running smoothly after launch
                  </div>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex items-start gap-3">
                  <span className="text-secondary-600 mt-1 text-xl">✓</span>
                  <div>
                    <strong>Vendor Selection Guides:</strong> Questions to ask and red flags to watch
                    for when choosing a development partner
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </Section>

        {/* Get Help Now */}
        <Section background="gray" paddingY="md">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="mb-3 font-display text-3xl leading-tight text-[var(--ink)]">
              Need help now?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-700 mb-6">
              You can ask us about your project directly. The first conversation has no fee.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-700 text-white font-medium hover:bg-primary-800 transition-colors"
              >
                Book a consultation
              </Link>
            </motion.div>
          </motion.div>
        </Section>

        {/* There is no mailing list, so this is an ordinary email. */}
        <Section background="primary" paddingY="md">
          <div className="max-w-3xl">
            <h2 className="mb-4 font-display text-3xl text-white md:text-4xl">
              Read this in the meantime
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-primary-100">
              Our published notes cover cost, scoping, AI, and choosing a developer. If you want a
              guide on something else, email us and say what you are stuck on.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="/resources" size="lg" variant="accent">
                Read the notes
              </Button>
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('A guide I would like to read')}`}
                className="inline-flex items-center gap-2 py-3 text-white underline underline-offset-4 hover:text-secondary-200"
              >
                <Mail className="h-5 w-5" aria-hidden />
                Email us a topic
              </a>
            </div>
          </div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
