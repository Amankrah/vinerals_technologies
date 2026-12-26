import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FaqAccordion from '@/components/sections/FaqAccordion';
import ProcessSection from '@/components/sections/ProcessSection';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ServiceHero from '@/components/sections/ServiceHero';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { CAHIER_MORNING } from '@/content/cahier';
import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';
import { frenchMetadata } from '@/lib/french-metadata';

// This page describes the product shown in the prototype. Keep the two in step.

export const metadata: Metadata = frenchMetadata(
  '/blueprints/cahier',
  'Cahier | Chaîne d’approvisionnement alimentaire',
  'Pour les transformateurs alimentaires canadiens : voyez d’où vient chaque intrant, où chaque produit peut aller et ce qui a changé. En développement, avec un prototype à essayer.'
);

const MODULES = [
  {
    name: 'Carte de traçabilité',
    title: 'Voyez toute votre chaîne, lot par lot.',
    body: 'Tous vos fournisseurs, lots, sites, transporteurs et clients sur une seule carte, bâtie à partir de votre PGI (ERP) et des documents de vos fournisseurs. En cas de rappel, vous trouvez les lots et les clients touchés, puis vous exportez les registres pour la FSMA 204 ou le RSAC.',
  },
  {
    name: 'Accès aux marchés',
    title: 'Sachez où vous pouvez vendre et vous approvisionner.',
    body: 'Pour chaque produit : les marchés ouverts, ceux qui demandent d’abord un changement et le coût de chaque itinéraire. Pour chaque intrant : les fournisseurs qualifiés par pays, avec leur taux selon l’ACEUM, le PTPGP, l’AECG ou le régime NPF.',
  },
  {
    name: 'Gestion des risques',
    title: 'Agissez avant que le risque vous atteigne.',
    body: 'Une cote d’exposition par fournisseur, itinéraire, intrant et marché, avec ce qui l’explique. Vous simulez un droit de douane sur vos propres volumes et suivez un plan d’action quand un seuil est franchi.',
  },
  {
    name: 'Veille réglementaire',
    title: 'Recevez seulement les règles qui s’appliquent à vous.',
    body: 'Les changements fédéraux, provinciaux, américains et des marchés d’exportation, associés à vos produits et à vos itinéraires. Chacun indique ce qu’il touche, l’échéance et ce qu’il faut faire.',
  },
];

const SETUP_STEPS = [
  {
    number: 1,
    title: 'Profil de l’entreprise',
    subtitle: 'Ce que vous fabriquez',
    description:
      'Vous indiquez à Cahier ce que vous fabriquez, où vous le fabriquez et où vous le vendez. Cela suffit pour lancer la veille réglementaire et l’accès aux marchés.',
  },
  {
    number: 2,
    title: 'Connexion',
    subtitle: 'PGI ou chiffrier',
    description:
      'Vous connectez Sage, NetSuite ou Dynamics, ou vous importez un chiffrier. Cela active la traçabilité et la gestion des risques.',
  },
  {
    number: 3,
    title: 'Votre carte',
    subtitle: 'Bâtie pour vous',
    description:
      'Fournisseurs, intrants, lots, produits et clients, reliés entre eux sur une seule carte de votre entreprise.',
  },
  {
    number: 4,
    title: 'Chaque matin',
    subtitle: 'Une seule vue',
    description:
      'Chaque nuit, les changements sont comparés à votre carte. Vous ouvrez une seule vue qui montre ce qui demande votre attention et ce qui peut attendre.',
  },
];

