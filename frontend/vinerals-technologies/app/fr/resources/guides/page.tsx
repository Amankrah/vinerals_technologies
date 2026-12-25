import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { SITE_CONFIG } from '@/lib/constants';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/resources/guides',
  'Guides en préparation',
  'Nous préparons des guides sur la planification, la réalisation et l’entretien de logiciels sur mesure et de l’IA. D’ici là, lisez nos articles publiés.'
);

const TOPICS = [
  {
    title: 'Planification de projet',
    body: 'une démarche pas à pas pour définir la portée d’un logiciel sur mesure et le planifier',
  },
  {
    title: 'Mise en place de l’IA',
    body: 'des guides pratiques pour repérer où l’IA peut aider et la mettre en œuvre',
  },
  {
    title: 'Choix des technologies',
    body: 'comment choisir les outils qui conviennent aux besoins de votre organisation',
  },
  {
    title: 'Entretien',
    body: 'des stratégies pour que votre logiciel continue de bien fonctionner après le lancement',
  },
  {
    title: 'Choix d’un fournisseur',
    body: 'les questions à poser et les signaux d’alarme à surveiller au moment de choisir une équipe de développement',
  },
];

export default function FrenchGuidesPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Nos guides ne sont pas encore prêts"
          description="Nous préparons des guides sur la planification, la réalisation et l’entretien de logiciels sur mesure et de l’IA. D’ici là, nos articles publiés couvrent en grande partie les mêmes sujets."
        />

        <Section background="white" paddingY="lg">
          <div className="max-w-4xl">
            <Link
              href="/fr/resources"
              className="mb-8 inline-flex items-center gap-2 font-semibold text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-primary-800"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" />
              Retour aux ressources
            </Link>
            <h2 className="section-headline mb-10">Ce que les guides couvriront</h2>
            <ul className="space-y-4 text-gray-700">
              {TOPICS.map((topic) => (
                <li key={topic.title} className="flex items-start gap-3">
                  <span aria-hidden className="mt-1 text-xl text-secondary-600">
                    ✓
                  </span>
                  <span>
                    <strong>{topic.title} :</strong> {topic.body}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section background="gray" paddingY="md">
          <div className="max-w-3xl">
            <h2 className="mb-3 font-display text-3xl leading-tight text-[var(--ink)]">
              Besoin d’aide maintenant?
            </h2>
            <p className="mb-6 text-gray-700">
              Vous pouvez nous parler directement de votre projet. La première conversation est sans
              frais.
            </p>
            <Link
              href="/fr/contact"
              className="inline-flex items-center justify-center bg-primary-700 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-800"
            >
              Prendre rendez-vous
            </Link>
          </div>
        </Section>

        {/* There is no mailing list, so this is an ordinary email. */}
        <Section background="primary" paddingY="md">
          <div className="max-w-3xl">
            <h2 className="mb-4 font-display text-3xl text-white md:text-4xl">
              À lire en attendant
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-primary-100">
              Nos articles publiés traitent des coûts, de la portée d’un projet, de l’IA et du choix
              d’une équipe de développement. Si vous voulez un guide sur un autre sujet,
              écrivez-nous et dites-nous ce qui vous bloque.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="/fr/resources" size="lg" variant="accent">
                Lire les articles
              </Button>
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Un guide que j’aimerais lire')}`}
                className="inline-flex items-center gap-2 py-3 text-white underline underline-offset-4 hover:text-secondary-200"
              >
                <Mail aria-hidden className="h-5 w-5" />
                Proposer un sujet par courriel
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
