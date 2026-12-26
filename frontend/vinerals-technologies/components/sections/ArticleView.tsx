import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import type { Article } from '@/content/articles';
import { COPY } from '@/content/copy';
import { localHref, type Locale } from '@/lib/i18n';

const TEXT: Record<Locale, { back: string; more: string }> = {
  en: { back: 'Back to resources', more: 'More notes' },
  fr: { back: 'Retour aux ressources', more: 'Autres articles' },
};

/** One article, with links to three others. */
export default function ArticleView({
  article,
  others,
  locale,
}: {
  article: Article;
  others: readonly Article[];
  locale: Locale;
}) {
  const text = TEXT[locale];

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="lg">
          <article className="mx-auto max-w-3xl">
            <Link
              href={localHref(locale, '/resources')}
              className="mb-10 inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
            >
              <ArrowLeft className="h-4 w-4" />
              {text.back}
            </Link>

            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] text-[var(--ink-soft)]">
              <span className="border border-gray-400/50 px-2.5 py-1 text-secondary-600">
                {article.category}
              </span>
              <span>{article.readTime}</span>
              <time dateTime={article.publishedDate}>
                {new Date(article.publishedDate).toLocaleDateString(locale === 'fr' ? 'fr-CA' : 'en-CA', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>

            <h1 className="mb-6 font-display text-[clamp(min(2.25rem,12vw),5.5vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.022em] text-[var(--ink)]">
              {article.title}
            </h1>

            <p className="lead-text mb-4 max-w-[52ch]">{article.excerpt}</p>

            <p className="mb-10 text-[0.95rem] text-[var(--ink-faint)]">
              {article.author.name}, {article.author.role}
            </p>

            <div className="relative mb-12 aspect-[16/9] overflow-hidden border border-gray-400/40 bg-[var(--cream-deep)]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="space-y-6 border-t border-gray-400/40 pt-10 text-[1.05rem] leading-[1.75] text-[var(--ink-muted)]">
              {article.content.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>

            {article.content.sections.map((section) => (
              <section key={section.heading} className="mt-14">
                <h2 className="mb-6 font-display text-3xl text-[var(--ink)] md:text-[2rem]">
                  {section.heading}
                </h2>
                <div className="space-y-5 text-[1.05rem] leading-[1.75] text-[var(--ink-muted)]">
                  {section.blocks.map((block, i) => {
                    if (block.type === 'p' || block.type === 'lead') {
                      return (
                        <p
                          key={`${section.heading}-p-${i}`}
                          className={
                            block.type === 'lead'
                              ? 'text-[1.15rem] text-[var(--ink)]'
                              : undefined
                          }
                        >
                          {block.text}
                        </p>
                      );
                    }

                    return (
                      <ul
                        key={`${section.heading}-list-${i}`}
                        className="space-y-6 pt-2"
                      >
                        {block.items.map((item) => (
                          <li key={item.title}>
                            <h3 className="mb-2 font-display text-xl text-[var(--ink)]">
                              {item.title}
                            </h3>
                            <p>{item.body}</p>
                          </li>
                        ))}
                      </ul>
                    );
                  })}
                </div>
              </section>
            ))}

            <div className="mt-14 space-y-5 border-t border-gray-400/40 pt-10 text-[1.05rem] leading-[1.75] text-[var(--ink-muted)]">
              {article.content.closing.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href={localHref(locale, '/contact')}
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                {COPY[locale].book}
              </Link>
            </div>
          </article>
        </Section>

        {others.length > 0 && (
          <Section background="gray" paddingY="lg">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 font-display text-3xl text-[var(--ink)]">{text.more}</h2>
              <ul className="space-y-0 border border-gray-400/40">
                {others.map((other, index) => (
                  <li
                    key={other.slug}
                    className={
                      index > 0 ? 'border-t border-gray-400/40' : ''
                    }
                  >
                    <Link
                      href={localHref(locale, `/resources/${other.slug}`)}
                      className="group grid gap-5 p-5 transition-colors hover:bg-gray-100/50 sm:grid-cols-[9rem_1fr] sm:items-center md:p-6"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--cream-deep)] sm:aspect-square">
                        <Image
                          src={other.image}
                          alt={other.imageAlt}
                          fill
                          sizes="144px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div>
                        <span className="text-[0.95rem] text-secondary-600">
                          {other.category}
                        </span>
                        <span className="mt-2 block font-display text-xl text-[var(--ink)] transition-colors group-hover:text-primary-700">
                          {other.title}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        )}
      </main>
      <Footer />
    </>
  );
}
