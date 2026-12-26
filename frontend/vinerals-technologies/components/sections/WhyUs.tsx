'use client';

import Section from '@/components/ui/Section';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';

/** What the cooperative changes for a client. */
const WhyUs = () => {
  const { whyUs } = COPY[useLocale()];

  return (
    <Section background="white" paddingY="lg">
      <h2 className="section-headline mb-10 max-w-[22ch] md:mb-14">
        {whyUs.title}
      </h2>
      <dl className="grid gap-x-12 gap-y-10 md:grid-cols-3">
        {whyUs.list.map((feature) => (
          <div key={feature.title}>
            <dt className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
              {feature.title}
            </dt>
            <dd className="max-w-[40ch] leading-relaxed text-[var(--ink-muted)]">
              {feature.description}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default WhyUs;
