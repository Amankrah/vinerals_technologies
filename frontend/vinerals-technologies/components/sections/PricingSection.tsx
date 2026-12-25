'use client';

import Link from 'next/link';
import Section from '@/components/ui/Section';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';
import { COST_ARTICLE_HREF } from '@/lib/constants';

interface EngagementModel {
  readonly name: string;
  readonly eligibility: string;
  readonly description: string;
  readonly icon: string;
}

interface PricingSectionProps {
  title: string;
  description: string;
  tiers: readonly EngagementModel[];
}

/** Ways to work with us, side by side so they can be compared. */
const PricingSection = ({ title, description, tiers }: PricingSectionProps) => {
  const locale = useLocale();
  const { pricing } = COPY[locale];

  return (
    <Section background="white" paddingY="lg">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{title}</h2>
        <p className="lead-text">{description}</p>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className="border-t border-[var(--ink-hairline)] pt-5">
            <h3 className="font-display text-2xl leading-tight text-[var(--ink)]">{tier.name}</h3>
            <p className="mb-3 mt-1 text-[0.95rem] font-medium text-primary-700">
              {tier.eligibility}
            </p>
            <p className="leading-relaxed text-[var(--ink-muted)]">{tier.description}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">
        {pricing.closing}{' '}
        <Link
          href={localHref(locale, COST_ARTICLE_HREF)}
          className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
        >
          {pricing.cost}
        </Link>
      </p>
    </Section>
  );
};

export default PricingSection;
