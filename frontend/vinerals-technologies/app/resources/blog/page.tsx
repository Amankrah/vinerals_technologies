import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ArticleGrid from '@/components/sections/ArticleGrid';
import ServiceHero from '@/components/sections/ServiceHero';
import Section from '@/components/ui/Section';
import { getPublishedArticles } from '@/content/articles';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Workshop Notes',
  description: 'For SMEs weighing up costs, ownership, and whether to build or buy.',
  alternates: languageAlternates('en', '/resources/blog'),
};

export default function BlogPage() {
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
          <ArticleGrid articles={getPublishedArticles()} locale="en" heading="h2" />
        </Section>
      </main>
      <Footer />
    </>
  );
}
