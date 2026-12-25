'use client';

import Link from 'next/link';
import Section from '@/components/ui/Section';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';

/** Each problem sits beside our answer to it, so the two are read together. */
const ProblemSolution = () => {
  const locale = useLocale();
  const { problem } = COPY[locale];

  return (
    <Section background="white" paddingY="lg">
      <h2 className="section-headline mb-10 max-w-[24ch] md:mb-14">
        {problem.title}
      </h2>

      <div aria-hidden className="hidden gap-x-16 pb-4 font-medium md:grid md:grid-cols-2">
        <p className="text-[var(--ink-muted)]">{problem.problemLabel}</p>
        <p className="text-primary-700">{problem.answerLabel}</p>
      </div>
      <div className="border-t border-gray-400/45">
        {problem.pairs.map((pair) => (
          <div
            key={pair.problem}
            className="grid gap-x-16 gap-y-5 border-b border-gray-400/45 py-8 md:grid-cols-2 md:py-10"
          >
            <div>
              <h3 className="mb-3 font-display text-2xl leading-snug text-[var(--ink)]">
                {pair.problem}
              </h3>
              <p className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]">{pair.detail}</p>
              {pair.link && (
                <Link
                  href={localHref(locale, pair.link.href)}
                  className="mt-2 inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                >
                  {pair.link.label}
                </Link>
              )}
            </div>
            <div>
              <p className="mb-3 font-medium leading-snug text-primary-700 md:sr-only">
                {problem.answerLabel}
              </p>
              <p className="max-w-[48ch] text-lg leading-relaxed text-[var(--ink)]">
                {pair.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default ProblemSolution;
