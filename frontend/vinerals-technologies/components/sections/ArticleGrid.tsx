import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/content/articles';
import { localHref, type Locale } from '@/lib/i18n';

/** Published articles, two to a row. `heading` is the level that follows the title above it. */
export default function ArticleGrid({
  articles,
  locale,
  heading: Heading,
}: {
  articles: readonly Article[];
  locale: Locale;
  heading: 'h2' | 'h3';
}) {
  return (
    <div className="grid gap-0 border border-gray-400/45 md:grid-cols-2">
      {articles.map((article, index) => {
        const isRight = index % 2 === 1;

        return (
          <div key={article.slug}>
            <Link
              href={localHref(locale, `/resources/${article.slug}`)}
              className={`group flex h-full flex-col bg-[var(--paper)] transition-colors hover:bg-[var(--cream)] ${
                !isRight ? 'md:border-r md:border-gray-400/45' : ''
              } ${
                index < articles.length - 1
                  ? 'border-b border-gray-400/45'
                  : ''
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--cream-deep)]">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  priority={index < 10}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <span className="text-[0.95rem] text-secondary-600">
                  {article.category}
                </span>
                <Heading className="mt-3 font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[5px] transition-colors group-hover:text-primary-700 group-hover:decoration-primary-700">
                  {article.title}
                </Heading>
                <p className="mt-3 max-w-[48ch] flex-1 leading-relaxed text-[var(--ink-muted)]">
                  {article.excerpt}
                </p>
                <span className="mt-6 text-[0.95rem] text-[var(--ink-faint)]">
                  {article.readTime}
                </span>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
