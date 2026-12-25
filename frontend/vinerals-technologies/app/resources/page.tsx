'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import { RESOURCES_SLATE, type ArticleCluster } from '@/content/resources-slate';
import { getPublishedArticles } from '@/content/articles';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';


const publishedStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const CLUSTER_ORDER: ArticleCluster[] = [
  'Decisions',
  'Owning your code',
  'Using AI',
  'Sector',
  'Working together',
];

export default function ResourcesPage() {
  const published = getPublishedArticles();
  const planned = [...RESOURCES_SLATE]
    .filter((a) => a.status === 'planned')
    .sort((a, b) => a.priority - b.priority);

  const byCluster = CLUSTER_ORDER.map((cluster) => ({
    cluster,
    articles: RESOURCES_SLATE.filter((a) => a.cluster === cluster).sort(
      (a, b) => a.priority - b.priority
    ),
  })).filter((g) => g.articles.length > 0);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Notes on buying and building software"
          description="For SMEs and social enterprises deciding what to build, what it costs, who owns it, and where AI helps."
          image="/resources-atelier.jpg"
          imageAlt="Notebook, pen, and laptop on a wooden workshop desk"
          primaryCTA={{
            label: published.length ? 'Read the latest' : 'See planned notes',
            href: published.length ? '#published' : '#slate',
          }}
          secondaryCTA={{ label: 'Book a consultation', href: '/contact' }}
        />

        {published.length > 0 && (
          <Section background="gray" paddingY="lg" id="published">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={publishedStagger}
            >
              <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
                <motion.div variants={fadeInUp} className="md:col-span-7">
                  <h2 className="section-headline max-w-[14ch]">Published notes</h2>
                </motion.div>
                <motion.p
                  variants={fadeInUp}
                  className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto"
                >
                  Everything we have published so far.
                </motion.p>
              </div>

              <motion.div
                variants={publishedStagger}
                className="grid gap-0 border border-gray-400/45 md:grid-cols-2"
              >
                {published.map((article, index) => {
                  const isRight = index % 2 === 1;

                  return (
                  <motion.div key={article.slug} variants={fadeInUp}>
                    <Link
                      href={`/resources/${article.slug}`}
                      className={`group flex h-full flex-col bg-[var(--paper)] transition-colors hover:bg-[var(--cream)] ${
                        !isRight ? 'md:border-r md:border-gray-400/45' : ''
                      } ${
                        index < published.length - 1
                          ? 'border-b border-gray-400/45'
                          : ''
                      }`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--cream-deep)]">
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          priority={index < 10}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 md:p-8">
                        <span className="text-[0.95rem] text-secondary-600">
                          {article.category}
                        </span>
                        <h3 className="mt-3 font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[5px] transition-colors group-hover:text-primary-700 group-hover:decoration-primary-700 md:text-[1.65rem]">
                          {article.title}
                        </h3>
                        <p className="mt-3 max-w-[48ch] flex-1 leading-relaxed text-[var(--ink-muted)]">
                          {article.excerpt}
                        </p>
                        <span className="mt-6 text-[0.95rem] text-[var(--ink-faint)]">
                          {article.readTime}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </Section>
        )}

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">How we write</motion.h2>
            <motion.p variants={fadeInUp} className="lead-text mb-6 max-w-[48ch]">
              Each note should help you decide, including when the answer is not to build with us. We do not invent case studies or authors.
            </motion.p>
            <motion.ul
              variants={staggerContainer}
              className="space-y-3 text-[var(--ink-muted)]"
            >
              {[
                'Ways to decide, more than opinions',
                'Ranges and trade-offs instead of false precision',
                'Québec and Canadian context where it matters',
                'Who owns the code and the data',
              ].map((line) => (
                <motion.li
                  key={line}
                  variants={fadeInUp}
                  className="ml-5 list-disc pl-1 marker:text-secondary-600 leading-relaxed"
                >
                  <span>{line}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </Section>

        {planned.length > 0 ? (
        <Section background="gray" paddingY="lg" id="slate">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
              <motion.div variants={fadeInUp} className="md:col-span-7">
                <h2 className="section-headline max-w-[16ch]">Planned notes</h2>
              </motion.div>
              <motion.p
                variants={fadeInUp}
                className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto"
              >
                Working titles for notes we are still researching and writing.
              </motion.p>
            </div>

            <motion.ol
              variants={staggerContainer}
              className="border border-gray-400/45"
            >
              {planned.map((article, index) => (
                <motion.li
                  key={article.id}
                  variants={fadeInUp}
                  className={`grid gap-3 p-6 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                    index > 0 ? 'border-t border-gray-400/40' : ''
                  }`}
                >
                  <div className="md:col-span-4">
                    <span className="text-[0.95rem] text-secondary-600">
                      {article.cluster}
                    </span>
                    <h3 className="mt-2 font-display text-xl text-[var(--ink)] md:text-[1.35rem]">
                      {article.title}
                    </h3>
                  </div>
                  <p className="max-w-[44ch] leading-relaxed text-[var(--ink-muted)] md:col-span-6">
                    {article.job}
                  </p>
                  <span className="text-[0.95rem] text-[var(--ink-faint)] md:col-span-2 md:text-right">
                    Planned
                  </span>
                </motion.li>
              ))}
            </motion.ol>
          </motion.div>
        </Section>
        ) : null}

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-10 md:mb-14">
              <h2 className="section-headline max-w-[18ch]">Notes by topic</h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid gap-x-10 gap-y-12 md:grid-cols-2"
            >
              {byCluster.map((group) => (
                <motion.div
                  key={group.cluster}
                  variants={fadeInUp}
                  className="border-t border-gray-400/40 pt-6"
                >
                  <h3 className="mb-4 font-display text-2xl text-[var(--ink)]">
                    {group.cluster}
                  </h3>
                  <ul className="space-y-3">
                    {group.articles.map((a) => {
                      const live = published.find(
                        (p) => p.slateId === a.id || p.slug === a.workingSlug
                      );
                      return (
                        <li
                          key={a.id}
                          className="flex gap-3 text-[var(--ink-muted)]"
                        >
                          {live ? (
                            <Link
                              href={`/resources/${live.slug}`}
                              className="inline-block py-1 leading-snug text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                            >
                              {a.title}
                            </Link>
                          ) : (
                            <span className="leading-snug">{a.title}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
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
