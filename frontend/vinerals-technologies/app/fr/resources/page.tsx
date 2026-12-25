import type { Metadata } from 'next';
import ResourcesView from '@/components/sections/ResourcesView';
import { groupByTopic } from '@/content/articles';
import { getFrenchArticles } from '@/content/fr/articles';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/resources',
  'Articles sur l’achat et la réalisation de logiciels',
  'Pour les PME et les entreprises sociales qui se demandent quoi bâtir, combien ça coûte, à qui ça appartient et où l’IA peut aider.'
);

export default function FrenchResourcesPage() {
  const articles = getFrenchArticles();
  return <ResourcesView articles={articles} topics={groupByTopic(articles)} locale="fr" />;
}
