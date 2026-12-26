import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { TEAM_MEMBERS_FR } from '@/content/fr/team';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/about/team',
  'Notre équipe | Les personnes que vous rencontrerez',
  'L’équipe fondatrice de Vinerals : Etornam Celestine Tsyawo, Emmanuel Amankrah Kwofie et Joël Mongeon. Projets, développement et protection des données.'
);

const CAPACITY = [
  {
    title: 'Une connaissance des systèmes alimentaires',
    body: 'Nous connaissons la traçabilité, les plateformes nutritionnelles et le travail quotidien des transformateurs et des fermes.',
  },
  {
    title: 'De la recherche au logiciel',
    body: 'Nous venons du génie des bioressources à McGill. Nous y avons bâti une infrastructure numérique durable pour les systèmes alimentaires, dans des projets de recherche financés, avec des partenaires au Canada, en Europe et en Afrique.',
  },
  {
    title: 'La protection des données dès le départ',
    body: 'Les analyses d’impact, l’architecture de stockage et la prise en compte de la NDPA, de la DPA et du RGPD font partie de la conception.',
  },
  {
    title: 'Des outils que nous utilisons en production',
    body: 'Next.js, TypeScript, Python, Rust et l’apprentissage automatique, sur Vercel, AWS et Azure.',
  },
] as const;

const WORKING_WITH_US = [
  {
    title: 'Une seule équipe du début à la fin',
    body: 'Les personnes nommées sur cette page restent sur votre projet jusqu’à la passation.',
  },
  {
    title: 'Vous parlez aux personnes qui bâtissent',
    body: 'Il n’y a pas de chargé de compte. Vos questions vont à la personne qui peut y répondre.',
  },
  {
    title: 'Joignables après le lancement',
    body: 'Vous gardez la documentation et les accès, et vous pouvez encore nous demander du soutien une fois que les gens commencent à utiliser le système.',
  },
] as const;

