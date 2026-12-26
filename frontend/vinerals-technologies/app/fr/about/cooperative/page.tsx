import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/about/cooperative',
  'Modèle coopératif | Ce que la propriété change au travail',
  'Vinerals est une coopérative de solidarité du Québec : propriété des travailleurs, un membre, une voix, et des excédents qui restent au service de la mission.'
);

const PRINCIPLES = [
  {
    n: '1',
    title: 'Adhésion volontaire et ouverte à tous',
    body: 'Toute personne qui peut utiliser nos services et qui accepte les responsabilités de membre peut adhérer. Nous ne faisons aucune discrimination.',
  },
  {
    n: '2',
    title: 'Pouvoir démocratique exercé par les membres',
    body: 'Un membre, une voix. Les grandes décisions se prennent collectivement, selon un processus démocratique.',
  },
  {
    n: '3',
    title: 'Participation économique des membres',
    body: 'Les membres contribuent équitablement au capital et en ont le contrôle démocratique. Les excédents sont réinvestis ou répartis équitablement.',
  },
  {
    n: '4',
    title: 'Autonomie et indépendance',
    body: 'La coopérative est dirigée par ses membres. Aucun investisseur externe ne décide de notre orientation ni ne prélève de profits au détriment de la mission.',
  },
  {
    n: '5',
    title: 'Éducation, formation et information',
    body: 'Nous investissons dans le perfectionnement des membres et faisons connaître le modèle coopératif au public.',
  },
  {
    n: '6',
    title: 'Coopération entre les coopératives',
    body: 'Nous travaillons avec d’autres coopératives, partageons des ressources et renforçons le mouvement coopératif.',
  },
  {
    n: '7',
    title: 'Engagement envers la communauté',
    body: 'Un développement durable de la communauté, selon des politiques approuvées par les membres, dont des modalités souples pour les OBNL et les entreprises sociales.',
  },
] as const;

const WHY_STRUCTURE = [
  {
    title: 'Elle nous lie à la mission',
    body: 'Une société par actions rend des comptes à ses actionnaires. Une coopérative rend des comptes à ses membres et à sa raison d’être. Nous réinvestissons dans la qualité et la capacité au lieu de rémunérer des propriétaires externes.',
  },
  {
    title: 'Elle protège les personnes qui font le travail',
    body: 'Un bon logiciel a un coût. Nous réalisons le travail par étapes selon votre budget, sans réduire les salaires ni la qualité.',
  },
  {
    title: 'Elle appartient à ses travailleurs',
    body: 'Les personnes qui écrivent le code participent aux décisions sur la gestion de l’entreprise. Il en résulte des décisions plus claires, un travail plus solide et une charge qui n’épuise pas l’équipe qui livre votre projet.',
  },
  {
    title: 'Elle nous permet de penser à long terme',
    body: 'Aucun investisseur n’exige une revente rapide. Nous misons sur des relations durables avec les clients et sur des activités que nous pouvons soutenir dans le temps.',
  },
] as const;

const CLIENT_BENEFITS = [
  {
    title: 'Les mêmes normes, à des conditions qui vous permettent de planifier',
    body: 'Vous obtenez le niveau d’expérience que vous attendriez d’une firme montréalaise établie, et nous réalisons le travail par étapes selon votre budget.',
  },
  {
    title: 'Expliqué avant d’être bâti',
    body: 'Nous passons en revue avec vous ce que l’IA et les logiciels peuvent faire et ce qu’ils ne peuvent pas faire, avant que quiconque écrive une ligne de code. Une erreur évitée, c’est de l’argent économisé.',
  },
  {
    title: 'Des intérêts qui concordent',
    body: 'Nous réussissons quand votre système fonctionne. Nous ne gagnons rien à multiplier les heures ou à élargir la portée.',
  },
  {
    title: 'Une seule équipe du début à la fin',
    body: 'Comme la coopérative appartient à ses travailleurs, les personnes affectées à votre projet ont une raison de le mener à terme.',
  },
  {
    title: 'Ce que nous bâtissons pour vous vous appartient',
    body: 'Une fois le travail payé, le code, les accès et la documentation sont à vous. Nous vous accordons une licence sur les outils que nous avions déjà, dans le cadre de votre système.',
  },
] as const;

const GOVERNANCE = [
  {
    title: 'Assemblée générale',
    body: 'Les membres se réunissent chaque trimestre pour examiner les comptes, approuver les grandes décisions et élire le conseil d’administration. Un membre, une voix.',
  },
  {
    title: 'Conseil d’administration',
    body: 'Il est élu par les membres. Trois personnes qui ont cofondé la coopérative y siègent aujourd’hui, toutes à titre de membres travailleurs. Le conseil assure la surveillance stratégique et veille à ce que nous restions fidèles à la mission.',
  },
  {
    title: 'Activités quotidiennes',
    body: 'Les membres travailleurs décident par consensus quand c’est possible, et par vote quand il le faut. Les choix techniques reviennent aux personnes les plus proches du travail.',
  },
  {
    title: 'Répartition des excédents',
    body: 'Après les sommes versées à la réserve et les réinvestissements, les excédents sont répartis selon les heures travaillées (ristourne), et non selon le capital investi. Une partie va au développement de la communauté.',
  },
] as const;

const ECOSYSTEM = [
  {
    name: 'Conseil québécois de la coopération et de la mutualité (CQCM)',
    body: 'Le réseau coopératif du Québec : soutien, représentation et mise en relation.',
    href: 'https://www.coopquebec.coop/',
  },
  {
    name: 'Chantier de l’économie sociale',
    body: 'Un réseau qui fait la promotion des entreprises d’économie sociale du Québec et les soutient.',
    href: 'https://chantier.qc.ca/',
  },
  {
    name: 'PME MTL',
    body: 'Le réseau montréalais de soutien aux PME et au développement de l’économie sociale.',
    href: 'https://pmemtl.com/',
  },
  {
    name: 'RISQ (Réseau d’investissement social du Québec)',
    body: 'Un réseau de finance sociale qui fournit du capital patient aux entreprises sociales.',
    href: 'https://risq.qc.ca/',
  },
] as const;

