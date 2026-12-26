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
  { title: string; body: string; subscribe: Side; build: Side; price: string; cost: string; advice: string }
> = {
  en: {
    title: 'Do you need custom software?',
    body: 'Often you do not. If a product you can subscribe to already does the job at a fair price, use it. When that is your case, we will tell you.',
    subscribe: {
      title: 'Subscribe when',
      points: [
        'The job is common to most businesses, such as accounting, payroll, or booking.',
        'A product on the market covers what you need, at a cost you can keep paying as you grow.',
        'You are still working out how the process should go.',
      ],
    },
    build: {
      title: 'Build when',
      points: [
        'No product fits how you work, and changing how you work would cost you more.',
        'Your staff copy the same data from one tool to another, and the tools cannot be connected.',
        'You pay for several subscriptions and still rely on spreadsheets to fill the gaps.',
      ],
    },
    price:
      'If you do need to build, an internal tool or focused first version typically runs $15K to $50K CAD. A full business application runs $50K to $150K, sometimes higher.',
    cost: 'What it costs, by size of project',
    advice: 'When not to build custom software',
  },
  fr: {
    title: 'Avez-vous besoin d’un logiciel sur mesure?',
    body: 'Souvent, non. Si un produit offert par abonnement fait déjà le travail à un prix raisonnable, utilisez-le. Quand c’est votre cas, nous vous le disons.',
    subscribe: {
      title: 'Abonnez-vous quand',
      points: [
        'La tâche est commune à la plupart des entreprises, comme la comptabilité, la paie ou la prise de rendez-vous.',
        'Un produit sur le marché répond à vos besoins, à un coût que vous pourrez assumer en grandissant.',
        'Vous cherchez encore la bonne façon de faire le travail.',
      ],
    },
    build: {
      title: 'Faites bâtir quand',
      points: [
        'Aucun produit ne convient à votre façon de travailler, et la changer vous coûterait plus cher.',
        'Votre équipe recopie les mêmes données d’un outil à l’autre, et ces outils ne peuvent pas être reliés.',
        'Vous payez plusieurs abonnements et comptez encore sur des chiffriers pour combler les lacunes.',
      ],
    },
    price:
      'S’il faut bâtir, un outil interne ou une première version ciblée coûte généralement de 15 000 $ à 50 000 $ CA. Une application d’affaires complète coûte de 50 000 $ à 150 000 $, parfois plus.',
    cost: 'Ce que ça coûte, selon la taille du projet',
    advice: 'Quand ne pas bâtir de logiciel sur mesure',
  },
};

const linkClassName =
  'inline-block py-1 text-primary-700 underline underline-offset-4 hover:text-secondary-600';

/** Helps a small business decide whether to subscribe to a product or have software built. */
export default function BuildOrSubscribe({ locale }: { locale: Locale }) {
  const text = TEXT[locale];

  return (
    <Section background="gray" paddingY="lg">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{text.title}</h2>
        <p className="lead-text max-w-[56ch]">{text.body}</p>
      </div>

      <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {[text.subscribe, text.build].map((side) => (
          <div key={side.title}>
            <h3 className="mb-5 font-display text-2xl leading-snug text-[var(--ink)]">{side.title}</h3>
            <ul className="border-t border-gray-400/45">
              {side.points.map((point) => (
                <li
                  key={point}
                  className="border-b border-gray-400/45 py-5 leading-relaxed text-[var(--ink-muted)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-12 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">{text.price}</p>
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
    </Section>
  );
}
