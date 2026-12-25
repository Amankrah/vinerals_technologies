import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import { Suspense } from 'react';
import ContactPanel, { ContactPanelView } from '@/components/sections/ContactPanel';
import { getContactTopic } from '@/content/contact-topics';

export const metadata: Metadata = {
  title: 'Contact | Book a Consultation',
  description:
    'Book a consultation for custom software made by hand. Montréal cooperative — honest counsel, no deck, no pressure. No fee for the first conversation.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-5xl text-center">
            <p className="eyebrow mb-6 justify-center">Contact</p>
            <h1 className="section-headline mb-6">
              Let&apos;s talk about
              <br />
              <em>your project.</em>
            </h1>
            <p className="lead-text mx-auto mb-4 max-w-[40ch]">
              A consultation with the people who&apos;ll do the work — made by
              hand starts with an honest read of the problem.
            </p>
            <p className="mx-auto max-w-[42ch] font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              No fee for the first conversation · No deck · No obligation
            </p>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="mx-auto max-w-2xl">
            <Suspense fallback={<ContactPanelView topic={getContactTopic(null)} />}>
              <ContactPanel />
            </Suspense>

            <div className="border border-[var(--ink-hairline)]/45 bg-[var(--paper)] p-8 shadow-paper md:p-10">
              <h3 className="mb-8 text-center font-display text-2xl text-[var(--ink)]">
                A few quick questions, answered.
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="mb-2 font-display text-lg text-[var(--ink)]">
                    What happens after I get in touch?
                  </h4>
                  <p className="leading-relaxed text-[var(--ink-muted)]">
                    We reply within 24 hours, ask a few clarifying questions, and
                    book a consultation. No fee for the first conversation. We
                    sit with the problem and tell you honestly whether software
                    is the right move.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-display text-lg text-[var(--ink)]">
                    Is there funding to help with the cost?
                  </h4>
                  <p className="leading-relaxed text-[var(--ink-muted)]">
                    Not from us at the moment. We have no subsidy to offer right
                    now. If an outside programme looks like a fit for your
                    project, we will point you to it.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-display text-lg text-[var(--ink)]">
                    Do you work with clients outside Montréal?
                  </h4>
                  <p className="leading-relaxed text-[var(--ink-muted)]">
                    Yes. We are based in Montréal and can work with clients
                    anywhere in Canada and beyond. Remote collaboration is normal for us.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-display text-lg text-[var(--ink)]">
                    Do you have a minimum project size?
                  </h4>
                  <p className="leading-relaxed text-[var(--ink-muted)]">
                    No. Small projects are welcome, and we can phase larger work
                    into smaller commitments. We&apos;re flexible with
                    non-profits and social enterprises. Tell us what you can
                    spend and we&apos;ll be straight about what fits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
