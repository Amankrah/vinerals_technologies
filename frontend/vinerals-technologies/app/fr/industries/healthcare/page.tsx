import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/industries/healthcare',
  'Logiciels pour la santé à Montréal',
  'Portails patients, télésanté, flux de travail cliniques et intégration aux DME, conçus en fonction des règles de confidentialité qui s’appliquent à vous. Québec et Canada.'
);

const HEALTHCARE_FAQS = [
  {
    question: 'Comment tenez-vous compte des lois sur la confidentialité des renseignements de santé, comme la LPRPS et HIPAA?',
    answer: 'Nous concevons le système en fonction des exigences qui s’appliquent à vous, comme la loi québécoise sur les renseignements de santé, la LPRPS en Ontario et HIPAA aux États-Unis, et nous documentons la façon dont nous en tenons compte. Cela peut comprendre le chiffrement, l’accès selon le rôle, la journalisation d’audit et des alertes en cas d’incident de sécurité potentiel. Nous ne certifions pas la conformité. Certains produits utilisés dans le réseau de la santé du Québec doivent aussi obtenir une certification provinciale avant d’être déployés, et nous vérifierions ce point avec vous d’abord. La conformité dépend également de la façon dont votre organisation exploite le système : demandez donc à votre conseiller juridique ou en protection des renseignements personnels de vérifier si les exigences sont respectées.',
  },
  {
    question: 'Pouvez-vous intégrer des systèmes de DME ou de DSE existants?',
    answer: 'Nous pouvons nous connecter aux systèmes de DME et de DSE qui prennent en charge des normes comme FHIR et HL7. Ce qui est possible dépend du système et de l’accès que son fournisseur autorise : nous le vérifions donc avec vous avant de préparer une soumission.',
  },
  {
    question: 'Travaillez-vous avec de petites cliniques ou seulement avec de grandes organisations de santé?',
    answer: 'Nous pouvons travailler avec des organisations de santé de toutes tailles, de la clinique indépendante au réseau de soins à plusieurs établissements. Nous n’avons pas de prix minimum, et un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune subvention à offrir en ce moment. Si un programme externe semble convenir à votre projet, nous vous l’indiquerons.',
  },
  {
    question: 'Pouvez-vous bâtir une plateforme de télésanté?',
    answer: 'C’est un travail que nous pouvons entreprendre. Nous commencerions par cartographier la consultation avec vos cliniciens, puis nous définirions la portée de ce dont vous avez besoin, par exemple la vidéo sécurisée ou la prise de rendez-vous en ligne. Un logiciel destiné à aider au diagnostic, au triage ou à la surveillance des patients peut être considéré comme un instrument médical au Canada : nous réglerions donc cette question d’abord, avec vous et un conseiller en réglementation. Si un produit de télésanté existant vous convient mieux, nous vous le dirons.',
  },
  {
    question: 'Comment assurez-vous la sécurité des données des patients?',
    answer: 'Nous planifions la sécurité avec vous dès le départ, selon les données en jeu et les règles qui s’appliquent. Les mesures habituelles sont le chiffrement en transit et au repos, l’authentification multifacteur, les autorisations selon le rôle et les journaux d’accès. Aucun système n’est parfaitement sûr : nous convenons donc aussi avec vous de qui le surveille et de ce qui se passe en cas de problème.',
  },
];

