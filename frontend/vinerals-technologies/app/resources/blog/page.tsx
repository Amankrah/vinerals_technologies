'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import CTA from '@/components/sections/CTA';
import { getPublishedArticles } from '@/content/articles';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/hooks/useScrollAnimation';


const publishedStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export default function BlogPage() {
  const published = getPublishedArticles();

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Workshop notes"
          description="For SMEs weighing up costs, ownership, and whether to build or buy."
          image="/resources-atelier.jpg"
          imageAlt="Notebook, pen, and laptop on a wooden workshop desk"
          primaryCTA={{ label: 'Browse notes', href: '#notes' }}
          secondaryCTA={{ label: 'All resources', href: '/resources' }}
        />

        <Section background="gray" paddingY="lg" id="notes">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={publishedStagger}
          >
            {published.length === 0 ? (
              <motion.p variants={fadeInUp} className="lead-text max-w-[42ch]">
                Notes are on the way. Check back soon, or browse the full list on Resources.
              </motion.p>
            ) : (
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
                          !isRight
                            ? 'md:border-r md:border-gray-400/45'
                            : ''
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
                          <h2 className="mt-3 font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[5px] transition-colors group-hover:text-primary-700 group-hover:decoration-primary-700">
                            {article.title}
                          </h2>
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
            )}
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