const FAQS = [
  {
    question: 'À qui s’adresse Cahier?',
    answer:
      'Aux transformateurs alimentaires canadiens qui achètent ou vendent d’une province ou d’un pays à l’autre. Il s’agit surtout d’entreprises de taille moyenne, d’environ 100 à 500 employés, et de plus petites qui exportent. Elles sont assez grandes pour avoir des obligations de conformité, et généralement trop petites pour avoir un service de conformité commerciale.',
  },
  {
    question: 'Puis-je utiliser Cahier aujourd’hui?',
    answer:
      'Vous pouvez utiliser le prototype dès aujourd’hui, sans compte. Il présente la Fromagerie Granval, une fromagerie fictive de Drummondville, avec des données préparées d’avance. Le produit lui-même est encore en développement, et nous cherchons nos premiers clients.',
  },
  {
    question: 'Combien coûtera Cahier?',
    answer:
      'Ce sera un abonnement annuel unique, selon la taille de votre entreprise et les modules utilisés, plus des frais de démarrage payables une seule fois pour connecter votre PGI et les données de vos fournisseurs. Nous ne publions pas de prix pendant le développement du produit. Posez-nous vos questions sur les deux lors de la première conversation, qui est sans frais.',
  },
  {
    question: 'Combien de temps prend la mise en place?',
    answer:
      'La veille réglementaire et l’accès aux marchés sont conçus pour être utiles dès la première semaine, parce qu’ils n’ont besoin que du profil de votre entreprise. La traçabilité et la gestion des risques viennent plus tard, une fois votre PGI connecté ou un chiffrier importé. Nous n’avons encore aucune mise en place chez un client à citer en exemple, alors nous vous dirons ce qui semble réaliste pour vos systèmes.',
  },
  {
    question: 'Nous utilisons déjà un PGI ou QuickBooks. Faut-il s’en défaire?',
    answer:
      'Non. Cahier lit les données des outils que vous utilisez déjà. Le prototype montre des connexions pour Sage, NetSuite et Dynamics. Si le vôtre n’est pas dans la liste, l’importation guidée d’un chiffrier sert de point de départ. Dites-nous ce que vous utilisez : cela nous aide à choisir la suite.',
  },
  {
    question: 'Le logiciel nous appartient-il, comme dans vos projets sur mesure?',
    answer:
      'Non. Cahier est un abonnement : nous exploitons et entretenons le logiciel. Dans nos projets sur mesure, le code vous appartient une fois payé. Avant de connecter quoi que ce soit, demandez-nous comment vos données seront conservées, utilisées et communiquées.',
  },
  {
    question: 'Les règles sont sans cesse reportées. Est-ce encore urgent?',
    answer:
      'Pas dans tous les cas, et nous préférons le dire. L’application par la FDA des exigences de la FSMA 204 sur les registres de lots est prévue pour juillet 2028. Mais les exigences de traçabilité du Règlement sur la salubrité des aliments au Canada s’appliquent déjà, les respecter ne suffit pas pour la règle américaine, et de grands acheteurs américains demandent des registres de lots avant l’échéance. Cahier indique la date de chaque changement, pour que vous voyiez ce qui peut attendre.',
  },
  {
    question: 'Cahier remplace-t-il notre courtier ou notre avocat?',
    answer:
      'Non. Cahier vous dit ce qui a changé, ce que cela touche et où la règle est écrite, pour que vous leur posiez de meilleures questions. Il ne donne pas d’avis juridique.',
  },
];

const PROBLEMS = [
  {
    title: 'La chaîne est trop grande pour être vue d’un bout à l’autre.',
    body: 'Les fournisseurs, les lots et les clients sont répartis entre votre PGI, vos courriels et vos chiffriers. Quand un ingrédient acheté est rappelé, il faut trouver vite les lots touchés.',
  },
  {
    title: 'Le risque arrive avec la facture.',
    body: 'Un droit de douane ou une frontière fermée change vos coûts avant que quiconque ait déterminé quels produits sont touchés.',
  },
  {
    title: 'Les règles changent plus vite que vous ne pouvez les lire.',
    body: 'Dans une entreprise en croissance, la personne qui les lit s’occupe souvent aussi des achats, des rappels et des documents d’exportation.',
  },
];