export default function FrenchHealthcarePage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Secteurs', url: 'https://vineralstechnologies.com/fr/industries' },
    { name: 'Santé', url: 'https://vineralstechnologies.com/fr/industries/healthcare' },
  ]);
  const faqSchema = createFAQSchema(HEALTHCARE_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'Ce que nous pouvons bâtir',
      items: [
        'Portails patients et systèmes de gestion des patients',
        'Plateformes de télésanté et de soins virtuels',
        'Automatisation des flux de travail cliniques',
        'Analyse des données de santé et rapports',
        'Intégrations aux DME et aux DSE',
        'Systèmes de prise de rendez-vous',
      ],
    },
    technologies: {
      title: 'Technologies',
      items: [
        'FHIR (Fast Healthcare Interoperability Resources)',
        'Normes de messagerie HL7',
        'Infrastructure conçue en fonction des exigences de confidentialité en santé',
        'Vidéoconférence sécurisée (WebRTC)',
        'PostgreSQL avec chiffrement au repos',
        'Services AWS admissibles à HIPAA',
      ],
    },
    deliverables: {
      title: 'Ce que nous pouvons inclure',
      items: [
        'Code source et documentation technique',
        'Notes sur la façon dont les exigences de confidentialité ont été prises en compte',
        'Mesures de protection des renseignements personnels',
        'Gestion des accès des utilisateurs',
        'Formation du personnel, selon une portée définie avec vous',
        'Soutien après le lancement, si vous le souhaitez',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Revue des exigences',
      subtitle: 'Semaine 1',
      description: 'Nous passons en revue votre traitement des données, vos besoins en matière de confidentialité des patients et les règles qui encadrent votre travail (la loi québécoise sur les renseignements de santé, la LPRPS, HIPAA ou celles qui s’appliquent à vous), avec votre conseiller en protection des renseignements personnels si vous en avez un.',
    },
    {
      number: 2,
      title: 'Cartographie des flux de travail cliniques',
      subtitle: 'Semaine 2',
      description: 'Nous passons du temps avec votre personnel clinique pour comprendre les flux de travail actuels, les irritants et les endroits où un logiciel pourrait aider.',
    },
    {
      number: 3,
      title: 'Développement sécurisé',
      subtitle: 'Semaines 3 à 8',
      description: 'Nous tenons compte de la sécurité tout au long de la réalisation : chiffrement, contrôles d’accès, journalisation d’audit et tests en cours de route.',
    },
    {
      number: 4,
      title: 'Formation et passation',
      subtitle: 'Dernière semaine',
      description: 'Une formation pour le personnel clinique et administratif, avec de la documentation pour les rôles qui en ont besoin.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des logiciels de santé conçus autour des soins aux patients"
          description="Nous bâtirions le logiciel avec les cliniciens et les patients qui l’utiliseront, et nous le concevrions dès le départ en fonction des règles de confidentialité qui s’appliquent à vous."
          image="/sector-healthcare.jpg"
          imageAlt="Membre du personnel d’une clinique montrant une tablette à une visiteuse au comptoir"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Le problème des logiciels de santé</h2>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                Trop de logiciels de santé semblent avoir été conçus loin des cliniques. Leurs
                interfaces ralentissent les cliniciens, leurs fonctions de conformité donnent
                l’impression de cases à cocher, et ils ne s’accordent pas avec les flux de travail
                déjà en place.
              </p>
              <p className="leading-relaxed">
                Nous commençons par les gens sur le terrain : le parcours des patients pendant une
                visite, la rédaction des notes cliniques et ce que les règles de confidentialité des
                patients signifient au quotidien. La conception vient ensuite.
              </p>
              <p className="leading-relaxed">
                L’objectif est un logiciel de santé qui aide les personnes qui l’utilisent, en plus de
                respecter le devis technique.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-8">Là où un logiciel de santé est utile</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Portails patients</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Un accès sécurisé des patients à leur dossier de santé, à leurs résultats d’examens, à
                  la prise de rendez-vous et à une messagerie sécurisée avec les professionnels de la
                  santé.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : un portail patient pour une clinique communautaire
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Plateformes de télésanté</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Consultations vidéo, prise de rendez-vous en ligne, messages sécurisés et formulaires
                  d’accueil pour les soins primaires et spécialisés.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : des soins virtuels pour un réseau de santé en région rurale
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Outils pour les flux de travail cliniques</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Accueil des patients, gestion des demandes de consultation et tableaux de bord pour la
                  coordination des soins.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : un seul tableau de bord des opérations pour plusieurs cliniques
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Analyse des données de santé</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Tableaux de bord sur la santé des populations, suivi des résultats cliniques,
                  indicateurs d’amélioration de la qualité et rapports de santé publique.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : des rapports qui réunissent les données de santé d’une région
                </p>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Confidentialité et sécurité</h2>
            <div className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Comment nous planifions la confidentialité</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Nous concevons le système en fonction des exigences qui s’appliquent à vous, comme la
                loi québécoise sur les renseignements de santé, la LPRPS en Ontario et HIPAA aux États-Unis, et nous documentons la façon dont nous en tenons compte. Nous ne certifions pas la conformité : votre
                propre conseiller a donc le dernier mot. Mesures habituelles :
              </p>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Chiffrement :</strong> données chiffrées au repos et en transit</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Contrôles d’accès :</strong> autorisations selon le rôle, authentification multifacteur, gestion des sessions</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Journalisation d’audit :</strong> registre des personnes qui ont consulté ou modifié les renseignements des patients</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Conservation des données :</strong> durées de conservation configurables, établies selon les règles qui s’appliquent à vous</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Alertes d’incident :</strong> alertes en cas d’incident de sécurité potentiel, pour que votre équipe puisse réagir</span>
              </li>
            </ul>
          </div>
        </Section>

        <ProcessSection steps={processSteps} />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Formules de collaboration</h2>
            <div>
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">Aucun prix minimum</div>
                <div className="text-gray-600">Selon vos besoins et ce que vous pouvez dépenser.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  Un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune
                  subvention à offrir en ce moment. Si un programme externe semble convenir à votre
                  projet, nous vous l’indiquerons.
                </p>
                <p>
                  <strong>Les projets en santé que nous pouvons entreprendre.</strong> Portails patients,
                  plateformes de télésanté, systèmes pour les flux de travail cliniques et intégrations
                  aux DME. Les exigences de confidentialité font partie de la portée dès le départ.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  La portée de la documentation, des tests de sécurité et de la formation du personnel est
                  définie avec vous et inscrite dans la soumission. Prenez rendez-vous. Nous répondons
                  dans les 24 heures, et la première conversation est sans frais.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <FaqAccordion
          title="Questions fréquentes"
          description="Les lois sur la confidentialité, les systèmes de dossiers existants, la télésanté et la sécurité."
          faqs={HEALTHCARE_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
