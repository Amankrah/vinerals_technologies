import Image from 'next/image';
import Link from 'next/link';

export interface PhotoCard {
  href: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  /** Short facts under the description, already joined into one line. */
  note?: string;
}

/**
 * Photograph, title and one line, two to a row. The whole card is the link,
 * so the title carries an underline that shows without hovering.
 */
export default function PhotoCardGrid({ cards }: { cards: readonly PhotoCard[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
      {cards.map((card) => (
        <li key={card.href}>
          <Link href={card.href} className="group block">
            <span className="relative block aspect-[16/10] overflow-hidden bg-primary-950">
              {card.image && (
                <Image
                  src={card.image}
                  alt={card.imageAlt ?? ''}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
            </span>
            <h3 className="mb-3 mt-6 font-display text-3xl leading-tight text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors group-hover:text-primary-700 group-hover:decoration-primary-700 md:text-[2.1rem]">
              {card.title}
            </h3>
            <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
              {card.description}
            </p>
            {card.note && (
              <p className="mt-3 max-w-[48ch] text-[0.95rem] text-[var(--ink-faint)]">{card.note}</p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
