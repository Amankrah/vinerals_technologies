import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/about/mission',
  'Mission et valeurs | Logiciels faits à la main',
  'Pourquoi Vinerals existe : mettre des développeurs d’expérience à la portée des petites entreprises, au sein d’une coopérative de solidarité de Montréal.'
);

const WALLS = [
  {
    title: 'Les connaissances',
    body: 'L’IA est partout. Ce qui convient à votre entreprise tient sur une liste beaucoup plus courte. Sans un conseiller technique qui n’a rien à vous vendre, il est difficile de savoir quoi y mettre.',
  },
  {
    title: 'Le coût',
    body: 'Un bon logiciel sur mesure coûte cher. Les agences ne gonflent pas leurs prix, car c’est ce que le travail exige. La plupart des entreprises en croissance n’ont pas ce budget.',
  },
  {
    title: 'L’expertise',
    body: 'Les développeurs d’expérience travaillent dans de jeunes entreprises bien financées et dans de grandes organisations. Les PME se retrouvent avec des débutants encore en apprentissage, ou avec des équipes à l’étranger qui ne saisissent jamais tout à fait le contexte.',
  },
] as const;

const VALUES = [
  {
    title: 'La qualité d’abord',
    body: 'Des développeurs d’expérience façonnent chaque système selon votre façon de travailler, plutôt que d’adapter un gabarit ou une plateforme en location.',
  },
  {
    title: 'La transparence',
    body: 'Nous expliquons les compromis en langage clair et ne facturons aucuns frais cachés. Ce que nous bâtissons pour vous vous appartient une fois payé.',
  },
  {
    title: 'Le conseil avant les revenus',
    body: 'Nous vous disons ce que nous pensons même quand cela nous coûte le contrat, et nous refusons les projets qui ne nous conviennent pas.',
  },
  {
    title: 'L’apprentissage continu',
    body: 'Nous améliorons notre démarche entre les projets et apportons de meilleurs outils au suivant.',
  },
  {
    title: 'Les retombées avant la facture',
    body: 'La réussite se mesure en temps gagné, en coûts réduits et en communautés mieux servies. Si un projet ne doit rien y changer, nous vous le disons avant que vous signiez.',
  },
  {
    title: 'Partie prenante de l’économie sociale',
    body: 'Comme coopérative de solidarité, nous donnons la priorité aux clients qui ont une mission et nous contribuons à l’écosystème qui nous soutient.',
  },
] as const;

const GOALS = [
  {
    value: '50+',
    title: 'PME outillées',
    body: 'Des petites et moyennes entreprises dotées d’un logiciel solide d’ici 2027.',
  },
  {
    value: '10+',
    title: 'Emplois de qualité',
    body: 'Des postes bien rémunérés en technologie au sein de l’économie sociale montréalaise d’ici 2027.',
  },
  {
    value: '20+',
    title: 'Projets à mission livrés',
    body: 'Des projets terminés d’ici 2027 en santé, en agroalimentaire, en développement durable et en entreprise sociale.',
  },
] as const;

const MEASURES = [
  {
    title: 'Les retombées pour les clients',
    body: 'Le temps gagné, les coûts réduits, les revenus accrus et les communautés mieux servies grâce aux logiciels que nous avons livrés.',
  },
  {
    title: 'La portée, avec la qualité',
    body: 'Le nombre de PME et d’organisations à mission qui ont un logiciel dont elles sont propriétaires.',
  },
  {
    title: 'Des conditions qui tiennent',
    body: 'Nous vérifions si les projets ont été divisés en étapes selon le budget du client.',
  },
  {
    title: 'Le bien-être des travailleurs',
    body: 'Des salaires équitables, une charge de travail soutenable, du temps pour apprendre et une gouvernance démocratique qui se voit dans les décisions.',
  },
  {
    title: 'La contribution à l’écosystème',
    body: 'Les partenariats avec d’autres coopératives, l’appui à l’économie sociale locale et la transmission des connaissances.',
  },
] as const;

