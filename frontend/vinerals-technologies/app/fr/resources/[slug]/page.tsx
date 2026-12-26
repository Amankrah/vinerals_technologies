import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleView from '@/components/sections/ArticleView';
import StructuredData, {
  createArticleSchema,
  createBreadcrumbSchema,
} from '@/components/shared/StructuredData';
import { getFrenchArticle, getFrenchArticles } from '@/content/fr/articles';
import { frenchMetadata } from '@/lib/french-metadata';

interface PageProps {
  params: Promise<{ slug: string }>;
}


export function generateStaticParams() {
  return getFrenchArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getFrenchArticle(slug);
  if (!article) return {};

  const metadata = frenchMetadata(`/resources/${slug}`, article.title, article.description);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: 'article',
      publishedTime: article.publishedDate,
      images: [{ url: article.image, width: 1200, height: 675, alt: article.imageAlt }],
    },
    twitter: {
      ...metadata.twitter,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function FrenchArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getFrenchArticle(slug);
  if (!article) notFound();

  const others = getFrenchArticles()
    .filter((other) => other.slug !== slug)
    .slice(0, 3);
  const url = `https://vineralstechnologies.com/fr/resources/${slug}`;

  return (
    <>
      <StructuredData
        data={createArticleSchema({
          title: article.title,
          description: article.description,
          author: article.author.name,
          datePublished: article.publishedDate,
          image: `https://vineralstechnologies.com${article.image}`,
          url,
        })}
      />
      <StructuredData
        data={createBreadcrumbSchema([
          { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
          { name: 'Ressources', url: 'https://vineralstechnologies.com/fr/resources' },
          { name: article.title, url },
        ])}
      />
      <ArticleView article={article} others={others} locale="fr" />
    </>
  );
}
