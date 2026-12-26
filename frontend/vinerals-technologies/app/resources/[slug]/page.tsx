import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languageAlternates } from '@/lib/i18n';
import ArticleView from '@/components/sections/ArticleView';
import StructuredData, {
  createArticleSchema,
  createBreadcrumbSchema,
} from '@/components/shared/StructuredData';
import { getArticleBySlug, getPublishedArticles } from '@/content/articles';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getPublishedArticles().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: 'Note not found | Vinerals Technologies',
    };
  }

  return {
    title: `${article.title} | Resources`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      url: `https://vineralstechnologies.com/resources/${article.slug}`,
      publishedTime: article.publishedDate,
      images: [
        {
          url: `https://vineralstechnologies.com${article.image}`,
          width: 1200,
          height: 675,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    alternates: languageAlternates('en', `/resources/${article.slug}`),
  };
}

export default async function ResourceArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const others = getPublishedArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const articleSchema = createArticleSchema({
    title: article.title,
    description: article.description,
    author: article.author.name,
    datePublished: article.publishedDate,
    image: `https://vineralstechnologies.com${article.image}`,
    url: `https://vineralstechnologies.com/resources/${article.slug}`,
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Resources', url: 'https://vineralstechnologies.com/resources' },
    {
      name: article.title,
      url: `https://vineralstechnologies.com/resources/${article.slug}`,
    },
  ]);

  return (
    <>
      <StructuredData data={articleSchema} />
      <StructuredData data={breadcrumbSchema} />
      <ArticleView article={article} others={others} locale="en" />
    </>
  );
}
