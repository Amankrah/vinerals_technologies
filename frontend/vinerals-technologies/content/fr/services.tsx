import type { ReactNode } from 'react';
import Section from '@/components/ui/Section';

/** French version of the four service pages under app/services. Same order, same facts. */
export interface FrenchService {
  metaTitle: string;
  metaDescription: string;
  name: string;
  title: string;
  lead: string;
  intro: ReactNode;
  offer: string[];
  tools: string[];
  included: string[];
  /** Section between the lists and the steps. */
  middle?: ReactNode;
  steps: { title: string; subtitle: string; description: string }[];
  engagement: ReactNode;
  /** Section after the engagement models. */
  ending?: ReactNode;
}

const blockClassName = 'border-t border-[var(--ink-hairline)] pt-5';

const BlockTitle = ({ children }: { children: ReactNode }) => (
  <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">{children}</h3>
);

const Card = ({ title, body, note }: { title: string; body: string; note: string }) => (
  <div className={blockClassName}>
    <BlockTitle>{title}</BlockTitle>
    <p className="mb-3 leading-relaxed text-[var(--ink-muted)]">{body}</p>
    <p className="text-[0.95rem] text-secondary-700">{note}</p>
  </div>
);

const Bullets = ({ items, className }: { items: string[]; className: string }) => (
  <ul className={className}>
    {items.map((item) => (
      <li key={item} className="ml-5 list-disc marker:text-secondary-600">
        {item}
      </li>
    ))}
  </ul>
);

const Platform = ({ title, body, fits }: { title: string; body: string; fits: string[] }) => (
  <div className={blockClassName}>
    <BlockTitle>{title}</BlockTitle>
    <p className="mb-4 leading-relaxed text-[var(--ink-muted)]">{body}</p>
    <p className="mb-1 font-medium text-secondary-700">Convient bien pour :</p>
    <Bullets items={fits} className="space-y-1 text-gray-600" />
  </div>
);

const Dashboard = ({ title, items }: { title: string; items: string[] }) => (
  <div className="border-t border-gray-400/60 pt-6">
    <BlockTitle>{title}</BlockTitle>
    <Bullets items={items} className="space-y-2 leading-relaxed text-[var(--ink-muted)]" />
  </div>
);

const MOBILE_FEATURES = [
  'Authentification (courriel, réseaux sociaux, biométrie)',
  'Notifications poussées et messages dans l’application',
  'Paiements (Stripe, Apple Pay, etc.)',
  'Synchronisation en temps réel et mode hors ligne',
  'Accès à la caméra, à la position et aux capteurs',
  'Partage sur les réseaux sociaux et liens profonds',
  'Statistiques d’utilisation et rapports de plantage',
  'Tableaux d’administration et gestion du contenu',
];

