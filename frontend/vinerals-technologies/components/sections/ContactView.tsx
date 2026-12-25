import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ContactPanel from '@/components/sections/ContactPanel';
import type { ContactTopic } from '@/content/contact-topics';
import type { Locale } from '@/lib/i18n';

const TEXT: Record<Locale, { contact: string; faqTitle: string; newTab: string }> = {
  en: {
    contact: 'Contact',
    faqTitle: 'A few quick questions, answered.',
    newTab: '(opens in a new tab)',
  },
  fr: {
    contact: 'Nous joindre',
    faqTitle: 'Quelques réponses rapides.',
    newTab: '(s’ouvre dans un nouvel onglet)',
  },
};

/**
 * One contact page per topic, rendered on the server, so the right questions and
 * email subject are there from the first paint and work without JavaScript.
 */
export default function ContactView({
  topic,
  locale = 'en',
}: {
  topic: ContactTopic;
  locale?: Locale;
}) {
  const text = TEXT[locale];

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16 md:pt-28">
        <Section background="white" paddingY="sm">
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow mb-4 justify-center">{text.contact}</p>
            <h1 className="section-headline mb-4">
              {topic.headline[0]}
              <br />
              <em>{topic.headline[1]}</em>
            </h1>
            <p className="lead-text mx-auto max-w-[44ch]">{topic.lead}</p>
          </div>
        </Section>

        <Section background="gray" paddingY="md">
          <div className="mx-auto max-w-2xl">
            <ContactPanel topic={topic} />

            <div className="border border-gray-400/45 bg-[var(--paper)] p-6 shadow-paper sm:p-8 md:p-10">
              <h2 className="mb-8 text-center font-display text-2xl text-[var(--ink)]">
                {text.faqTitle}
              </h2>
              <div className="space-y-6">
                {topic.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="mb-2 font-display text-lg text-[var(--ink)]">{faq.question}</h3>
                    <p className="leading-relaxed text-[var(--ink-muted)]">{faq.answer}</p>
                    {faq.link && (
                      <a
                        href={faq.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                      >
                        {faq.link.label}
                        <span className="sr-only"> {text.newTab}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
