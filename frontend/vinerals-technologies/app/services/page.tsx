import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ProcessSection from '@/components/sections/ProcessSection';
import PricingSection from '@/components/sections/PricingSection';
import dynamic from 'next/dynamic';

const FaqAccordion = dynamic(() => import('@/components/sections/FaqAccordion'));
import CTA from '@/components/sections/CTA';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { PROCESS_STEPS, ENGAGEMENT_MODELS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Software Development Services | Custom Software, AI, Mobile and Data',
  description:
    'Custom software, AI, mobile, and data systems for small and mid-sized businesses. Senior developers in Montréal, and you own the code once it is paid for.',
  keywords: [
    'custom software development montreal',
    'ai integration services',
    'mobile app development',
    'data systems',
    'software development canada',
    'senior software developers montreal',
  ],
  openGraph: {
    title: 'Software Development Services | Vinerals Technologies',
    description:
      'Custom software, AI, mobile, and data systems for small and mid-sized businesses, built by senior developers. You own the code once it is paid for.',
    url: 'https://vineralstechnologies.com/services',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  alternates: languageAlternates('en', '/services'),
};

const SERVICE_FAQS = [
  {
    question: 'How long does a typical project take?',
    answer:
      'It depends on scope. A focused web application usually lands in 4 to 8 weeks. A heavier system runs 3 to 6 months. You leave discovery with a timeline.',
  },
  {
    question: 'Do you work with clients outside Montréal?',
    answer:
      'Yes. We are based in Montréal and can work with clients across Canada and beyond. Remote collaboration is normal for us, and we have the rhythms that make it work.',
  },
  {
    question: 'What technologies do you use?',
    answer:
      'A modern stack we know well: React, Next.js, Node.js, Python, PostgreSQL, and the major clouds (AWS, GCP, Vercel). We pick the tool that suits the job.',
  },
  {
    question: 'Will I own the code you write?',
    answer:
      'Yes. Once a deliverable is paid for, you own the code, the designs, and the IP we produced for it, with full source, documentation, and handover. Where we use tools or libraries we already had, we keep those and license them to you as part of your system.',
  },
  {
    question: 'Do you have a minimum project size?',
    answer:
      'No. Small projects are welcome, and we can phase larger work into smaller commitments. Tell us the scope and what you can spend, and we will say plainly what fits.',
  },
  {
    question: 'Do you provide ongoing support?',
    answer:
      'Yes. After launch we can handle bug fixes, updates, and new features. We can also train your team to take ownership once they are ready.',
  },
];

export default function ServicesPage() {
  // Breadcrumb schema for SEO
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Services', url: 'https://vineralstechnologies.com/services' },
  ]);

  // FAQ schema for rich results
  const faqSchema = createFAQSchema(SERVICE_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Custom software, AI, mobile apps, and data systems"
          description="Senior developers do the work, and you own the code once it is paid for. We set no minimum price."
          primaryCTA={{ label: 'Book a consultation', href: '/contact' }}
          secondaryCTA={{ label: 'See our work', href: '/work' }}
        />
        <ServicesGrid />
        <ProcessSection
          title="How we work"
          description="Four steps from first conversation to handover. You see a working demo every two weeks."
          steps={PROCESS_STEPS}
        />
        <PricingSection
          title="Engagement models"
          description="Three ways to work, depending on your stage and how you buy. We set no minimum price."
          tiers={ENGAGEMENT_MODELS}
        />
        <FaqAccordion
          title="Common questions"
          description="Timelines, technology, ownership, and support."
          faqs={SERVICE_FAQS}
        />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
