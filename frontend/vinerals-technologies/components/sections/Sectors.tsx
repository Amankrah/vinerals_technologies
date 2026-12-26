import Image from 'next/image';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import { COPY } from '@/content/copy';
import type { INDUSTRIES } from '@/lib/constants';
import { localHref, type Locale } from '@/lib/i18n';

type SectorId = (typeof INDUSTRIES)[number]['id'];

/** The sector our founders know best. It comes first, with its photograph. */
const FIRST: SectorId = 'food-systems';

const TEXT: Record<
  Locale,
  {
    title: string;
    body: string;
    /** Jobs the software could do, all taken from the page of each sector. */
    jobs: Record<SectorId, string>;
    background: string;
    /** One sentence in three parts, with the link in the middle. */
    other: string;
    contact: string;
    reply: string;
  }
> = {
  en: {
    title: 'Sectors we build for',
    body: 'Every sector has its own rules, data, and ways of working. We learn yours before we write code.',
    jobs: {
      'food-systems':
        'Software to trace a batch back to where it came from, take wholesale orders online, plan crops, track harvests, and keep food safety records.',
      healthcare:
        'Patient portals, appointment scheduling, virtual care, and links to the medical records system you already use.',
      sustainability:
        'Software to track your carbon footprint, monitor energy and waste, and prepare ESG reports.',
      'non-profits':
        'Membership and voting for cooperatives, donor and volunteer records, grant tracking, and impact reports.',
    },
    background:
      'This is the sector our founders know best. One of them ran a food-processing business in Ghana.',
    other: 'In another sector?',
    contact: 'Tell us about your project',
    reply: ', and we will say whether we can help.',
  },
  fr: {
    title: 'Les secteurs auxquels nous nous adressons',
    body: 'Chaque secteur a ses règles, ses données et ses façons de faire. Nous apprenons à connaître les vôtres avant d’écrire du code.',
    jobs: {
      'food-systems':
        'Des logiciels pour retracer l’origine d’un lot, prendre les commandes de gros en ligne, planifier les cultures, suivre les récoltes et tenir les registres de salubrité des aliments.',
      healthcare:
        'Portails patients, prise de rendez-vous, soins virtuels et liens avec le système de dossiers médicaux que vous utilisez déjà.',
      sustainability:
        'Des logiciels pour suivre votre empreinte carbone, surveiller l’énergie et les déchets, et préparer vos rapports ESG.',
      'non-profits':
        'Adhésions et votes pour les coopératives, dossiers des donateurs et des bénévoles, suivi des subventions et rapports d’impact.',
    },
    background:
      'C’est le secteur que nos fondateurs connaissent le mieux. L’une des personnes qui ont fondé Vinerals a dirigé une entreprise de transformation alimentaire au Ghana.',
    other: 'Vous êtes dans un autre secteur?',
    contact: 'Parlez-nous de votre projet',
    reply: ', et nous vous dirons si nous pouvons vous aider.',
  },
};

// The title is the link and its area covers the whole sector, photograph included,
// so a screen reader hears only the name of the sector.
const titleLinkClassName =
  'underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors after:absolute after:inset-0 group-hover:text-primary-700 group-hover:decoration-primary-700';

/** Home page section for the four sectors: food first, then the other three. */
export default function Sectors({ locale }: { locale: Locale }) {
  const text = TEXT[locale];
  const sectors = COPY[locale].industries.list;
  const ordered = [
    ...sectors.filter((sector) => sector.id === FIRST),
    ...sectors.filter((sector) => sector.id !== FIRST),
  ];

  return (
    <Section background="white" paddingY="lg" id="industries-grid">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{text.title}</h2>
        <p className="lead-text max-w-[56ch]">{text.body}</p>
      </div>

      {/* From lg the first sector fills the left column and the others share the right one. */}
      <ul className="grid gap-x-14 lg:grid-cols-2 lg:grid-rows-3">
        {ordered.map((sector) => {
          const href = localHref(locale, `/industries/${sector.slug}`);

          if (sector.id === FIRST) {
            return (
              <li key={sector.id} className="group relative min-w-0 pb-10 lg:row-span-3 lg:pb-0">
                <div className="relative aspect-[16/10] overflow-hidden bg-primary-950">
                  <Image
                    src={sector.image}
                    alt={sector.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mb-3 mt-6 break-words font-display text-3xl leading-tight text-[var(--ink)] md:text-[2.1rem]">
                  <Link href={href} className={titleLinkClassName}>
                    {sector.name}
                  </Link>
                </h3>
                <div className="max-w-[56ch] space-y-3 leading-relaxed text-[var(--ink-muted)]">
                  <p>{text.jobs[sector.id]}</p>
                  <p>{text.background}</p>
                </div>
              </li>
            );
          }

          return (
            <li
              key={sector.id}
              className="group relative min-w-0 border-t border-gray-400/45 py-7 lg:col-start-2 lg:flex lg:flex-col lg:justify-center"
            >
              <h3 className="mb-3 break-words font-display text-2xl leading-tight text-[var(--ink)]">
                <Link href={href} className={titleLinkClassName}>
                  {sector.name}
                </Link>
              </h3>
              <p className="max-w-[56ch] leading-relaxed text-[var(--ink-muted)]">
                {text.jobs[sector.id]}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 border-t border-gray-400/45 pt-8 leading-relaxed text-[var(--ink-muted)] lg:mt-14">
        {text.other}{' '}
        <Link
          href={localHref(locale, '/contact')}
          className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
        >
          {text.contact}
        </Link>
        {text.reply}
      </p>
    </Section>
  );
}
