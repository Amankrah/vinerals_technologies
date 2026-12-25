import Link from 'next/link';
import Section from '@/components/ui/Section';
import { COST_ARTICLE_HREF } from '@/lib/constants';

/** Each problem sits beside our answer to it, so the two are read together. */
const ProblemSolution = () => {
  return (
    <Section background="white" paddingY="lg">
      <h2 className="section-headline mb-10 max-w-[24ch] md:mb-14">
        Why most small businesses go without custom software
      </h2>

      <div aria-hidden className="hidden gap-x-16 pb-4 font-medium md:grid md:grid-cols-2">
        <p className="text-[var(--ink-muted)]">What gets in the way</p>
        <p className="text-primary-700">What we do about it</p>
      </div>
      <div className="border-t border-gray-400/45">
        {PAIRS.map((pair) => (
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
                  href={pair.link.href}
                  className="mt-2 inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                >
                  {pair.link.label}
                </Link>
              )}
            </div>
            <div>
              <p className="mb-3 font-medium leading-snug text-primary-700 md:sr-only">
                What we do about it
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

const PAIRS: {
  problem: string;
  detail: string;
  link?: { label: string; href: string };
  answer: string;
}[] = [
  {
    problem: 'It is hard to tell which AI fits',
    detail:
      'AI is everywhere, and the part that suits your business is a much shorter list. Most agencies assume you already know which is which.',
    answer:
      'We explain what is possible, in plain language, before any code is written. If our advice is not to build it, we tell you.',
  },
  {
    problem: 'Good software is expensive',
    detail:
      'An internal tool or focused first version typically runs $15K to $50K CAD. A full business application runs $50K to $150K, sometimes higher.',
    link: { label: 'What it costs, by size of project', href: COST_ARTICLE_HREF },
    answer:
      'We set no minimum price, and we can phase larger work into smaller commitments that you can plan around.',
  },
  {
    problem: 'Senior developers work elsewhere',
    detail:
      'The experienced people are at funded startups and large firms. Smaller businesses end up with juniors who are still learning, or offshore teams far from the business.',
    answer:
      'Senior developers do the work here. The team that starts your project is the team that finishes it.',
  },
];

export default ProblemSolution;
