import Link from 'next/link';
import Section from '@/components/ui/Section';
import { COST_ARTICLE_HREF } from '@/lib/constants';
import { localHref, type Locale } from '@/lib/i18n';

const ADVICE_HREF = '/resources/when-not-to-build-custom-software';

interface Side {
  title: string;
  points: readonly string[];
}

const TEXT: Record<
  Locale,
  {
    title: string;
    body: string;
    /** In display order: subscribe, add, build. */
    options: readonly Side[];
    price: string;
    upkeep: string;
    cost: string;
    advice: string;
    /** The link sits between `test` and `reply`. */
    unsure: { title: string; test: string; contact: string; reply: string };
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
          'A product on the market covers what you need, at a cost you can keep paying as you grow.',
          'You are still working out how the process should go.',
        ],
      },
      {
        title: 'Add to what you have when',
        points: [
          'Your tools work, but your staff copy the same data from one to another. Connecting them may be enough.',
          'One step has no good product, and the spreadsheet you use for it causes errors or lost time. You can have that one piece built and keep the rest.',
        ],
      },
      {
        title: 'Build when',
        points: [
          'No product fits how you work, and changing how you work would cost you more.',
          'The way you do this job is why customers choose you, and a product would have you do it like everyone else.',
        ],
      },
    ],
    price:
      'Having one piece built, such as an internal tool or a focused first version, typically runs $15K to $50K CAD. A full business application runs $50K to $150K, sometimes higher.',
    upkeep:
      'After launch, a common rule is to set aside 15 to 20% of the build cost each year for maintenance. On a $50K build, that is $7,500 to $10,000 a year, and hosting is extra.',
    cost: 'What it costs, by size of project',
    advice: 'When not to build custom software',
    unsure: {
      title: 'Still not sure?',
      test: 'Write the job down in one sentence, such as “We need to know which of the restaurants we supply have not reordered in 60 days.” If you know a product that does it, try that first. If you do not, or it falls short,',
      contact: 'send us the sentence',
      reply: '. In a first conversation, with no fee and no obligation, we will tell you what we would do in your place, even if that is not to build.',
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
          'Un produit sur le marché répond à vos besoins, à un coût que vous pourrez assumer en grandissant.',
          'Vous cherchez encore la bonne façon de faire le travail.',
        ],
      },
      {
        title: 'Complétez vos outils quand',
        points: [
          'Vos outils fonctionnent, mais votre équipe recopie les mêmes données de l’un à l’autre. Les relier peut suffire.',
          'Aucun bon produit ne couvre une étape précise, et le chiffrier qui la remplace cause des erreurs ou des pertes de temps. Vous pouvez faire bâtir seulement cette partie et garder le reste.',
        ],
      },
      {
        title: 'Faites bâtir quand',
        points: [
          'Aucun produit ne convient à votre façon de travailler, et la changer vous coûterait plus cher.',
          'Vos clients vous choisissent pour votre façon de faire ce travail, et un produit vous obligerait à le faire comme tout le monde.',
        ],
      },
    ],
    price:
      'Faire bâtir une seule partie, comme un outil interne ou une première version ciblée, coûte généralement de 15 000 $ à 50 000 $ CA. Une application d’affaires complète coûte de 50 000 $ à 150 000 $, parfois plus.',
    upkeep:
      'Après le lancement, une règle courante est de prévoir chaque année de 15 à 20 % du coût de réalisation pour l’entretien. Pour un projet de 50 000 $, cela donne de 7 500 $ à 10 000 $ par année, sans compter l’hébergement.',
    cost: 'Ce que ça coûte, selon la taille du projet',
    advice: 'Quand ne pas bâtir de logiciel sur mesure',
    unsure: {
      title: 'Vous hésitez encore?',
      test: 'Décrivez la tâche en une phrase, par exemple : « Nous devons savoir lesquels de nos restaurants clients n’ont rien commandé depuis 60 jours. » Si vous connaissez un produit qui fait ce travail, essayez-le d’abord. Sinon, ou s’il ne suffit pas,',
      contact: 'envoyez-nous cette phrase',
      reply: '. Lors d’une première conversation, sans frais et sans obligation, nous vous dirons ce que nous ferions à votre place, même si c’est de ne pas bâtir.',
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
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{text.title}</h2>
        <p className="lead-text max-w-[56ch]">{text.body}</p>
      </div>

      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-3 lg:gap-x-12">
        {text.options.map((side) => (
          <div key={side.title}>
            <h3 className="mb-5 font-display text-2xl leading-snug text-[var(--ink)]">{side.title}</h3>
            <ul className="border-t border-gray-400/45">
              {side.points.map((point) => (
                <li
                  key={point}
                  className="border-b border-gray-400/45 py-4 leading-relaxed text-[var(--ink-muted)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-x-16 gap-y-10 md:mt-14 lg:grid-cols-2">
        <div className="leading-relaxed text-[var(--ink-muted)]">
          <p className="max-w-[62ch]">{text.price}</p>
          <p className="mt-3 max-w-[62ch]">{text.upkeep}</p>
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

        <div className="max-w-[62ch]">
          <h3 className="mb-3 font-display text-2xl leading-snug text-[var(--ink)]">
            {text.unsure.title}
          </h3>
          <p className="leading-relaxed text-[var(--ink-muted)]">
            {text.unsure.test}{' '}
            <Link
              href={localHref(locale, '/contact')}
              className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
            >
              {text.unsure.contact}
            </Link>
            {text.unsure.reply}
          </p>
        </div>
      </div>
    </Section>
  );
}
