'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/lib/constants';
import { useLocale } from '@/hooks/useLocale';
import type { Locale } from '@/lib/i18n';
import { buildMailto, buildMessage, type ContactTopic } from '@/content/contact-topics';

type CopyState = 'idle' | 'message' | 'address' | 'failed';

interface PanelText {
  status: Record<CopyState, string>;
  booking: string;
  open: string;
  copy: string;
  webmail: string;
  email: string;
  copyAddress: string;
  phone: string;
}

const TEXT: Record<Locale, PanelText> = {
  en: {
    status: {
      idle: 'Nothing reaches us until you send the email yourself.',
      message: 'Message copied. Paste it into an email to the address below, then send it.',
      address: 'Address copied.',
      failed: 'Your browser blocked the copy. Write to the address below in your own words.',
    },
    booking:
      'Booking happens by email. Send us a few lines, and we reply within 24 hours to agree a time to talk.',
    open: 'Open in my email',
    copy: 'Copy the message',
    webmail:
      'No mail app, or you use Gmail or Outlook in a browser? Copy the message and paste it there.',
    email: 'Email',
    copyAddress: 'Copy the address',
    phone: 'Phone',
  },
  fr: {
    status: {
      idle: 'Rien ne nous parvient tant que vous n’avez pas envoyé le courriel vous-même.',
      message: 'Message copié. Collez-le dans un courriel à l’adresse ci-dessous, puis envoyez-le.',
      address: 'Adresse copiée.',
      failed: 'Votre navigateur a bloqué la copie. Écrivez à l’adresse ci-dessous, dans vos mots.',
    },
    booking:
      'Les rendez-vous se prennent par courriel. Envoyez-nous quelques lignes, et nous répondons dans les 24 heures pour fixer un moment.',
    open: 'Ouvrir dans mon courriel',
    copy: 'Copier le message',
    webmail:
      'Pas d’application de courriel, ou vous utilisez Gmail ou Outlook dans un navigateur? Copiez le message et collez-le là.',
    email: 'Courriel',
    copyAddress: 'Copier l’adresse',
    phone: 'Téléphone',
  },
};

const linkClassName =
  'text-primary-700 underline underline-offset-4 hover:text-secondary-600';

/**
 * ContactPanel: there is no form backend, so the visitor sends the message
 * themselves. The questions stay readable on the page, and the copy buttons
 * cover people whose browser opens no mail app.
 */
export default function ContactPanel({ topic }: { topic: ContactTopic }) {
  const text = TEXT[useLocale()];
  const [copyState, setCopyState] = useState<CopyState>('idle');

  const copy = async (content: string, copied: 'message' | 'address') => {
    try {
      await navigator.clipboard.writeText(content);
      setCopyState(copied);
    } catch {
      setCopyState('failed');
    }
  };

  const [mailbox, domain] = SITE_CONFIG.email.split('@');

  return (
    <div className="mb-12 border border-gray-400/45 bg-[var(--paper)] p-6 shadow-paper sm:p-8 md:p-12">
      <h2 className="mb-4 font-display text-3xl leading-tight text-[var(--ink)]">
        {topic.heading}
      </h2>
      <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">{topic.nextStep}</p>

      <ul className="mb-6 space-y-3 border-y border-gray-400/40 py-6 text-[var(--ink)]">
        {topic.prompts.map((prompt) => (
          <li key={prompt} className="flex items-start gap-3 leading-relaxed">
            <span className="text-secondary-600" aria-hidden>
              ·
            </span>
            <span>{prompt.replace(/\s*:$/, '')}</span>
          </li>
        ))}
      </ul>

      <p className="mb-6 leading-relaxed text-[var(--ink)]">
        {text.booking}
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={buildMailto(SITE_CONFIG.email, topic)}
          className="inline-flex items-center justify-center border border-primary-800 bg-primary-700 px-6 py-3 font-mono text-[0.8rem] uppercase tracking-[0.18em] text-[var(--cream)] transition-colors hover:bg-primary-800"
        >
          {text.open}
        </a>
        <button
          type="button"
          onClick={() => copy(buildMessage(topic), 'message')}
          className="inline-flex items-center justify-center border border-primary-700 px-6 py-3 font-mono text-[0.8rem] uppercase tracking-[0.18em] text-primary-700 transition-colors hover:bg-primary-700 hover:text-[var(--cream)]"
        >
          {text.copy}
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
        {text.webmail}
      </p>
      <p role="status" className="mt-2 min-h-[1.5rem] text-sm text-[var(--ink)]">
        {text.status[copyState]}
      </p>

      <dl className="mt-6 space-y-4 border-t border-gray-400/40 pt-6 leading-relaxed text-[var(--ink-muted)]">
        <div>
          <dt className="text-sm">{text.email}</dt>
          <dd className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`mailto:${SITE_CONFIG.email}`} className={linkClassName}>
              {mailbox}@<wbr />
              {domain}
            </a>
            <button
              type="button"
              onClick={() => copy(SITE_CONFIG.email, 'address')}
              className={`py-1 text-sm ${linkClassName}`}
            >
              {text.copyAddress}
            </button>
          </dd>
        </div>
        <div>
          <dt className="text-sm">{text.phone}</dt>
          <dd>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
              className={`whitespace-nowrap ${linkClassName}`}
            >
              {SITE_CONFIG.phone}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