export default function FrenchTeamPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Trois personnes ont cofondé Vinerals, et vous travaillez directement avec elles"
          description="Chaque personne a sa responsabilité : la direction de projet, les logiciels et l’IA, ou la protection des données. Prenez rendez-vous pour leur parler."
          primaryCTA={{ label: 'Prendre rendez-vous', href: '/fr/contact' }}
          secondaryCTA={{ label: 'Nous écrire', href: 'mailto:contact@vineralstechnologies.com' }}
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Qui fait le travail</h2>
            <div className="space-y-5 leading-relaxed text-[var(--ink-muted)]">
              <p>
                Vinerals Technologies est une coopérative de solidarité du Québec. Nous bâtissons des logiciels sur mesure et des solutions d’IA pratiques pour les entreprises en croissance. C’est en systèmes alimentaires que nous avons le plus d’expérience, et nous pouvons aussi accepter des projets en santé, en développement durable et en entreprise sociale.
              </p>
              <p>
                Voici les{' '}
                <strong className="text-[var(--ink)]">
                  membres travailleurs qui ont cofondé la coopérative et siègent au conseil
                  d’administration
                </strong>
                . Ces personnes font le travail sur votre projet et le mènent à terme. La
                coopérative peut aussi avoir des membres utilisateurs et des membres de soutien,
                avec le même droit de vote.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg" id="team">
          <div className="mb-10 md:mb-14">
            <h2 className="section-headline max-w-[18ch]">L’équipe fondatrice</h2>
            <p className="lead-text mt-6 max-w-[44ch]">
              Lisez ce que fait chaque personne, consultez nos profils LinkedIn, puis prenez rendez-vous.
            </p>
          </div>

          <div className="space-y-8">
            {TEAM_MEMBERS_FR.map((member) => (
              <article
                key={member.name}
                className="border border-gray-400/45 bg-[var(--paper)] p-8 md:flex md:gap-10 md:p-10"
              >
                <div className="mb-6 flex-shrink-0 md:mb-0">
                  <div className="flex h-28 w-28 flex-col items-center justify-center border border-gray-400/50 bg-primary-900 text-[var(--cream)]">
                    <span className="font-display text-3xl">{member.initials}</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-display text-3xl text-[var(--ink)]">{member.name}</h3>
                  <p className="mt-1 text-[0.95rem] text-secondary-600">
                    {member.role}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                    {member.expertise.map((skill) => (
                      <li
                        key={skill}
                        className="text-[0.95rem] text-[var(--ink-muted)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>

                  {member.languages && member.languages.length > 0 && (
                    <p className="mt-3 text-[0.95rem] text-[var(--ink-muted)]">
                      {member.languages.length > 1 ? 'Langues' : 'Langue'} : {member.languages.join(' et ')}
                    </p>
                  )}

                  <p className="mt-6 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">
                    {member.bio}
                  </p>

                  <aside className="mt-6">
                    <h4 className="font-body text-base font-semibold leading-normal tracking-normal text-[var(--ink)]">Dans votre projet</h4>
                    <p className="mt-2 max-w-[54ch] leading-relaxed text-[var(--ink)]">
                      {member.note}
                    </p>
                  </aside>

                  {(member.site ||
                    member.email ||
                    member.linkedin ||
                    member.github) && (
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                      {member.site && (
                        <a
                          href={member.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                        >
                          Site <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                        >
                          <Mail className="h-3.5 w-3.5" /> Courriel
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                        >
                          <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                        </a>
                      )}
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Comment nous travaillons avec vous</h2>
            </div>
            <div className="space-y-8 md:col-span-7 md:col-start-6">
              {WORKING_WITH_US.map((item) => (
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

        <Section background="white" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">Ce que nous apportons</h2>
            </div>
            <div className="space-y-8 md:col-span-7 md:col-start-6">
              {CAPACITY.map((item) => (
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

        <Section background="gray" paddingY="lg" id="talk">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Parlez-nous</h2>
            <p className="mb-10 max-w-[44ch] leading-relaxed text-[var(--ink-muted)]">
              La première conversation est sans frais. Dites-nous ce que vous cherchez à résoudre, et nous vous dirons si un logiciel sur mesure est la bonne solution et qui, dans l’équipe, dirigerait le projet.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="/fr/contact" size="lg" variant="primary">
                Prendre rendez-vous
              </Button>
              <a
                href="mailto:contact@vineralstechnologies.com?subject=Prise%20de%20contact"
                className="inline-flex max-w-full items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="min-w-0">contact@<wbr />vineralstechnologies.com</span>
              </a>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg" id="join">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Travailler avec nous</h2>
            <p className="mb-10 max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
              Si vous avez beaucoup d’expérience et cherchez un salaire équitable, un droit de vote sur la gestion de la coopérative et des projets dans nos secteurs, écrivez-nous.
            </p>
            <div className="border border-gray-400/45 bg-[var(--cream-deep)] p-8 md:p-10">
              <h3 className="mb-6 font-display text-2xl text-[var(--ink)]">Ce que nous recherchons</h3>
              <ul className="mb-8 space-y-3 text-[var(--ink-muted)]">
                {[
                  'Une expérience approfondie de la livraison de projets en logiciel, en données ou en systèmes alimentaires, jusqu’à la mise en production',
                  'Un parcours qui compte des systèmes que des gens utilisent',
                  'Un intérêt pour les projets à mission et la gouvernance coopérative',
                  'Une présence à Montréal, ou la volonté de travailler avec Montréal',
                  'Une communication claire (l’anglais et le français sont un atout)',
                ].map((line) => (
                  <li key={line} className="ml-5 list-disc pl-1 marker:text-secondary-600">
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="mailto:contact@vineralstechnologies.com?subject=Me%20joindre%20%C3%A0%20Vinerals"
                className="inline-flex max-w-full items-center gap-2 py-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="min-w-0">contact@<wbr />vineralstechnologies.com</span>
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
