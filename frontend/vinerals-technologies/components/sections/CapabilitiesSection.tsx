import React from 'react';
import Section from '@/components/ui/Section';

interface CapabilitiesSectionProps {
  title?: string;
  capabilities: readonly { readonly title: string; readonly description: string }[];
}

const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  title = 'What we build',
  capabilities,
}) => {
  return (
    <Section background="gray" paddingY="lg">
      <h2 className="section-headline mb-10 md:mb-12">{title}</h2>
      <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((capability) => (
          <div key={capability.title}>
            <dt className="mb-2 font-display text-2xl leading-snug text-[var(--ink)]">
              {capability.title}
            </dt>
            <dd className="max-w-[44ch] leading-relaxed text-[var(--ink-muted)]">
              {capability.description}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default CapabilitiesSection;