export const SERVICE_PAGES_FR: Record<string, FrenchService> = {
  'custom-software': {
    metaTitle: 'Développement de logiciels sur mesure à Montréal',
    metaDescription:
      'Applications Web et logiciels d’affaires conçus selon votre façon de travailler. Le code vous appartient une fois payé. À Montréal, partout au Canada.',
    name: 'Développement de logiciels sur mesure',
    title: 'Des logiciels sur mesure, selon votre façon de travailler',
    lead: 'Nous bâtissons le système dont votre processus a besoin, puis nous vous remettons le code source, la documentation et les accès.',
    intro: (
      <div className="max-w-5xl">
        <h2 className="section-headline mb-6">
          Pourquoi du sur-mesure, plutôt qu’un produit prêt à l’emploi?
        </h2>
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Les outils prêts à l’emploi conviennent quand votre processus est standard. Sinon, vous
            finissez par payer pour des solutions de contournement, des licences de plus et des
            fonctions que vous n’utilisez jamais.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Un logiciel sur mesure suit le travail : un système de gestion de la relation client
            (CRM) qui suit votre façon de vendre, un inventaire
            qui correspond à votre entrepôt, un portail client qui remplace le chiffrier dont votre
            équipe dépend encore.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Le code vous appartient une fois payé. Le code source, la documentation et les accès se
            trouvent dans vos comptes, sans plateforme à nous entre les deux.
          </p>
        </div>
      </div>
    ),
    offer: [
      'Applications Web adaptées à votre flux de travail',
      'Outils internes et tableaux de bord',
      'Portails clients et plateformes publiques',
      'Progiciels de gestion intégrés (PGI)',
      'Systèmes de gestion de contenu (SGC)',
      'Développement et intégration d’API',
    ],
    tools: [
      'React, Next.js, TypeScript',
      'Node.js, Python, Go',
      'PostgreSQL, MongoDB, Redis',
      'AWS, Google Cloud, Vercel',
      'Docker, Kubernetes',
      'API GraphQL et REST',
    ],
    included: [
      'Le code source, à vous une fois payé',
      'Une documentation complète',
      'Des tests automatisés',
      'Un pipeline de déploiement (CI/CD)',
      'Une formation pour votre équipe',
      'Des options de soutien continu',
    ],
    steps: [
      {
        title: 'Découverte',
        subtitle: 'Sans frais',
        description:
          'Nous parcourons le processus avec votre équipe, du début à la fin, et décrivons le système qui convient. Vous y voyez plus clair, que vous reteniez nos services ou non.',
      },
      {
        title: 'Conception et planification',
        subtitle: 'Transparentes',
        description:
          'Des maquettes, un devis technique et un échéancier avec ses jalons.',
      },
      {
        title: 'Développement',
        subtitle: 'Par étapes',
        description:
          'Des cycles de deux semaines, avec une démonstration fonctionnelle à la fin de chacun.',
      },
      {
        title: 'Déploiement',
        subtitle: 'En continu',
        description:
          'Nous mettons l’hébergement en place, lançons le logiciel, formons votre équipe et remettons la documentation. Nous restons joignables pour les questions des semaines suivantes.',
      },
    ],
    engagement: (
      <p>
        Nous pouvons travailler à prix fixe avec des jalons, ou selon le temps et les dépenses, avec un
        suivi clair. Le choix dépend de la façon dont votre équipe achète des logiciels.
      </p>
    ),
  },

  'ai-integration': {
    metaTitle: 'Intégration de l’IA pour les PME à Montréal',
    metaDescription:
      'Une IA pratique pour votre entreprise : traitement de documents, automatisation, prévisions et modèles de langage appliqués à des tâches concrètes et mesurables.',
    name: 'Intégration de l’IA et de l’apprentissage automatique',
    title: 'L’intégration de l’IA pour les tâches où elle est rentable',
    lead: 'Nous trouvons les quelques tâches où un modèle vous fait gagner du temps ou de l’argent, nous les réalisons, et nous vous le disons quand l’IA n’est pas le bon outil.',
    intro: (
      <div className="max-w-5xl">
        <h2 className="section-headline mb-6">Les tâches où l’IA est généralement rentable</h2>
        <p className="lead-text mb-10 max-w-[60ch]">
          Nous ne faisons pas de l’IA pour elle-même. Chaque projet doit répondre à une question
          simple : est-ce que cela fera gagner du temps, réduira les coûts ou améliorera des
          résultats que vous pouvez mesurer? Si la réponse est non, nous le disons dès le départ.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <Card
            title="Traitement de documents"
            body="Extraire les champs des factures, des contrats et des formulaires pour que personne ne les retape ligne par ligne. Une personne vérifie encore les cas incertains."
            note="L’objectif : récupérer des heures de saisie chaque semaine"
          />
          <Card
            title="Tri des demandes de soutien"
            body="Classer les questions courantes et préparer des réponses, puis passer le relais à une personne quand la réponse est incertaine ou l’enjeu important."
            note="L’objectif : moins de demandes répétitives pour l’équipe"
          />
          <Card
            title="Premiers jets"
            body="Descriptions de produits, brouillons de courriels, résumés de rapports. Le modèle commence, une personne révise avant tout envoi."
            note="L’objectif : arriver plus vite à un brouillon utilisable"
          />
          <Card
            title="Prévisions et alertes"
            body="Signaux de demande, anomalies et tendances dans les données que vous recueillez déjà, quand l’historique est assez propre pour s’y fier."
            note="L’objectif : moins de surprises dans l’inventaire et la planification"
          />
        </div>
      </div>
    ),
    offer: [
      'Traitement de documents et extraction de données',
      'Assistants conversationnels pour le service à la clientèle',
      'Analytique prédictive et prévisions',
      'Rédaction et résumé de contenu',
      'Automatisation des tâches avec aide à la décision',
      'Développement de modèles sur mesure',
    ],
    tools: [
      'OpenAI GPT-4, Claude, Gemini',
      'LangChain, LlamaIndex',
      'TensorFlow, PyTorch',
      'Modèles Hugging Face',
      'Bases de données vectorielles (Pinecone, Weaviate)',
      'Ajustement fin et systèmes RAG',
    ],
    included: [
      'Une mise en œuvre axée sur le rendement',
      'Des flux de travail d’IA sur mesure',
      'Des intégrations d’API',
      'Un tableau de suivi de l’utilisation',
      'Des stratégies pour réduire les coûts',
      'Une formation et de la documentation',
    ],
    steps: [
      {
        title: 'Choix des cas d’usage',
        subtitle: 'Ce qui en vaut la peine',
        description:
          'Nous cherchons où l’IA peut faire gagner du temps ou de l’argent dans votre travail, et nous nommons les endroits où elle ne le fera pas.',
      },
      {
        title: 'Preuve de concept',
        subtitle: 'Sur vos données',
        description:
          'Un petit prototype sur vos propres données, avant que quiconque s’engage dans un projet complet.',
      },
      {
        title: 'Mise en œuvre',
        subtitle: 'Prête pour la production',
        description:
          'La gestion des erreurs, des solutions de repli quand le modèle échoue et une vue claire des coûts d’API.',
      },
      {
        title: 'Ajustements',
        subtitle: 'En continu',
        description:
          'Nous observons comment l’équipe s’en sert, éliminons le gaspillage et améliorons l’outil selon ses résultats en production.',
      },
    ],
    engagement: (
      <>
        <p>
          Vous pouvez commencer par une petite preuve de concept sur vos données, puis élargir
          seulement si les résultats tiennent.
        </p>
        <p className="text-[0.95rem] text-[var(--ink-muted)]">
          L’utilisation des API de modèles (OpenAI,
          Anthropic et autres) est facturée selon l’usage et s’ajoute aux honoraires du projet.
        </p>
      </>
    ),
  },

  'mobile-apps': {
    metaTitle: 'Développement d’applications mobiles à Montréal',
    metaDescription:
      'Applications mobiles pour iOS, Android et le Web. Développement multiplateforme, natif ou Web progressif pour les PME, à Montréal et partout au Canada.',
    name: 'Développement d’applications mobiles',
    title: 'Des applications mobiles pour vos équipes de terrain et vos clients',
    lead: 'Des outils de terrain et des applications clients pour iOS, Android et le Web, conçus pour charger vite et rester utiles après la semaine du lancement.',
    intro: (
      <div className="max-w-5xl">
        <h2 className="section-headline mb-6">Quelle plateforme vous convient?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Platform
            title="Multiplateforme"
            body="Un seul code source donne une application iOS et une application Android."
            fits={[
              'Fonctions courantes',
              'La plupart des besoins d’affaires',
              'Une mise en marché rapide',
            ]}
          />
          <Platform
            title="Application Web progressive"
            body="Une application Web qui se comporte comme une application native, sans examen par l’App Store et, pour bien des gens, sans installation."
            fits={[
              'Applications riches en contenu',
              'Mises à jour fréquentes',
              'Quand la visibilité dans les moteurs de recherche compte',
            ]}
          />
          <Platform
            title="Applications natives"
            body="Un code distinct pour iOS et pour Android, quand il faut l’accès le plus poussé au matériel ou les meilleures performances."
            fits={[
              'Animations complexes',
              'Intégration poussée au matériel',
              'Applications où la performance est critique',
            ]}
          />
        </div>
      </div>
    ),
    offer: [
      'Applications multiplateformes (iOS et Android)',
      'Applications Web progressives (PWA)',
      'Développement natif iOS et Android',
      'Applications Web pensées pour le mobile',
      'Soumission aux boutiques et accompagnement',
      'Développement d’API dorsales',
    ],
    tools: [
      'React Native, Expo',
      'Flutter (Dart)',
      'Swift, SwiftUI (iOS)',
      'Kotlin (Android)',
      'Applications Web progressives (PWA)',
      'Firebase, Supabase',
    ],
    included: [
      'Des applications iOS et Android fonctionnelles',
      'Une présence dans l’App Store et le Play Store',
      'Les notifications poussées',
      'Le mode hors ligne',
      'L’intégration des statistiques d’utilisation',
      'Du soutien pour l’entretien et les mises à jour',
    ],
    steps: [
      {
        title: 'Choix de la plateforme',
        subtitle: 'Un choix clair',
        description:
          'Multiplateforme, native ou Web progressive : nous choisissons selon vos utilisateurs, votre échéancier et ce que le projet permet.',
      },
      {
        title: 'Conception et prototype',
        subtitle: 'Sur votre téléphone',
        description:
          'Des écrans pensés pour le mobile et des prototypes interactifs à essayer avant que le développement commence.',
      },
      {
        title: 'Développement',
        subtitle: 'Des progrès visibles',
        description:
          'Des cycles de deux semaines, avec des versions TestFlight et bêta dès le début, pour recueillir des commentaires avant le lancement.',
      },
      {
        title: 'Lancement',
        subtitle: 'Accompagné',
        description:
          'La soumission aux boutiques, de l’aide pour répondre aux commentaires des examinateurs et une surveillance une fois l’application en ligne.',
      },
    ],
    engagement: (
      <p>
        La première décision est le type d’application : multiplateforme, Web progressive ou native.
        Nous vous aidons à choisir selon vos utilisateurs et vos contraintes, même quand une autre
        option serait plus facile pour nous.
      </p>
    ),
    ending: (
      <Section background="gray" paddingY="lg">
        <div className="max-w-3xl">
          <h2 className="section-headline mb-6">Des fonctions que nous pouvons bâtir</h2>
          <ul className="grid gap-4 leading-relaxed text-[var(--ink-muted)] md:grid-cols-2">
            {MOBILE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span aria-hidden className="text-secondary-600">
                  ✓
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    ),
  },

  'data-systems': {
    metaTitle: 'Systèmes de données et analytique à Montréal',
    metaDescription:
      'Bases de données, pipelines ETL et tableaux de bord qui transforment des données éparses en chiffres fiables. Pour les PME de Montréal et de tout le Canada.',
    name: 'Systèmes de données et analytique',
    title: 'Des systèmes de données qui donnent des chiffres fiables',
    lead: 'Des pipelines en dessous, des tableaux de bord au-dessus, et des rapports qui prennent quelques minutes au lieu d’une demi-journée.',
    intro: (
      <div className="max-w-5xl">
        <h2 className="section-headline mb-6">Des problèmes de données courants</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card
            title="Des données éparpillées"
            body="Shopify, QuickBooks, une feuille Google Sheets et trois fichiers sur le bureau de quelqu’un. Personne ne s’entend sur le bon chiffre."
            note="Ce que nous faisons : tout réunir en une seule source fiable."
          />
          <Card
            title="Des rapports faits à la main"
            body="Quelqu’un passe une demi-journée par semaine à copier des chiffres dans un rapport."
            note="Ce que nous faisons : l’automatiser avec des tableaux de bord à jour."
          />
          <Card
            title="Des questions qui prennent trop de temps"
            body="« Combien nous coûte l’acquisition d’un client? » La réponse devrait prendre quelques minutes. Aujourd’hui, il faut deux jours."
            note="Ce que nous faisons : bâtir la vue qui y répond sur-le-champ."
          />
          <Card
            title="Des données auxquelles personne ne se fie"
            body="Des doublons, des champs vides, trois formats de date. Les chiffres viennent toujours avec une mise en garde."
            note="Ce que nous faisons : nettoyer à la source pour que le désordre ne revienne pas."
          />
        </div>
      </div>
    ),
    offer: [
      'Conception et optimisation de bases de données',
      'Pipelines ETL et intégration de données',
      'Tableaux de bord en temps réel',
      'Systèmes d’intelligence d’affaires (BI)',
      'Architecture d’entrepôts de données',
      'Rapports et visualisation',
    ],
    tools: [
      'PostgreSQL, MySQL, MongoDB',
      'Snowflake, BigQuery, Redshift',
      'Apache Airflow, Prefect',
      'dbt (data build tool)',
      'Tableau, Metabase, Grafana',
      'Python (Pandas, NumPy)',
    ],
    included: [
      'Une architecture de données propre et normalisée',
      'Des pipelines automatisés',
      'Des tableaux de bord interactifs',
      'Des rapports planifiés',
      'Un suivi de la qualité des données',
      'Une documentation et une formation',
    ],
    middle: (
      <Section background="white" paddingY="lg">
        <div className="max-w-3xl">
          <h2 className="section-headline mb-6">Des tableaux de bord que nous pouvons bâtir</h2>
          <div className="space-y-4">
            <Dashboard
              title="Ventes et revenus"
              items={[
                'Évolution des revenus par jour, semaine et mois',
                'Coût d’acquisition et valeur à vie des clients',
                'Ventes par produit, par région ou par représentant',
                'Entonnoir de conversion, du début à la fin',
              ]}
            />
            <Dashboard
              title="Opérations"
              items={[
                'Niveaux d’inventaire avec alertes de réapprovisionnement',
                'Indicateurs d’exécution des commandes',
                'Capacité et productivité de l’équipe',
                'Suivi du coût unitaire et des marges',
              ]}
            />
            <Dashboard
              title="Marketing"
              items={[
                'Rendement des campagnes : ROAS, CPA, conversions',
                'Sources de trafic et attribution',
                'Taux d’ouverture et de clics des courriels',
                'Analyse de cohortes de clients',
              ]}
            />
          </div>
        </div>
      </Section>
    ),
    steps: [
      {
        title: 'Audit des données',
        subtitle: 'Évaluation',
        description:
          'Nous répertorions vos sources, nommons les problèmes de qualité et notons les questions auxquelles vous devez répondre.',
      },
      {
        title: 'Architecture',
        subtitle: 'Planification',
        description:
          'Un schéma, des pipelines et des esquisses de tableaux de bord alignés sur ces questions, et non sur la liste de fonctions d’un fournisseur.',
      },
      {
        title: 'Mise en œuvre',
        subtitle: 'Réalisation',
        description:
          'Les pipelines sont raccordés, les bases de données sont en place et les tableaux de bord affichent vos propres données.',
      },
      {
        title: 'Ajustements',
        subtitle: 'En continu',
        description:
          'Nous regardons ce qui sert, ajoutons les indicateurs qui méritent leur place et retirons les autres.',
      },
    ],
    engagement: (
      <>
        <p>
          Vous pouvez commencer par un tableau de bord ciblé, puis ajouter les pipelines et
          l’entrepôt de données quand vous serez prêts.
        </p>
        <p>
          Il peut s’agir d’un seul rapport ou d’un système complet d’intelligence d’affaires, selon
          les questions auxquelles vous devez répondre.
        </p>
      </>
    ),
  },
};
