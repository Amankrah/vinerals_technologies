import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ContactPanel from '@/components/sections/ContactPanel';
import type { ContactTopic } from '@/content/contact-topics';
import type { Locale } from '@/lib/i18n';

const TEXT: Record<Locale, { faqTitle: string; newTab: string }> = {
  en: { faqTitle: 'Common questions', newTab: '(opens in a new tab)' },
  fr: { faqTitle: 'Questions fréquentes', newTab: '(ouvre un nouvel onglet)' },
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
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="sm" className="pt-20 md:pt-28">
          <div className="mx-auto max-w-2xl">
            <h1 className="section-headline mb-4">
              {topic.headline}
            </h1>
            <p className="lead-text max-w-[44ch]">{topic.lead}</p>
          </div>
        </Section>

        <Section background="gray" paddingY="md">
          <div className="mx-auto max-w-2xl">
            <ContactPanel topic={topic} />

            <div className="border border-gray-400/45 bg-[var(--paper)] p-6 sm:p-8 md:p-12">
              <h2 className="mb-8 font-display text-3xl leading-tight text-[var(--ink)]">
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
