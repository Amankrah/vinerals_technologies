import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ArticleGrid from '@/components/sections/ArticleGrid';
import ServiceHero from '@/components/sections/ServiceHero';
import Section from '@/components/ui/Section';
import { getFrenchArticles } from '@/content/fr/articles';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/resources/blog',
  'Notes d’atelier',
  'Des articles pour les PME qui comparent les coûts, la propriété du code et le choix entre bâtir et acheter un logiciel.'
);

export default function FrenchBlogPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Notes d’atelier"
          description="Pour les PME qui comparent les coûts, la propriété et le choix entre bâtir et acheter."
          image="/resources-atelier.jpg"
          imageAlt="Carnet, stylo et ordinateur portable sur un bureau d’atelier en bois"
          primaryCTA={{ label: 'Parcourir les articles', href: '#notes' }}
          secondaryCTA={{ label: 'Toutes les ressources', href: '/fr/resources' }}
        />

        <Section background="gray" paddingY="lg" id="notes">
          <ArticleGrid articles={getFrenchArticles()} locale="fr" heading="h2" />
        </Section>
      </main>
      <Footer />
    </>
  );
}
