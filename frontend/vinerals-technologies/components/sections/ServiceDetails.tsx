import React from 'react';
import Section from '@/components/ui/Section';

interface Column {
  title: string;
  items: string[];
}

interface ServiceDetailsProps {
  whatWeOffer: Column;
  technologies: Column;
  deliverables: Column;
}

/** Three lists side by side: what we offer, what we use, what you get. */
const ServiceDetails: React.FC<ServiceDetailsProps> = ({
  whatWeOffer,
  technologies,
  deliverables,
}) => {
  return (
    <Section background="white" paddingY="lg">
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-3">
        {[whatWeOffer, technologies, deliverables].map((column) => (
          <div key={column.title}>
            <h2 className="mb-5 font-display text-2xl leading-tight text-[var(--ink)]">
              {column.title}
            </h2>
            <ul className="divide-y divide-gray-400/35 border-t border-gray-400/35">
              {column.items.map((item) => (
                <li key={item} className="py-3 leading-relaxed text-[var(--ink-soft)]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default ServiceDetails;
