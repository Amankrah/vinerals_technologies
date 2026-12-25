'use client';

import { useEffect } from 'react';
import { useLocale } from '@/hooks/useLocale';

/**
 * The skip link, in the page's language. Also keeps <html lang> right: the root layout
 * serves both languages, so it cannot know the page's language itself.
 */
export default function DocumentLanguage() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale === 'fr' ? 'fr-CA' : 'en';
  }, [locale]);

  return (
    <a href="#main" className="skip-link">
      {locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}
    </a>
  );
}
