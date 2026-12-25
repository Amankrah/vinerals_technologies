'use client';

import { usePathname } from 'next/navigation';
import { localeOf } from '@/lib/i18n';

/** The page's language, read from its address. */
export function useLocale() {
  return localeOf(usePathname());
}
