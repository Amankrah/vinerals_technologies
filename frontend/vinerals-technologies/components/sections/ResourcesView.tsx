import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ArticleGrid from '@/components/sections/ArticleGrid';
import ServiceHero from '@/components/sections/ServiceHero';
import Section from '@/components/ui/Section';
import type { Article } from '@/content/articles';
import { COPY } from '@/content/copy';
import type { PlannedArticle } from '@/content/resources-slate';
import { localHref, type Locale } from '@/lib/i18n';

interface ResourcesText {
  title: string;
  description: string;
  imageAlt: string;
  latest: string;
  published: string;
  publishedLead: string;
  writing: string;
  writingLead: string;
  principles: readonly string[];
  byTopic: string;
}

const TEXT: Record<Locale, ResourcesText> = {
  en: {
    title: 'Notes on buying and building software',
    description:
      'For SMEs and social enterprises deciding what to build, what it costs, who owns it, and where AI helps.',
    imageAlt: 'Notebook, pen, and laptop on a wooden workshop desk',
    latest: 'Read the latest',
    published: 'Published notes',
    publishedLead: 'Everything we have published so far.',
    writing: 'How we write',
    writingLead:
      'Each note should help you decide, including when the answer is not to build with us. We do not invent case studies or authors.',
    principles: [
      'Ways to decide, more than opinions',
      'Ranges and trade-offs instead of false precision',
      'Québec and Canadian context where it matters',
      'Who owns the code and the data',
    ],
    byTopic: 'Notes by topic',
  },
  fr: {
    title: 'Articles sur l’achat et la réalisation de logiciels',
    description:
      'Pour les PME et les entreprises sociales qui se demandent quoi bâtir, combien ça coûte, à qui ça appartient et où l’IA peut aider.',
    imageAlt: 'Carnet, stylo et ordinateur portable sur un bureau d’atelier en bois',
    latest: 'Lire les articles',
    published: 'Articles publiés',
    publishedLead: 'Tout ce que nous avons publié jusqu’ici.',
    writing: 'Comment nous écrivons',
    writingLead:
      'Chaque article doit vous aider à décider, y compris quand la réponse est de ne pas bâtir avec nous. Nous n’inventons ni études de cas ni auteurs.',
    principles: [
      'Des façons de décider, plus que des opinions',
      'Des fourchettes et des compromis plutôt qu’une fausse précision',
      'Le contexte québécois et canadien quand il compte',
      'À qui appartiennent le code et les données',
    ],
    byTopic: 'Articles par sujet',
  },
};

/** The list of articles, first as cards, then grouped by topic. */
export default function ResourcesView({
  articles,
  topics,
  planned = [],
  locale,
}: {
  articles: readonly Article[];
  topics: readonly { name: string; articles: readonly Article[] }[];
  /** Notes still to be written. They have no French text, so only the English page lists them. */
  planned?: readonly PlannedArticle[];
  locale: Locale;
}) {
  const text = TEXT[locale];

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title={text.title}
          description={text.description}
          image="/resources-atelier.jpg"
          imageAlt={text.imageAlt}
          primaryCTA={{ label: text.latest, href: '#published' }}
          secondaryCTA={{ label: COPY[locale].book, href: localHref(locale, '/contact') }}
        />

        <Section background="gray" paddingY="lg" id="published">
          <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
            <h2 className="section-headline max-w-[14ch] md:col-span-7">{text.published}</h2>
            <p className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto">
              {text.publishedLead}
            </p>
          </div>
          <ArticleGrid articles={articles} locale={locale} heading="h3" />
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">{text.writing}</h2>
            <p className="lead-text mb-6 max-w-[48ch]">{text.writingLead}</p>
            <ul className="space-y-3 text-[var(--ink-muted)]">
              {text.principles.map((line) => (
                <li
                  key={line}
                  className="ml-5 list-disc pl-1 leading-relaxed marker:text-secondary-600"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {planned.length > 0 && (
          <Section background="gray" paddingY="lg" id="slate">
            <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
              <h2 className="section-headline max-w-[16ch] md:col-span-7">Planned notes</h2>
              <p className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto">
                Working titles for notes we are still researching and writing.
              </p>
            </div>
            <ol className="divide-y divide-gray-400/40 border border-gray-400/45">
              {planned.map((note) => (
                <li key={note.id} className="grid gap-3 p-6 md:grid-cols-12 md:gap-x-8 md:p-8">
                  <div className="md:col-span-5">
                    <p className="text-[0.95rem] text-secondary-600">{note.cluster}</p>
                    <h3 className="mt-2 font-display text-xl text-[var(--ink)]">{note.title}</h3>
                  </div>
                  <p className="max-w-[44ch] leading-relaxed text-[var(--ink-muted)] md:col-span-7">
                    {note.job}
                  </p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        <Section background="white" paddingY="lg">
          <h2 className="section-headline mb-10 max-w-[18ch] md:mb-14">{text.byTopic}</h2>
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {topics.map((topic) => (
              <div key={topic.name} className="border-t border-gray-400/40 pt-6">
                <h3 className="mb-4 font-display text-2xl text-[var(--ink)]">{topic.name}</h3>
                <ul className="space-y-3">
                  {topic.articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={localHref(locale, `/resources/${article.slug}`)}
                        className="inline-block py-1 leading-snug text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                      >
                        {article.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
