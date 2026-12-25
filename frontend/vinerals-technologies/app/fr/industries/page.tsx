import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import IndustriesGrid from '@/components/sections/IndustriesGrid';
import FaqAccordion from '@/components/sections/FaqAccordion';
import StructuredData, {
  createFAQSchema,
  createBreadcrumbSchema,
} from '@/components/shared/StructuredData';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/industries',
  'Logiciels faits à la main pour votre secteur',
  'Logiciels sur mesure pour la santé, l’agroalimentaire, le développement durable et les OBNL, adaptés aux règles de votre secteur. À Montréal, partout au Canada.'
);

const INDUSTRIES_FAQS = [
  {
    question: 'Pourquoi la connaissance du secteur compte-t-elle en développement logiciel?',
    answer:
      'Chaque secteur a ses règles, ses flux de travail et ses cas particuliers, et un logiciel qui les ignore passe à côté du besoin. Nous cartographions les vôtres avant d’écrire du code, pour que le système règle le problème que vous avez. C’est en agroalimentaire que nos fondateurs ont le plus d’expérience.',
  },
  {
    question: 'Travaillez-vous seulement avec les secteurs présentés sur ce site?',
    answer:
      'Nous nous concentrons sur la santé, l’agroalimentaire, le développement durable et les OBNL, mais nous pouvons aussi travailler avec d’autres organisations à mission. Si votre secteur comporte de lourdes exigences de conformité, des flux de travail complexes ou des objectifs d’impact social, la même approche s’applique habituellement. Parlez-nous de votre situation.',
  },
  {
    question: 'Pouvez-vous tenir compte de la conformité et de la réglementation propres à un secteur?',
    answer:
      'Nous concevons le système en fonction des exigences qui s’appliquent à vous et nous documentons la façon dont nous en tenons compte, plutôt que d’attendre la semaine précédant un audit. Il peut s’agir des lois sur la confidentialité des renseignements de santé, de HACCP et de la salubrité des aliments, des rapports environnementaux ou de la reddition de comptes liée aux subventions. Votre propre conseiller juridique ou en conformité a le dernier mot.',
  },
  {
    question: 'Qu’est-ce qui qualifie votre équipe pour ces secteurs?',
    answer:
      'Nos fondateurs viennent de la recherche en systèmes alimentaires et en développement durable. Une personne a bâti des plateformes sur les systèmes alimentaires au SASEL Lab de McGill, une autre a dirigé une entreprise de transformation alimentaire au Ghana, et une troisième est responsable de la protection des données et de la conformité. Dans les secteurs que nous connaissons moins, comme la santé, nous commençons par apprendre vos règles et vos flux de travail auprès des personnes qui les vivent.',
  },
  {
    question: 'Existe-t-il des formules subventionnées pour les projets propres à un secteur?',
    answer:
      'Pas pour l’instant. Nous n’avons pas de prix minimum, et un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune subvention à offrir en ce moment. Si un programme externe semble convenir à votre projet, nous vous l’indiquerons.',
  },
];

const CROSS_SECTOR = [
  {
    title: 'Conformité et sécurité',
    body: 'Protection des renseignements personnels, salubrité des aliments et rapports environnementaux : les exigences qui s’appliquent à vous, prises en compte dès la conception.',
  },
  {
    title: 'Intégration des données',
    body: 'DME, PGI (ERP), capteurs IdO, API de la chaîne d’approvisionnement et bases de données environnementales.',
  },
  {
    title: 'Mobilité et travail sur le terrain',
    body: 'Des applications pensées d’abord pour le mode hors ligne, pour les cliniciens, les techniciens de terrain et toute équipe qui ne passe pas ses journées à un bureau.',
  },
] as const;

export default function FrenchIndustriesPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Secteurs', url: 'https://vineralstechnologies.com/fr/industries' },
  ]);
  const faqSchema = createFAQSchema(INDUSTRIES_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des logiciels pour la santé, l’agroalimentaire, le développement durable et les OBNL"
          description="Nous apprenons à connaître votre réglementation, vos données et la façon de travailler de votre équipe. Ensuite, nous bâtissons le logiciel en conséquence."
          primaryCTA={{ label: 'Trouver votre secteur', href: '#industries-grid' }}
          secondaryCTA={{ label: 'Voir nos travaux', href: '/fr/work' }}
        />

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Pourquoi votre secteur compte</h2>
            </div>
            <div className="space-y-5 md:col-span-7 md:col-start-6">
              <p className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]">
                Un développeur qui traite tous les projets de la même façon apprend votre secteur à
                vos frais, fait des suppositions qui ne tiennent pas et vous remet un logiciel qui
                passe à côté du besoin.
              </p>
              <p className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]">
                Nous commençons par le vocabulaire, la réglementation et les cas particuliers, appris
                auprès des personnes qui travaillent avec eux. C’est en agroalimentaire que nos
                fondateurs ont le plus d’expérience.
              </p>
            </div>
          </div>
        </Section>

        <IndustriesGrid
          photos
          title="Nos quatre secteurs"
          description="Chaque page présente ce que nous pouvons bâtir pour le secteur, ainsi que la réglementation et les données qui l’accompagnent."
        />

        <Section background="gray" paddingY="lg">
          <div className="mb-12 max-w-3xl md:mb-14">
            <h2 className="section-headline mb-4">Ce qui se transpose d’un secteur à l’autre</h2>
            <p className="lead-text max-w-[46ch]">
              Des capacités que nous apportons avec nous d’un secteur au suivant.
            </p>
          </div>

          <div className="grid grid-cols-1 border border-gray-400/45 md:grid-cols-3">
            {CROSS_SECTOR.map((item, index) => (
              <article
                key={item.title}
                className={`bg-[var(--paper)] p-6 lg:p-10 ${
                  index < CROSS_SECTOR.length - 1
                    ? 'border-b border-gray-400/45 md:border-b-0 md:border-r'
                    : ''
                }`}
              >
                <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <FaqAccordion
          title="Questions fréquentes"
          description="L’importance de l’expérience du secteur, la conformité et les coûts."
          faqs={INDUSTRIES_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