export default function FrenchCahierPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Cahier, une vue d’ensemble de votre chaîne d’approvisionnement alimentaire"
          description="Voyez d’où vient chaque intrant, où chaque produit peut aller et ce qui a changé pendant la nuit. Cahier s’adresse aux transformateurs alimentaires canadiens et est encore en développement."
          image={CAHIER_MORNING.fr.wide.src}
          imageCaption="Le prototype de Cahier. La fromagerie est fictive et ses chiffres sont préparés d’avance."
          imageAlt={CAHIER_MORNING.fr.wide.alt}
          primaryCTA={{ label: 'Essayer le prototype', href: CAHIER_PROTOTYPE_URL }}
          secondaryCTA={{ label: 'Demander un accès anticipé', href: '/fr/contact/cahier' }}
        />

        <Section background="white" paddingY="sm">
          <div className="max-w-3xl border border-gray-400/45 bg-[var(--cream)] p-6 md:p-8">
            <p className="font-display text-lg leading-relaxed text-[var(--ink)] md:text-xl">
              Cahier est en développement, et nous cherchons nos premiers clients. Le{' '}
              <a
                href={CAHIER_PROTOTYPE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
              >
                prototype
              </a>{' '}
              est ouvert à tous, sans compte. C’est une démonstration : la fromagerie est fictive,
              ses chiffres sont préparés d’avance et les connexions aux systèmes sont simulées.
            </p>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">
              Quand les chiffriers ne suffisent plus à gérer la chaîne d’approvisionnement
            </h2>
            <div className="space-y-6 leading-relaxed text-[var(--ink-muted)]">
              {PROBLEMS.map((problem) => (
                <p key={problem.title}>
                  <strong className="text-[var(--ink)]">{problem.title}</strong> {problem.body}
                </p>
              ))}
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="mb-12 max-w-3xl">
            <h2 className="section-headline mb-6">Ce que fait Cahier</h2>
            <p className="lead-text">
              Les quatre modules partent de la même carte de votre entreprise. Un changement est donc
              comparé à tout en même temps.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
            {MODULES.map((item) => (
              <div key={item.name} className="border-t border-gray-400/45 pt-6">
                <h3 className="mb-3 font-display text-2xl leading-tight text-[var(--ink)]">
                  {item.name}
                </h3>
                <p className="mb-2 max-w-[52ch] font-medium leading-relaxed text-[var(--ink)]">
                  {item.title}
                </p>
                <p className="max-w-[52ch] leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <ServiceDetails
          whatWeOffer={{
            title: 'À qui s’adresse Cahier',
            items: [
              'Vous transformez des aliments au Canada et vendez dans d’autres provinces ou pays',
              'Vous n’avez pas d’équipe consacrée à la conformité commerciale',
              'Une seule personne s’occupe des achats, des rappels, des documents d’exportation et des droits de douane',
              'Vos registres se trouvent dans Sage, NetSuite, Dynamics ou des chiffriers',
            ],
          }}
          technologies={{
            title: 'Ce que Cahier utilise',
            items: [
              'Le profil de votre entreprise, qui suffit pour la veille réglementaire et l’accès aux marchés',
              'Votre PGI, ou l’importation guidée d’un chiffrier, qui active la traçabilité et la gestion des risques',
              'Les documents, les certificats et les audits de vos fournisseurs',
              'Des sources réglementaires et commerciales comme l’ACIA, l’ASFC, la FDA et l’USTR',
            ],
          }}
          deliverables={{
            title: 'Comment Cahier se comporte',
            items: [
              'Chaque alerte renvoie à sa source',
              'Une personne examine d’abord les changements importants',
              'Cahier fonctionne en français et en anglais',
              'Cahier éclaire vos décisions. Il ne remplace pas un avis juridique',
            ],
          }}
        />

        <ProcessSection
          title="Comment se fait la mise en place"
          description="Commencez par le profil de votre entreprise, puis ajoutez vos systèmes quand vous serez prêts."
          steps={SETUP_STEPS}
        />

        <FaqAccordion
          title="Questions sur Cahier"
          description="Le prix, la mise en place, les données et ce qui existe aujourd’hui."
          faqs={FAQS}
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">
              Essayez-le, puis dites-nous ce qui manque
            </h2>
            <p className="leading-relaxed text-[var(--ink-muted)]">
              Ouvrez le prototype et cherchez la question qui vous a coûté le plus de temps le mois
              dernier. Si Cahier vous aurait aidés, parlez-nous pour faire partie des premiers
              clients. Si quelque chose de plus simple suffit, nous vous le dirons.
            </p>
            <div className="flex flex-col gap-4 pt-8 sm:flex-row">
              <Button
                href={CAHIER_PROTOTYPE_URL}
                size="lg"
                variant="primary"
                icon={<ArrowUpRight aria-hidden className="h-5 w-5" />}
              >
                Essayer le prototype
              </Button>
              <Button href="/fr/contact/cahier" size="lg" variant="secondary">
                Demander un accès anticipé
              </Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
