import Link from 'next/link';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { COST_ARTICLE_HREF } from '@/lib/constants';
import { localHref, type Locale } from '@/lib/i18n';

const ADVICE_HREF = '/resources/when-not-to-build-custom-software';

interface Option {
  title: string;
  points: readonly string[];
  /** What this option costs, and what the figure covers. */
  cost: string;
  costNote: string;
}

const TEXT: Record<
  Locale,
  {
    title: string;
    body: string;
    /** In display order: subscribe, add, build. */
    options: readonly Option[];
    /** Goes before the cost of each option. */
    costLabel: string;
    upkeep: string;
    cost: string;
    advice: string;
    unsure: { title: string; body: string; contact: string };
  }
> = {
  en: {
    title: 'Do you need custom software?',
    body: 'Often you do not. If a product you can subscribe to already does the job at a fair price, use it. When that is your case, we will tell you.',
    options: [
      {
        title: 'Subscribe when',
        points: [
          'The job is common to most businesses, such as accounting, payroll, or booking.',
          'You are still working out how the process should go.',
        ],
        cost: 'A monthly fee',
        costNote: 'Per-user pricing goes up as you hire.',
      },
      {
        title: 'Add to what you have when',
        points: [
          'Your staff copy the same data from one tool to another. Connecting the tools may be enough.',
          'One step has no good product, so you run it on a spreadsheet that causes errors.',
        ],
        cost: '$15K to $50K CAD',
        costNote: 'Typical price if you have one piece built, such as an internal tool.',
      },
      {
        title: 'Build when',
        points: [
          'No product fits how you work, and changing how you work would cost you more.',
          'Customers choose you for how you do this job, and a product would have you do it like everyone else.',
        ],
        cost: '$50K to $150K CAD',
        costNote:
          'Typical price of a full business application, sometimes higher. A focused first version typically runs $15K to $50K.',
      },
    ],
    costLabel: 'Cost',
    upkeep:
      'After launch, a common rule is to set aside 15 to 20% of the build cost each year for maintenance. On a $50K build, that is $7,500 to $10,000, plus hosting.',
    cost: 'What it costs, by size of project',
    advice: 'When not to build custom software',
    unsure: {
      title: 'Still not sure?',
      body: 'Write the job down in one sentence, such as “We need to know which of the restaurants we supply have not reordered in 60 days.” In a first conversation, with no fee and no obligation, we will tell you what we would do in your place.',
      contact: 'Email us your sentence',
    },
  },
  fr: {
    title: 'Avez-vous besoin d’un logiciel sur mesure?',
    body: 'Souvent, non. Si un produit offert par abonnement fait déjà le travail à un prix raisonnable, utilisez-le. Si c’est votre cas, nous vous le dirons.',
    options: [
      {
        title: 'Abonnez-vous quand',
        points: [
          'La tâche est commune à la plupart des entreprises, comme la comptabilité, la paie ou la prise de rendez-vous.',
          'Vous cherchez encore la bonne façon de faire le travail.',
        ],
        cost: 'Des frais mensuels',
        costNote: 'Un tarif par utilisateur augmente quand vous embauchez.',
      },
      {
        title: 'Complétez vos outils quand',
        points: [
          'Votre équipe recopie les mêmes données d’un outil à l’autre. Relier ces outils peut suffire.',
          'Aucun bon produit ne couvre une étape précise, et le chiffrier que vous utilisez cause des erreurs.',
        ],
        cost: '15 000 $ à 50 000 $ CA',
        costNote:
          'Prix habituel si vous faites bâtir une seule partie, comme un outil interne.',
      },
      {
        title: 'Faites bâtir quand',
        points: [
          'Aucun produit ne convient à votre façon de travailler, et la changer vous coûterait plus cher.',
          'Vos clients vous choisissent pour votre façon de faire ce travail, et un produit vous obligerait à le faire comme tout le monde.',
        ],
        cost: '50 000 $ à 150 000 $ CA',
        costNote:
          'Prix habituel d’une application d’affaires complète, parfois plus. Une première version ciblée coûte généralement de 15 000 $ à 50 000 $.',
      },
    ],
    costLabel: 'Coût',
    upkeep:
      'Après le lancement, une règle courante est de prévoir chaque année de 15 à 20 % du coût de réalisation pour l’entretien. Pour un projet de 50 000 $, cela donne de 7 500 $ à 10 000 $, plus l’hébergement.',
    cost: 'Ce que ça coûte, selon la taille du projet',
    advice: 'Quand ne pas bâtir de logiciel sur mesure',
    unsure: {
      title: 'Vous hésitez encore?',
      body: 'Décrivez la tâche en une phrase, par exemple : « Nous devons savoir lesquels de nos restaurants clients n’ont rien commandé depuis 60 jours. » Lors d’une première conversation, sans frais et sans obligation, nous vous dirons ce que nous ferions à votre place.',
      contact: 'Envoyez votre phrase par courriel',
    },
  },
};

const linkClassName =
  'inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600';

/** Helps a small business decide whether to subscribe, add to its tools, or have software built. */
export default function BuildOrSubscribe({ locale }: { locale: Locale }) {
  const text = TEXT[locale];

  return (
    <Section background="gray" paddingY="lg">
      <div className="mb-8 grid gap-x-16 gap-y-5 md:mb-10 lg:grid-cols-2">
        <h2 className="section-headline text-balance">{text.title}</h2>
        <p className="lead-text max-w-[56ch]">{text.body}</p>
      </div>

      {/* One row per option: when it fits, then what it costs. */}
      <div className="border-b border-gray-400/45">
        {text.options.map((option) => (
          <div
            key={option.title}
            className="grid gap-x-12 gap-y-3 border-t border-gray-400/45 py-6 md:grid-cols-[1fr_2fr] lg:grid-cols-[3fr_5fr_4fr]"
          >
            <h3 className="font-display text-2xl leading-tight text-[var(--ink)]">{option.title}</h3>
            <ul className="max-w-[56ch] space-y-1 leading-relaxed text-[var(--ink-muted)]">
              {option.points.map((point) => (
                <li key={point} className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  {point}
                </li>
              ))}
            </ul>
            <div className="md:col-start-2 lg:col-start-3">
              {/* Lining figures: the old-style 1 of this font reads as a capital I in a price. */}
              <p className="font-display text-2xl leading-tight text-[var(--ink)] [font-feature-settings:'lnum']">
                <span className="font-body text-base text-[var(--ink-muted)] lg:block">
                  {text.costLabel}
                </span>{' '}
                {option.cost}
              </p>
              <p className="mt-1 max-w-[44ch] leading-relaxed text-[var(--ink-muted)]">
                {option.costNote}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-x-16 gap-y-8 md:mt-10 lg:grid-cols-2">
        <div>
          <p className="max-w-[56ch] leading-relaxed text-[var(--ink-muted)]">{text.upkeep}</p>
          <ul className="mt-4 flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:flex-wrap">
            <li>
              <Link href={localHref(locale, COST_ARTICLE_HREF)} className={linkClassName}>
                {text.cost}
              </Link>
            </li>
            <li>
              <Link href={localHref(locale, ADVICE_HREF)} className={linkClassName}>
                {text.advice}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
            {text.unsure.title}
          </h3>
          <p className="mb-5 max-w-[56ch] leading-relaxed text-[var(--ink-muted)]">
            {text.unsure.body}
          </p>
          <Button href={localHref(locale, '/contact')} variant="secondary">
            {text.unsure.contact}
          </Button>
        </div>
      </div>
    </Section>
  );
}
