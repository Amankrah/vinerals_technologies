'use client';

import { useLocale } from '@/hooks/useLocale';

const NOTE = { en: '(opens in a new tab)', fr: '(ouvre un nouvel onglet)' };

/** Tells screen reader users that a link leaves for a new tab, in the page's language. */
export default function NewTabNote() {
  return <span className="sr-only"> {NOTE[useLocale()]}</span>;
}
