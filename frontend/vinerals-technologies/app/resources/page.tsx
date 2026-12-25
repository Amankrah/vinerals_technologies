import type { Metadata } from 'next';
import ResourcesView from '@/components/sections/ResourcesView';
import { getPublishedArticles, groupByTopic } from '@/content/articles';
import { getSlateByPriority } from '@/content/resources-slate';
import { languageAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Notes on Buying and Building Software',
  description:
    'For SMEs and social enterprises deciding what to build, what it costs, who owns it, and where AI helps.',
  alternates: languageAlternates('en', '/resources'),
};

export default function ResourcesPage() {
  const articles = getPublishedArticles();
  return (
    <ResourcesView
      articles={articles}
      topics={groupByTopic(articles)}
      planned={getSlateByPriority().filter((note) => note.status === 'planned')}
      locale="en"
    />
  );
}
