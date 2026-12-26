import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import Link from 'next/link';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/about',
  'À propos | Une coopérative de logiciels à Montréal',
  'Une coopérative de solidarité de Montréal. Nous bâtissons des logiciels sur mesure et des outils d’IA pour les PME, et le code appartient au client une fois payé.'
);

const PAGES = [
  {
    title: 'Mission et valeurs',
    description:
      'Pour qui nous bâtissons, ce que la qualité signifie ici et ce que nous refusons de faire pour grandir.',
    href: '/fr/about/mission',
  },
  {
    title: 'Équipe',
    description:
      'Les trois personnes qui ont cofondé Vinerals et siègent au conseil d’administration, avec la responsabilité de chacune : direction de projet, logiciels et IA, protection des données.',
    href: '/fr/about/team',
  },
  {
    title: 'Le modèle coopératif',
    description:
      'Comment une coopérative de solidarité est gouvernée, où vont ses excédents et ce que cela change pour les clients.',
    href: '/fr/about/cooperative',
  },
] as const;

const FACTS = [
  {
    label: 'Structure',
    body: 'Coopérative de solidarité, avec des membres travailleurs, utilisateurs et de soutien. Chaque membre a une voix.',
  },
  {
    label: 'Travail',
    body: 'Des développeurs d’expérience bâtissent des systèmes autour de votre façon de travailler. Le code vous appartient une fois payé.',
  },
  {
    label: 'Lieu',
    body: 'Montréal, au Québec. Nous pouvons travailler avec des clients partout au Canada et ailleurs. La collaboration à distance fait partie de nos habitudes.',
  },
  {
    label: 'Secteurs',
    body: 'Santé, agroalimentaire, développement durable et entreprises sociales. Des PME et des organisations à mission.',
  },
] as const;

const PRINCIPLES = [
  {
    title: 'Conçu autour de vous',
    body: 'Des développeurs d’expérience façonnent chaque système selon votre fonctionnement, plutôt que d’adapter un gabarit ou une plateforme en location.',
  },
  {
    title: 'Expliqué avant d’être bâti',
    body: 'Avant d’écrire du code, nous vous expliquons ce que les logiciels et l’IA peuvent faire pour vous et ce qu’ils ne peuvent pas faire. Souvent, nous vous conseillons de ne pas bâtir tout de suite.',
  },
  {
    title: 'Ce que nous bâtissons pour vous vous appartient',
    body: 'Le code, les accès et la documentation sont à vous une fois le travail payé. Vous pouvez donc passer à une autre équipe quand vous le voulez.',
  },
  {
    title: 'Une seule équipe du début à la fin',
    body: 'Vous parlez à la personne d’expérience qui fait le développement, sans chargé de compte entre les deux.',
  },
  {
    title: 'Des conditions qui vous permettent de planifier',
    body: 'Nous ne fixons aucun prix minimum, et nous pouvons diviser un gros projet en engagements plus petits.',
  },
  {
    title: 'Partie prenante de l’économie sociale',
    body: 'Nous sommes nous-mêmes une coopérative de solidarité, et nous savons donc comment se gèrent les coopératives et les entreprises sociales.',
  },
] as const;

export default function FrenchAboutPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Une coopérative de développement logiciel à Montréal"
          description="Vinerals est une coopérative de solidarité. Nous bâtissons des logiciels sur mesure pour les petites et moyennes entreprises, et le code vous appartient une fois payé."
          image="/about-vignette.jpg"
          imageAlt="Quatre collègues examinant une tablette et un ordinateur portable autour d’une table en bois"
          primaryCTA={{ label: 'Lire la suite', href: '#who-we-are' }}
          secondaryCTA={{ label: 'Prendre rendez-vous', href: '/fr/contact' }}
        />

        <Section background="gray" paddingY="lg" id="who-we-are">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Qui nous sommes</h2>
            <div className="space-y-5 leading-relaxed text-[var(--ink-muted)]">
              <p>
                Vinerals Technologies est une{' '}
                <strong className="text-[var(--ink)]">coopérative de solidarité</strong> qui
                appartient aux personnes qui font le travail et à la communauté que nous servons.
                Elle a été fondée à Montréal en 2026.
              </p>
              <p>
                Un logiciel professionnel coûte cher à bâtir. Les entreprises en croissance qui ne peuvent pas en assumer le coût plient souvent leurs activités au produit de quelqu’un d’autre, ou embauchent des débutants encore en apprentissage. Nous avons créé la coopérative pour leur offrir un troisième choix.
              </p>
              <p>
                Nous commençons par vous expliquer ce que l’IA et les logiciels peuvent faire pour vous et ce qu’ils ne peuvent pas faire. Ensuite, nous bâtissons par étapes, à la mesure de votre budget.
              </p>
              <p>
                Nous bâtissons pour des organisations en santé, en agroalimentaire, en développement durable et en entreprise sociale. S’il vaut mieux ne rien bâtir, nous vous le dirons.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="section-headline max-w-[16ch]">Pour mieux nous connaître</h2>
            </div>
            <p className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto">
              Notre mission, notre équipe et le modèle coopératif ont chacun leur page.
            </p>
          </div>

          <div className="border border-gray-400/45">
            {PAGES.map((page, index) => (
              <div key={page.href}>
                <Link
                  href={page.href}
                  className={`group grid gap-4 p-6 transition-colors hover:bg-gray-100/60 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                    index > 0 ? 'border-t border-gray-400/40' : ''
                  }`}
                >
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors group-hover:text-primary-700 md:text-[1.65rem]">
                      {page.title}
                    </h3>
                  </div>
                  <p className="max-w-[42ch] leading-relaxed text-[var(--ink-muted)] md:col-span-8">
                    {page.description}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">En bref</h2>
            </div>
            <dl className="space-y-8 md:col-span-7 md:col-start-6">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[7rem_1fr] gap-x-6 border-b border-gray-400/35 pb-8 last:border-0 last:pb-0"
                >
                  <dt className="text-[0.95rem] text-secondary-600">
                    {fact.label}
                  </dt>
                  <dd className="leading-relaxed text-[var(--ink-muted)]">{fact.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-12 md:grid-cols-12">
            <div className="md:col-span-4 md:sticky md:top-32 md:self-start">
              <h2 className="section-headline mb-4 max-w-[14ch]">Comment nous travaillons avec nos clients</h2>
            </div>

            <ul className="space-y-10 md:col-span-7 md:col-start-6">
              {PRINCIPLES.map((item) => (
                <li key={item.title}>
                  <h3 className="mb-2 font-display text-xl leading-snug text-[var(--ink)]">
                    {item.title}
                  </h3>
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
