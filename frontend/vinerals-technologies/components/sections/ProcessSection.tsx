'use client';

import React from 'react';
import Section from '@/components/ui/Section';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';

interface ProcessStep {
  readonly number: number;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
}

interface ProcessSectionProps {
  title?: string;
  description?: string;
  steps: readonly ProcessStep[];
}

/** Steps in order. The numbers are the only ones on the page, because these are a sequence. */
const ProcessSection: React.FC<ProcessSectionProps> = ({
  title,
  description,
  steps,
}) => {
  const { processTitle } = COPY[useLocale()];

  return (
    <Section background="gray" paddingY="lg">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline">{title ?? processTitle}</h2>
        {description && <p className="lead-text mt-6">{description}</p>}
      </div>

      <ol className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.number} className="border-t border-[var(--ink-hairline)] pt-5">
            <span aria-hidden className="numeral mb-4 block text-3xl">
              {step.number}
            </span>
            <h3 className="font-display text-2xl leading-tight text-[var(--ink)]">{step.title}</h3>
            <p className="mb-3 mt-1 text-[0.95rem] font-medium text-primary-700">{step.subtitle}</p>
            <p className="leading-relaxed text-[var(--ink-muted)]">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default ProcessSection;
