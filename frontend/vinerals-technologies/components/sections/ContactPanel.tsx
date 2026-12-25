'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/constants';
import {
  buildMailto,
  buildMessage,
  getContactTopic,
  type ContactTopic,
} from '@/content/contact-topics';

type CopyState = 'idle' | 'copied' | 'failed';

/** Picks the topic from the URL. Needs a Suspense boundary so the page can stay static. */
export default function ContactPanel() {
  const topic = useSearchParams().get('topic');
  return <ContactPanelView key={topic} topic={getContactTopic(topic)} />;
}

/**
 * ContactPanel: there is no form backend, so the visitor sends the message
 * themselves. The questions stay readable on the page, and the copy button
 * covers people whose browser opens no mail app.
 */
export function ContactPanelView({ topic }: { topic: ContactTopic }) {
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${SITE_CONFIG.email}\nSubject: ${topic.subject}\n\n${buildMessage(topic)}`
      );
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <div className="mb-12 border border-[var(--ink-hairline)]/45 bg-[var(--paper)] p-8 shadow-paper md:p-12">
      <h2 className="mb-4 font-display text-3xl leading-tight text-[var(--ink)]">
        {topic.heading}
      </h2>
      <p className="mb-8 leading-relaxed text-[var(--ink-muted)]">{topic.nextStep}</p>

      <ul className="mb-8 space-y-3 border-y border-[var(--ink-hairline)]/40 py-6 text-[var(--ink)]">
        {topic.prompts.map((prompt) => (
          <li key={prompt} className="flex items-start gap-3 leading-relaxed">
            <span className="text-secondary-600" aria-hidden>
              ·
            </span>
            <span>{prompt.replace(/:$/, '')}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={buildMailto(SITE_CONFIG.email, topic)}
          className="inline-flex items-center justify-center border border-primary-800 bg-primary-700 px-6 py-3 font-mono text-[0.8rem] uppercase tracking-[0.18em] text-[var(--cream)] transition-colors hover:bg-primary-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          Open in my email
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center justify-center border border-primary-700 px-6 py-3 font-mono text-[0.8rem] uppercase tracking-[0.18em] text-primary-700 transition-colors hover:bg-primary-700 hover:text-[var(--cream)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          Copy the questions
        </button>
      </div>

      <p role="status" className="mt-4 min-h-[1.5rem] text-sm text-[var(--ink-muted)]">
        {copyState === 'copied' && 'Copied. Paste it into an email to the address below.'}
        {copyState === 'failed' &&
          'Your browser blocked the copy. Write to the address below in your own words.'}
        {copyState === 'idle' && 'Nothing reaches us until you send the email yourself.'}
      </p>

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        Or write to{' '}
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="break-words text-primary-700 underline underline-offset-4 hover:text-secondary-600"
        >
          {SITE_CONFIG.email}
        </a>
        , or call{' '}
        <a
          href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
          className="whitespace-nowrap text-primary-700 underline underline-offset-4 hover:text-secondary-600"
        >
          {SITE_CONFIG.phone}
        </a>
        .
      </p>
    </div>
  );
}