export default function FrenchMissionPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des développeurs d’expérience, à la portée des petites entreprises"
          description="Nous divisons les projets en étapes selon votre budget, nous vous disons quand il vaut mieux ne pas bâtir, et nous vous remettons un code qui vous appartient une fois payé."
          image="/mission-atelier.jpg"
          imageAlt="Développeur travaillant à un ordinateur de bureau avec du code à l’écran"
          primaryCTA={{ label: 'Nos valeurs', href: '#core-values' }}
          secondaryCTA={{ label: 'Prendre rendez-vous', href: '/fr/contact' }}
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Pourquoi nous faisons ce travail</h2>
            <div className="border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
              <p className="mb-6 font-display text-xl leading-relaxed text-[var(--ink)] md:text-[1.35rem]">
                Nous existons pour mettre des développeurs d’expérience à la portée des petites et moyennes entreprises partout au Canada, avec une attention particulière à l’économie sociale du Québec.
              </p>
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                Un bon logiciel a un coût, parce qu’il demande des personnes compétentes, une architecture adéquate, de la sécurité et des tests. Des débutants et des gabarits ne donnent pas le même résultat.
              </p>
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                Comme coopérative de solidarité, nous divisons les projets en étapes pour qu’une entreprise en croissance puisse se les permettre, sans baisser la qualité ni sous-payer les personnes qui font le travail.
              </p>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Avant d’écrire du code, nous vous aidons à comprendre ce qui est possible avec l’IA et les logiciels. C’est souvent plus important que le budget.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Ce que nous voulons rendre possible</h2>
            <p className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]">
              Qu’une clinique communautaire ait un portail patient digne du réseau hospitalier. Qu’une ferme familiale dispose de la traçabilité que la grande industrie agroalimentaire tient pour acquise. Qu’un OBNL mette en service l’outil de mesure d’impact que son mandat réclame, fait sur mesure et qui lui appartient entièrement une fois payé.
            </p>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Ce qui fait obstacle</h2>
              <p className="lead-text mt-6 max-w-[32ch]">
                Trois choses freinent les petites entreprises, et ni les logiciels prêts à l’emploi ni le développement à l’étranger ne les règlent en général.
              </p>
            </div>
            <ul className="space-y-8 md:col-span-7 md:col-start-6">
              {WALLS.map((wall) => (
                <li
                  key={wall.title}
                  className="border-b border-gray-400/35 pb-8 last:border-0 last:pb-0"
                >
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{wall.title}</h3>
                  <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                    {wall.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 max-w-3xl border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
            <h3 className="mb-4 font-display text-2xl text-[var(--ink)]">
              Pourquoi ce n’est pas un rabais
            </h3>
            <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
              Les firmes de développement montréalaises bien établies font un excellent travail, à des tarifs de moyenne entreprise. Le développement à l’étranger sacrifie la qualité et le contexte pour une facture moins élevée. Les logiciels-services (SaaS) imposent des compromis qui conviennent rarement au travail réel. Comme coopérative de solidarité, nous gardons la qualité et changeons les conditions, en réalisant le travail par étapes.
            </p>
            <blockquote className="pullquote">
              Les organisations qui ont le plus besoin d’un logiciel sur mesure sont celles qui peuvent le moins se le permettre.
            </blockquote>
          </div>
        </Section>

        <Section background="white" paddingY="lg" id="core-values">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="section-headline">Nos valeurs</h2>
          </div>

          <div className="border border-gray-400/45">
            {VALUES.map((value, index) => (
              <div
                key={value.title}
                className={`grid gap-3 p-6 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                  index > 0 ? 'border-t border-gray-400/40' : ''
                }`}
              >
                <h3 className="font-display text-xl text-[var(--ink)] md:col-span-4">
                  {value.title}
                </h3>
                <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)] md:col-span-7">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="mb-10 md:mb-14">
            <h2 className="section-headline max-w-[16ch]">Nos cibles pour 2027</h2>
          </div>

          <div className="grid gap-x-10 gap-y-12 border-t border-gray-400/40 pt-10 md:grid-cols-2">
            {GOALS.map((goal) => (
              <div key={goal.title}>
                <div className="mb-3 font-display text-4xl leading-none text-primary-700 md:text-5xl">
                  {goal.value}
                </div>
                <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{goal.title}</h3>
                <p className="max-w-[40ch] leading-relaxed text-[var(--ink-muted)]">
                  {goal.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">Comment nous mesurons notre travail</h2>
            </div>
            <ul className="space-y-8 md:col-span-7 md:col-start-6">
              {MEASURES.map((item) => (
                <li key={item.title}>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