export default function FrenchCooperativePage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Ce que la propriété change au travail"
          description="Nous sommes une coopérative de solidarité du Québec, propriété de nos travailleurs et de la communauté. Aucun investisseur externe n’attend que nous vendions."
          image="/cooperative-atelier.jpg"
          imageAlt="Cinq personnes en réunion autour d’une table, avec des notes et un ordinateur portable"
          primaryCTA={{ label: 'Ce que ça change', href: '#in-the-work' }}
          secondaryCTA={{ label: 'Prendre rendez-vous', href: '/fr/contact' }}
        />

        <Section background="gray" paddingY="lg" id="in-the-work">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Ce que cela signifie pour les clients</h2>
              <p className="lead-text mt-6 max-w-[32ch]">
                La structure détermine à qui vous parlez, ce qui vous appartient et qui fixe l’échéancier.
              </p>
            </div>
            <ul className="space-y-8 md:col-span-7 md:col-start-6">
              {CLIENT_BENEFITS.map((item) => (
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

        <Section background="white" paddingY="lg" id="what-is-cooperative">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Ce qu’est une coopérative de solidarité</h2>
            <div className="border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
              <p className="mb-6 leading-relaxed text-[var(--ink-muted)]">
                La coopérative de solidarité est une forme d’entreprise québécoise qui compte trois
                catégories de membres :
              </p>
              <ul className="mb-6 space-y-3 text-[var(--ink-muted)]">
                <li className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  <span>
                    <strong className="text-[var(--ink)]">Les membres travailleurs.</strong> Les
                    personnes qui font le travail, y compris{' '}
                    <Link
                      href="/fr/about/team"
                      className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                    >
                      celles qui ont cofondé Vinerals et siègent au conseil d’administration
                    </Link>
                    .
                  </span>
                </li>
                <li className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  <span>
                    <strong className="text-[var(--ink)]">Les membres utilisateurs.</strong> Les clients
                    qui choisissent d’adhérer (facultatif).
                  </span>
                </li>
                <li className="ml-5 list-disc pl-1 marker:text-secondary-600">
                  <span>
                    <strong className="text-[var(--ink)]">Les membres de soutien.</strong> Des acteurs de
                    la communauté qui croient à la mission.
                  </span>
                </li>
              </ul>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Les excédents retournent à la mission, aux membres travailleurs ou à un fonds pour la communauté. Il n’y a aucun actionnaire externe à rémunérer.
              </p>
              <blockquote className="pullquote mt-8">
                Chaque membre a une voix, quelle que soit sa mise.
              </blockquote>
            </div>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="section-headline mb-4">Les sept principes coopératifs</h2>
            <p className="lead-text max-w-[48ch]">
              Les coopératives du monde entier partagent sept principes, ceux de l’Alliance coopérative internationale. Voici comment chacun se traduit dans notre travail.
            </p>
          </div>

          <ol className="border border-gray-400/45 bg-[var(--paper)]">
            {PRINCIPLES.map((p, index) => (
              <li
                key={p.n}
                className={`grid gap-3 p-6 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                  index > 0 ? 'border-t border-gray-400/40' : ''
                }`}
              >
                <span aria-hidden className="numeral text-xl md:col-span-1">{p.n}</span>
                <h3 className="font-display text-xl text-[var(--ink)] md:col-span-4">
                  {p.title}
                </h3>
                <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)] md:col-span-7">
                  {p.body}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">Pourquoi nous avons choisi cette structure</h2>
            </div>
            <div className="space-y-8 md:col-span-7 md:col-start-6">
              {WHY_STRUCTURE.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-gray-400/35 pb-8 last:border-0 last:pb-0"
                >
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Notre gouvernance</h2>
            <div className="border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
              <p className="mb-8 leading-relaxed text-[var(--ink-muted)]">
                Les membres se prononcent par vote sur les grandes décisions, et les personnes les plus proches du travail prennent celles du quotidien.
              </p>
              <dl className="space-y-8">
                {GOVERNANCE.map((item) => (
                  <div key={item.title}>
                    <dt className="font-display text-xl text-[var(--ink)]">{item.title}</dt>
                    <dd className="mt-2 leading-relaxed text-[var(--ink-muted)]">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="mb-10 max-w-3xl md:mb-14">
            <h2 className="section-headline mb-4">L’économie sociale du Québec</h2>
            <p className="lead-text max-w-[48ch]">
              Plus de 11 000 entreprises qui accordent autant d’importance à leurs objectifs sociaux et environnementaux qu’à leurs résultats financiers. Voici des organisations qui soutiennent les coopératives et les entreprises sociales au Québec :
            </p>
          </div>

          <div className="border border-gray-400/45">
            {ECOSYSTEM.map((org, index) => (
              <a
                key={org.href}
                href={org.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group grid gap-3 p-6 transition-colors hover:bg-gray-100/60 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                  index > 0 ? 'border-t border-gray-400/40' : ''
                }`}
              >
                <h3 className="font-display text-xl text-[var(--ink)] transition-colors group-hover:text-primary-700 md:col-span-5">
                  {org.name}
                </h3>
                <p className="max-w-[40ch] leading-relaxed text-[var(--ink-muted)] md:col-span-5">
                  {org.body}
                </p>
                <span className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 md:col-span-2 md:justify-end">
                  Visiter
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
