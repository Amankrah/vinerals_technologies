'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { localeOf, otherLanguageHref } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/** Leads to the same page in the other language, or to that language's home page. */
export default function LanguageSwitch({
  short = false,
  className,
}: {
  short?: boolean;
  className?: string;
}) {
  const pathname = usePathname();
  const other = localeOf(pathname) === 'fr' ? 'en' : 'fr';
  const name = other === 'fr' ? 'Français' : 'English';

  return (
    <Link
      href={otherLanguageHref(pathname)}
      lang={other}
      hrefLang={other}
      className={cn('underline-offset-4 hover:underline', className)}
    >
      {short ? (
        <>
          {other.toUpperCase()}
          <span className="sr-only">, {name}</span>
        </>
      ) : (
        name
      )}
    </Link>
  );
}
