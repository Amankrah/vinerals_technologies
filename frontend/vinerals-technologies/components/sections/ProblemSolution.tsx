'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Section from '@/components/ui/Section';
import { StatCard } from '@/components/ui/Card';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';
import { useLocale } from '@/hooks/useLocale';
import { COPY } from '@/content/copy';

/**
 * ProblemSolution — feature spread. Left column lists three barriers
 * as numbered manuscript notes. Right column gives the cooperative's
 * response, set as a pulled-aside answer. Stats appear below as a
 * three-column dateline of oversized italic numerals.
 */
const ProblemSolution = () => {
  const { problem } = COPY[useLocale()];

  return (
    <Section background="white" paddingY="lg">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="mb-4">
          <span className="eyebrow">
            <span>
              <span lang="fr">Le dossier</span>{' '}· {problem.eyebrow}
            </span>
          </span>
        </motion.div>

        <motion.h2
          variants={fadeInUp}
          className="section-headline max-w-[20ch] mb-8 md:mb-12"
        >
          {problem.title}
        </motion.h2>

        <div className="grid md:grid-cols-12 gap-x-10 gap-y-10 md:gap-y-14 mb-16 md:mb-24 items-start">
          {/* Barriers — left column, 7/12. md:pt-6 keeps the eyebrow roughly aligned with the panel's eyebrow without opening a void. */}
          <motion.div variants={fadeInUp} className="md:col-span-7 md:pt-4 lg:pt-6">
            <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-secondary-600 mb-6 flex items-center gap-3">
              <span className="w-7 h-px bg-secondary-500" />
              <span lang="fr">Trois obstacles</span>
            </div>

            <h3 className="font-display text-3xl md:text-4xl text-[var(--ink)] mb-8 md:mb-10 leading-tight">
              {problem.barriersTitle}
            </h3>

            <ol className="space-y-8 md:space-y-10">
              {problem.barriers.map((b, i) => (
                <li key={b.title} className="grid grid-cols-[3rem_1fr] gap-x-6">
                  <span className="numeral text-3xl pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="font-display text-xl text-[var(--ink)] mb-2 leading-snug">
                      {b.title}
                    </h4>
                    <p className="text-[var(--ink-muted)] leading-relaxed max-w-[52ch]">
                      {b.body}
                    </p>
                    {b.link && (
                      <Link
                        href={b.link.href}
                        className="mt-2 inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                      >
                        {b.link.label}
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Response — right column, 5/12, pulled aside on cream-deep panel */}
          <motion.aside
            variants={fadeInUp}
            className="md:col-span-5 bg-[var(--cream-deep)] p-8 md:p-10 border border-gray-400/40 relative grain"
          >
            <div className="above-grain">
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary-700 mb-6 flex items-center gap-3">
                <span className="w-7 h-px bg-primary-700" />
                <span lang="fr">La réponse</span>
              </div>

              <h3 className="font-display text-3xl md:text-4xl text-[var(--ink)] mb-8 leading-tight">
                {problem.responsesTitle}
              </h3>

              <div className="space-y-8">
                {problem.responses.map((r) => (
                  <div key={r.title}>
                    <h4 className="font-display italic text-xl text-primary-700 mb-2 leading-snug">
                      {r.title}
                    </h4>
                    <p className="text-[var(--ink-muted)] leading-relaxed">
                      {r.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>

        <hr className="rule mb-10 md:mb-16" />

        {/* Stats row */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-14"
        >
          {problem.stats.map((stat, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <StatCard
                value={stat.value}
                label={stat.label}
                description={stat.description}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default ProblemSolution;
